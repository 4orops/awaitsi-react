import { test, expect } from '@playwright/test';

/**
 * Local API (server.mjs). Only requests that are rejected before any database
 * write are sent, so these tests never insert rows.
 */
const BACKEND = 'http://localhost:3001';

test.describe('API', () => {
  test('health check', async ({ request }) => {
    const res = await request.get(`${BACKEND}/api/health`);
    expect(res.status()).toBe(200);
    expect((await res.json()).status).toBe('ok');
  });

  test('contact: rejected without consent', async ({ request }) => {
    const res = await request.post(`${BACKEND}/api/contact`, {
      data: { name: 'Test', email: 'test@example.co.za', message: 'Hello there' },
    });
    expect(res.status()).toBe(400);
    expect((await res.json()).message).toContain('consent');
  });

  test('contact: rejected when fields are missing', async ({ request }) => {
    const res = await request.post(`${BACKEND}/api/contact`, {
      data: { name: '', email: '', message: '', consent: true },
    });
    expect(res.status()).toBe(400);
    expect((await res.json()).message).toContain('Please provide name, email, and message.');
  });

  test('quote: rejected without consent', async ({ request }) => {
    const res = await request.post(`${BACKEND}/api/quote`, {
      data: { name: 'Test', email: 'test@example.co.za', projectType: 'Business Cloud early access' },
    });
    expect(res.status()).toBe(400);
    expect((await res.json()).message).toContain('consent');
  });
});
