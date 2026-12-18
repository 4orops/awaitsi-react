import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildNotification, missingSettings, notificationConfig, notifySubmission } from '../../netlify/lib/notify.mjs';

const env = {
    NOTIFY_SES_REGION: 'af-south-1',
    NOTIFY_AWS_ACCESS_KEY_ID: 'AKIATEST',
    NOTIFY_AWS_SECRET_ACCESS_KEY: 'secret',
    NOTIFY_FROM: 'Awaitsi website <no-reply@awaitsi.co.za>',
    NOTIFY_TO: 'info@awaitsi.co.za',
};

test('config is null when any required variable is missing', () => {
    assert.equal(notificationConfig({}), null);
    assert.equal(notificationConfig({ ...env, NOTIFY_TO: '' }), null);
    assert.equal(notificationConfig(env).to, 'info@awaitsi.co.za');
});

test('subject strips line breaks so headers cannot be injected', () => {
    const { subject } = buildNotification('contact', { name: 'Thabo\r\nBcc: x@example.com' });
    assert.ok(!/[\r\n]/.test(subject));
    assert.equal(subject, 'New contact message from Thabo Bcc: x@example.com');
});

test('body lists only the fields that were filled in, keeping message line breaks', () => {
    const { text } = buildNotification('quote', {
        name: 'Lerato',
        email: 'lerato@example.com',
        phone: '',
        description: 'Line one\nLine two',
    });
    assert.match(text, /^Name: Lerato$/m);
    assert.match(text, /^Email: lerato@example\.com$/m);
    assert.doesNotMatch(text, /Phone:/);
    assert.match(text, /Details:\nLine one\nLine two/);
});

/** Runs fn while capturing console output of one level. */
async function capture(level, fn) {
    const lines = [];
    const original = console[level];
    console[level] = (...args) => lines.push(args.join(' '));
    try { await fn(); } finally { console[level] = original; }
    return lines.join('\n');
}

test('lists missing settings by name', () => {
    assert.deepEqual(missingSettings(env), []);
    assert.deepEqual(missingSettings({ ...env, NOTIFY_FROM: '', NOTIFY_TO: undefined }), ['NOTIFY_FROM', 'NOTIFY_TO']);
});

test('skips sending when not configured, and warns which settings are missing', async () => {
    let result;
    const log = await capture('warn', async () => {
        result = await notifySubmission('contact', { name: 'A' }, { env: { ...env, NOTIFY_TO: '' } });
    });
    assert.deepEqual(result, { sent: false, reason: 'not-configured' });
    assert.match(log, /\[NOTIFY_SKIPPED\] kind=contact .*missing NOTIFY_TO\b/);
    assert.doesNotMatch(log, /AKIATEST|secret/);
});

test('logs the SES message id on success', async () => {
    const client = { send: async () => ({ MessageId: 'msg-123' }) };
    const log = await capture('log', () => notifySubmission('quote', { name: 'A' }, { env, client }));
    assert.match(log, /\[NOTIFY_SENT\] kind=quote region=af-south-1 messageId=msg-123/);
});

test('sends only to Awaitsi, with the submitter as Reply-To', async () => {
    let sent;
    const client = { send: async (command) => { sent = command.input; } };
    const result = await notifySubmission('contact', { name: 'A', email: 'a@example.com', message: 'Hi' }, { env, client });
    assert.deepEqual(result, { sent: true });
    assert.deepEqual(sent.Destination.ToAddresses, ['info@awaitsi.co.za']);
    assert.deepEqual(sent.ReplyToAddresses, ['a@example.com']);
    assert.equal(sent.FromEmailAddress, env.NOTIFY_FROM);
});

test('a send failure is reported and logged, not thrown', async () => {
    const error = Object.assign(new Error('Email address is not verified.'), {
        name: 'MessageRejected',
        $metadata: { httpStatusCode: 400, requestId: 'req-9' },
    });
    const client = { send: async () => { throw error; } };
    let result;
    const log = await capture('error', async () => {
        result = await notifySubmission('quote', { name: 'Lerato', email: 'lerato@example.com' }, { env, client });
    });
    assert.deepEqual(result, { sent: false, reason: 'send-failed' });
    assert.match(log, /\[NOTIFY_ERROR\] kind=quote region=af-south-1 MessageRejected: Email address is not verified\. \(HTTP 400, request req-9\)/);
    assert.doesNotMatch(log, /Lerato|lerato@example\.com/);
});

test('early-access registrations get their own subject label', () => {
    const { subject } = buildNotification('early-access', { name: 'Lerato' });
    assert.equal(subject, 'New early-access registration from Lerato');
});

test('an address SES would reject is left out of Reply-To but the email is still sent', async () => {
    for (const email of ['a,b@x.co', '"x"<y@z.co>', 'a b@x.co']) {
        let sent;
        const client = { send: async (command) => { sent = command.input; } };
        const result = await notifySubmission('contact', { name: 'A', email, message: 'Hi' }, { env, client });
        assert.deepEqual(result, { sent: true });
        assert.equal(sent.ReplyToAddresses, undefined, email);
        assert.match(sent.Content.Simple.Body.Text.Data, /Email:/);
    }
});

test('the assessment email includes the phone number', () => {
    const { text } = buildNotification('assessment', { name: 'A', email: 'a@example.com', phone: '082 123 4567', score: 35 });
    assert.match(text, /Phone: 082 123 4567/);
});
