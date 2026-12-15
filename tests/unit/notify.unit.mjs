import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildNotification, notificationConfig, notifySubmission } from '../../netlify/lib/notify.mjs';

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

test('skips sending when not configured', async () => {
    const result = await notifySubmission('contact', { name: 'A' }, { env: {} });
    assert.deepEqual(result, { sent: false, reason: 'not-configured' });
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

test('a send failure is reported, not thrown', async () => {
    const client = { send: async () => { throw Object.assign(new Error('denied'), { name: 'AccessDenied' }); } };
    const result = await notifySubmission('quote', { name: 'A' }, { env, client });
    assert.deepEqual(result, { sent: false, reason: 'send-failed' });
});

test('early-access registrations get their own subject label', () => {
    const { subject } = buildNotification('early-access', { name: 'Lerato' });
    assert.equal(subject, 'New early-access registration from Lerato');
});
