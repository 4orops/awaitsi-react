import { test, expect } from '@playwright/test';

/** Every pre-rendered page, with words its H1 must contain. */
const pages: [string, RegExp][] = [
  ['/', /Business software built for South Africa/],
  ['/business-cloud', /One account for your customers, billing and team/],
  ['/business-cloud/early-access', /Join the early-access list/],
  ['/pricing', /Plans and prices/],
  ['/platform', /How Business Cloud is built/],
  ['/solutions', /Systems we design and build/],
  ['/solutions/platforms-and-applications', /Platforms and applications/],
  ['/solutions/business-systems', /Business systems/],
  ['/solutions/data-and-intelligence', /Data and intelligence/],
  ['/solutions/ai-and-automation', /AI and automation/],
  ['/industries', /Who we build for/],
  ['/insights', /Articles/],
  ['/insights/closing-the-digital-gap-for-south-african-smes', /Closing the Digital Gap/],
  ['/about', /Building technology with heart/],
  ['/contact', /Talk to us/],
  ['/assessment', /How digital is your business/],
  ['/privacy', /Privacy Policy/],
  ['/terms', /Client Terms/],
];

test.describe('pages', () => {
  for (const [path, h1] of pages) {
    test(`${path} renders with one H1, title and canonical`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toContainText(h1);
      await expect(page).toHaveTitle(/Awaitsi/);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(`https://awaitsi.co.za${path === '/' ? '' : path}`);
      expect(errors, 'no uncaught errors').toEqual([]);
    });
  }

  test('every page is served at its canonical URL with no redirect, and with a trailing slash too', async ({ request }) => {
    for (const [path, h1] of pages) {
      if (path === '/') continue;
      const res = await request.get(path, { maxRedirects: 0 });
      expect(res.status(), `${path} must not redirect`).toBe(200);
      expect(await res.text()).toMatch(h1);
      const slash = await request.get(`${path}/`, { maxRedirects: 0 });
      expect(slash.status(), `${path}/ still works`).toBe(200);
    }
  });

  test('pages are pre-rendered: the HTML contains the content before JavaScript runs', async ({ request }) => {
    const html = await (await request.get('/pricing')).text();
    expect(html).toContain('Plans and prices');
    expect(html).toContain('R350');
    expect(html).toContain('og:image');
  });

  test('footer shows the company name and registration number, and no address', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toContainText('Awaitsi');
    await expect(footer).toContainText('2025/714936/07');
    await expect(footer).not.toContainText('(Pty)');
  });

  test('no case studies or mobile apps are offered', async ({ page }) => {
    for (const path of ['/', '/solutions', '/industries', '/about']) {
      await page.goto(path);
      const text = (await page.locator('main').innerText()).toLowerCase();
      expect(text).not.toContain('kingspath');
      expect(text).not.toContain('case stud');
      expect(text).not.toContain('mobile app');
    }
  });

  test('an unknown URL returns 404 and shows the not-found page', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('We could not find that page');
  });

  test('an unknown solution shows the not-found page', async ({ page }) => {
    await page.goto('/solutions/not-a-real-solution');
    await expect(page.locator('h1')).toHaveText('We could not find that page');
  });
  test('client terms show the approved plan table and no home address', async ({ page }) => {
    await page.goto('/terms');
    const table = page.locator('table');
    await expect(table).toContainText('Starter Website (monthly option)');
    await expect(table).toContainText('Not offered');
    await expect(table).toContainText('R8,000');
    // The registered address is the director's home: not published unless the founder approves it.
    await expect(page.locator('body')).not.toContainText('Fourteen Streams');
    await expect(page.locator('body')).not.toContainText('Warrenton');
  });

  test('privacy policy: retention, Information Officer, billing, and no home address', async ({ page }) => {
    await page.goto('/privacy');
    const main = page.locator('main');
    await expect(main).toContainText('retained for a maximum of 12 months');
    await expect(main).toContainText('Each month we delete enquiries that are more than 12 months old');
    await expect(main).toContainText('Information Officer: Oarabile Kgatlhane');
    await expect(main).toContainText('Financial records are kept for 7 years');
    await expect(main).toContainText('processed by Paystack');
    await expect(main).toContainText('Supabase stores them in Ireland (European Union)');
    await expect(main).toContainText('We only send product updates if you tick the box');
    await expect(main).not.toContainText('Fourteen Streams');
    await expect(main).not.toContainText('Warrenton');
  });
});
