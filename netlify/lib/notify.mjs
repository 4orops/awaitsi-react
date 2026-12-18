/**
 * Form notification emails, sent through Amazon SES.
 *
 * Every form submission is saved to Supabase first. This module then emails a
 * plain-text copy to Awaitsi so nobody has to watch the database. A failed or
 * unconfigured email never fails the submission: the saved row is the record.
 *
 * Only Awaitsi's own inbox (NOTIFY_TO) receives mail. The submitter's address is
 * used as Reply-To, never as a recipient, so the public forms cannot be used to
 * send mail to arbitrary people.
 *
 * Environment (server-side only, never VITE_-prefixed). Netlify reserves the
 * AWS_* names, hence the NOTIFY_ prefix:
 *   NOTIFY_SES_REGION              e.g. af-south-1
 *   NOTIFY_AWS_ACCESS_KEY_ID       IAM user allowed only ses:SendEmail
 *   NOTIFY_AWS_SECRET_ACCESS_KEY
 *   NOTIFY_FROM                    e.g. Awaitsi website <no-reply@awaitsi.co.za>
 *   NOTIFY_TO                      e.g. info@awaitsi.co.za
 *   NOTIFY_SES_CONFIGURATION_SET   optional
 */
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

const SEND_TIMEOUT_MS = 5000;
const MAX_FIELD_LENGTH = 5000;

const KIND_LABELS = {
    contact: 'contact message',
    quote: 'quote request',
    assessment: 'digital assessment',
    'early-access': 'early-access registration',
};

const FIELD_LABELS = [
    ['name', 'Name'],
    ['email', 'Email'],
    ['phone', 'Phone'],
    ['projectType', 'Interest'],
    ['businessStage', 'Business stage'],
    ['budget', 'Budget'],
    ['score', 'Score'],
    ['message', 'Message'],
    ['description', 'Details'],
];

const REQUIRED_SETTINGS = [
    'NOTIFY_SES_REGION',
    'NOTIFY_AWS_ACCESS_KEY_ID',
    'NOTIFY_AWS_SECRET_ACCESS_KEY',
    'NOTIFY_FROM',
    'NOTIFY_TO',
];

/** Names (never values) of the required variables that are empty or unset. */
export function missingSettings(env = process.env) {
    return REQUIRED_SETTINGS.filter((name) => !env[name]);
}

/** Returns the SES settings, or null when any required variable is missing. */
export function notificationConfig(env = process.env) {
    const region = env.NOTIFY_SES_REGION;
    const accessKeyId = env.NOTIFY_AWS_ACCESS_KEY_ID;
    const secretAccessKey = env.NOTIFY_AWS_SECRET_ACCESS_KEY;
    const from = env.NOTIFY_FROM;
    const to = env.NOTIFY_TO;
    if (!region || !accessKeyId || !secretAccessKey || !from || !to) return null;
    return {
        region,
        accessKeyId,
        secretAccessKey,
        from,
        to,
        configurationSet: env.NOTIFY_SES_CONFIGURATION_SET || undefined,
    };
}

/** Removes control characters (including line breaks) from a single-line value. */
function oneLine(value) {
    return String(value).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
}

/** Keeps line breaks but removes other control characters, and caps the length. */
function multiLine(value) {
    const cleaned = String(value)
        .replace(/\r\n?/g, '\n')
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ')
        .trim();
    return cleaned.length > MAX_FIELD_LENGTH ? `${cleaned.slice(0, MAX_FIELD_LENGTH)}…` : cleaned;
}

/**
 * Plain addresses only (letters, digits and . _ % + - before the @). SES rejects the whole
 * send for addresses with commas, quotes or angle brackets, which the form check allows.
 */
const SAFE_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

/** The submitter's address if it is safe to use as Reply-To, else undefined. Exported for tests. */
export function safeReplyTo(email) {
    if (!email) return undefined;
    const value = oneLine(email);
    return value.length <= 254 && SAFE_EMAIL.test(value) ? value : undefined;
}

/** Builds the subject and plain-text body. Exported for tests. */
export function buildNotification(kind, fields) {
    const label = KIND_LABELS[kind] ?? 'form submission';
    const name = oneLine(fields.name ?? 'someone').slice(0, 100);
    const subject = `New ${label} from ${name}`;

    const lines = [];
    for (const [key, title] of FIELD_LABELS) {
        const value = fields[key];
        if (value === undefined || value === null || value === '') continue;
        const text = key === 'message' || key === 'description' ? multiLine(value) : oneLine(value);
        lines.push(text.includes('\n') ? `${title}:\n${text}` : `${title}: ${text}`);
    }
    lines.push('', `Received ${new Date().toISOString()} via the awaitsi.co.za ${label} form.`);
    lines.push('Reply to this email to answer the sender directly.');

    return { subject, text: lines.join('\n') };
}

let cachedClient = null;
let cachedKey = '';

function sesClient(config) {
    const key = `${config.region}|${config.accessKeyId}`;
    if (!cachedClient || cachedKey !== key) {
        cachedClient = new SESv2Client({
            region: config.region,
            credentials: { accessKeyId: config.accessKeyId, secretAccessKey: config.secretAccessKey },
        });
        cachedKey = key;
    }
    return cachedClient;
}

/**
 * Emails a submission to Awaitsi. Never throws.
 * Returns { sent: true } or { sent: false, reason }.
 */
export async function notifySubmission(kind, fields, { env = process.env, client } = {}) {
    const config = notificationConfig(env);
    if (!config) {
        // Names only: the values are credentials.
        console.warn(
            `[NOTIFY_SKIPPED] kind=${kind} Email not sent: missing ${missingSettings(env).join(', ')}. ` +
                'Set them for this deploy context in Netlify and redeploy.',
        );
        return { sent: false, reason: 'not-configured' };
    }

    try {
        const { subject, text } = buildNotification(kind, fields);
        // Without a safe Reply-To the email is still sent; the address stays in the body.
        const replyTo = safeReplyTo(fields.email);
        const command = new SendEmailCommand({
            FromEmailAddress: config.from,
            Destination: { ToAddresses: [config.to] },
            ReplyToAddresses: replyTo ? [replyTo] : undefined,
            ConfigurationSetName: config.configurationSet,
            Content: {
                Simple: {
                    Subject: { Data: subject, Charset: 'UTF-8' },
                    Body: { Text: { Data: text, Charset: 'UTF-8' } },
                },
            },
        });
        const response = await (client ?? sesClient(config)).send(command, {
            abortSignal: AbortSignal.timeout(SEND_TIMEOUT_MS),
        });
        console.log(`[NOTIFY_SENT] kind=${kind} region=${config.region} messageId=${response?.MessageId ?? 'unknown'}`);
        return { sent: true };
    } catch (error) {
        // SES's own error, never the submission, which may hold personal information.
        const status = error?.$metadata?.httpStatusCode;
        const requestId = error?.$metadata?.requestId;
        console.error(
            `[NOTIFY_ERROR] kind=${kind} region=${config.region} ${error?.name ?? 'Error'}: ${error?.message ?? ''}` +
                (status ? ` (HTTP ${status}` + (requestId ? `, request ${requestId}` : '') + ')' : ''),
        );
        return { sent: false, reason: 'send-failed' };
    }
}
