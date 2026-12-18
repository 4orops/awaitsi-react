/**
 * Small Supabase helpers shared by the Netlify Functions and the local server.
 */

/** PostgREST error when a column in the request does not exist in the table. */
const MISSING_COLUMN = 'PGRST204';

/**
 * Inserts one row. If the database does not have one of the `optional` columns yet
 * (for example, migration 004 has not been applied), it retries once without them,
 * so a deploy that runs ahead of the migration never loses a submission.
 * Returns { error } like supabase-js.
 */
export async function insertRow(supabase, table, row, optional = []) {
    let { error } = await supabase.from(table).insert([row]);
    if (error && error.code === MISSING_COLUMN && optional.length > 0) {
        console.warn(`[DB_FALLBACK] ${table}: saved without ${optional.join(', ')}. Apply migration 004.`);
        const trimmed = Object.fromEntries(Object.entries(row).filter(([key]) => !optional.includes(key)));
        ({ error } = await supabase.from(table).insert([trimmed]));
    }
    return { error };
}

/**
 * Logs a database error without personal information. Postgres puts the whole failing
 * row in `details`, so only the code and message are logged.
 */
export function logDbError(label, error) {
    console.error(label, error?.code ?? 'unknown', error?.message ?? '');
}
