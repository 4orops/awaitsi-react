import { test, expect, type Page } from '@playwright/test';

/**
 * UI form tests. /api/* is mocked so nothing reaches Supabase or email;
 * each test checks the payload the page would send.
 */
async function mockApi(page: Page, path: string) {
  const bodies: Record<string, unknown>[] = [];
  await page.route(`**${path}`, async (route) => {
    bodies.push(route.request().postDataJSON());
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":"success"}' });
  });
  return bodies;
}

test.describe('contact form', () => {
  test('shows errors and focuses the first one when empty', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByLabel('Full name')).toBeFocused();
    await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByText('Tick the box so we may use your details to reply.')).toBeVisible();
  });

  test('sends the enquiry with consent', async ({ page }) => {
    const bodies = await mockApi(page, '/api/contact');
    await page.goto('/contact');
    await page.getByLabel('What is it about?').selectOption('Business Cloud');
    await page.getByLabel('Full name').fill('Test Person');
    await page.getByLabel('Email').fill('test@example.co.za');
    await page.getByLabel('Message').fill('I would like to know more about the CRM.');
    await page.getByLabel(/I agree that Awaitsi may use these details/).check();
    await page.getByRole('button', { name: 'Send enquiry' }).click();
    await expect(page.getByRole('status')).toContainText('Your message is with us');
    expect(bodies).toHaveLength(1);
    expect(bodies[0]).toMatchObject({
      name: 'Test Person',
      email: 'test@example.co.za',
      projectType: 'Business Cloud',
      consent: true,
    });
  });
});

test.describe('early-access form', () => {
  test('requires consent and sends the early-access payload', async ({ page }) => {
    const bodies = await mockApi(page, '/api/quote');
    await page.goto('/business-cloud/early-access');
    const form = page.locator('form');
    await form.getByLabel('Full name').fill('Test Person');
    await form.getByLabel(/Work email/).fill('test@example.co.za');
    await form.getByLabel(/Company/).fill('Test Co');
    await form.getByLabel(/Team size/).selectOption({ index: 1 });
    await form.getByRole('button').last().click();
    expect(bodies).toHaveLength(0);
    await form.locator('input[name="consent"]').check();
    await form.getByRole('button').last().click();
    await expect.poll(() => bodies.length).toBe(1);
    expect(bodies[0]).toMatchObject({ projectType: 'Business Cloud early access', consent: true, productUpdates: false });
  });
});

test.describe('digital assessment', () => {
  test('four questions, details, then a score', async ({ page }) => {
    const bodies = await mockApi(page, '/api/quote');
    await page.goto('/assessment');
    await page.getByRole('button', { name: 'Start the assessment' }).click();
    for (let i = 0; i < 4; i++) {
      await expect(page.getByText(`Question ${i + 1} of 4`)).toBeVisible();
      await page.locator('.aw-option').nth(1).click();
    }
    await page.getByLabel('Full name').fill('Test Person');
    await page.getByLabel('Email').fill('test@example.co.za');
    await page.getByLabel(/I agree that Awaitsi may use these details/).check();
    await page.getByRole('button', { name: 'Show my score' }).click();
    // Answers 40, 30, 40, 30 → overall 35%
    await expect(page.locator('.aw-score')).toHaveText('35%');
    await expect(page.getByText('copy of this report has been sent')).toHaveCount(0);
    expect(bodies[0]).toMatchObject({
      projectType: 'Digital Maturity Assessment',
      businessStage: 'Overall Readiness: 35%',
      consent: true,
    });
  });

  test('going back and changing an answer does not add the scores twice', async ({ page }) => {
    await mockApi(page, '/api/quote');
    await page.goto('/assessment');
    await page.getByRole('button', { name: 'Start the assessment' }).click();
    await page.locator('.aw-option').nth(3).click(); // digital 100
    await page.getByRole('button', { name: '← Back' }).click();
    await page.locator('.aw-option').nth(0).click(); // digital 10
    for (let i = 0; i < 3; i++) await page.locator('.aw-option').nth(0).click();
    await page.getByLabel('Full name').fill('Test Person');
    await page.getByLabel('Email').fill('test@example.co.za');
    await page.getByLabel(/I agree that Awaitsi may use these details/).check();
    await page.getByRole('button', { name: 'Show my score' }).click();
    await expect(page.locator('.aw-score')).toHaveText('10%');
  });
});
