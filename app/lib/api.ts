/** Posts a form to the site's Netlify Functions (/api/*) and returns a plain result. */
export async function submitForm(
  path: '/api/contact' | '/api/quote',
  payload: Record<string, unknown>,
): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => null)) as { message?: string } | null;
    return { ok: false, message: data?.message ?? 'Something went wrong. Please try again.' };
  } catch {
    return { ok: false, message: 'We could not reach the server. Check your connection and try again, or email info@awaitsi.co.za.' };
  }
}
