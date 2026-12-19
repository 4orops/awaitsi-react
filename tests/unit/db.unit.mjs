import { test } from 'node:test';
import assert from 'node:assert/strict';
import { insertRow, logDbError } from '../../netlify/lib/db.mjs';

function fakeSupabase(responses) {
    const calls = [];
    return {
        calls,
        from: (table) => ({
            insert: async (rows) => {
                calls.push({ table, row: rows[0] });
                return responses.shift() ?? { error: null };
            },
        }),
    };
}

test('inserts the full row when the columns exist', async () => {
    const db = fakeSupabase([{ error: null }]);
    const { error } = await insertRow(db, 'quotes', { name: 'A', product_updates: true }, ['product_updates']);
    assert.equal(error, null);
    assert.equal(db.calls.length, 1);
    assert.equal(db.calls[0].row.product_updates, true);
});

test('before migration 004, retries without the missing column and still saves', async () => {
    const db = fakeSupabase([{ error: { code: 'PGRST204', message: "Could not find the 'phone' column" } }, { error: null }]);
    const { error } = await insertRow(db, 'assessment_leads', { name: 'A', phone: '082' }, ['phone']);
    assert.equal(error, null);
    assert.equal(db.calls.length, 2);
    assert.equal('phone' in db.calls[1].row, false);
    assert.equal(db.calls[1].row.name, 'A');
});

test('other errors are returned, not retried', async () => {
    const db = fakeSupabase([{ error: { code: '23514', message: 'check violation' } }]);
    const { error } = await insertRow(db, 'quotes', { name: 'A' }, ['product_updates']);
    assert.equal(error.code, '23514');
    assert.equal(db.calls.length, 1);
});

test('database errors are logged without the failing row', () => {
    const lines = [];
    const original = console.error;
    console.error = (...args) => lines.push(args.join(' '));
    try {
        logDbError('[X]', { code: '23514', message: 'violates check', details: 'Failing row contains (Thabo, thabo@example.com)' });
    } finally {
        console.error = original;
    }
    assert.equal(lines.length, 1);
    assert.doesNotMatch(lines[0], /thabo/i);
});
