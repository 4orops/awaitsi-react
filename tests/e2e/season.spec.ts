import { test, expect } from '@playwright/test';

/**
 * Christmas decoration (app/lib/season.ts): shown from 1 December 2026 through the end
 * of 6 January 2027, South African time, decided in the browser at page load.
 */
const at = (iso: string) => new Date(iso);

test.describe('seasonal decoration', () => {
  test('shows on 23 December: garland, trees and greeting', async ({ page }) => {
    await page.clock.setFixedTime(at('2026-12-23T10:00:00+02:00'));
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-season', 'christmas');
    await expect(page.locator('.aw-garland')).toBeVisible();
    await expect(page.locator('.aw-hero__eyebrow')).toContainText(/season's greetings/i, { useInnerText: true });
    await expect(page.locator('.aw-hero__eyebrow')).toContainText('Awaitsi Business Cloud · live in pilot');
  });

  test('still shows at 23:59 on 6 January, South African time', async ({ page }) => {
    await page.clock.setFixedTime(at('2027-01-06T23:59:00+02:00'));
    await page.goto('/pricing');
    await expect(page.locator('html')).toHaveAttribute('data-season', 'christmas');
    await expect(page.locator('.aw-garland')).toBeVisible();
  });

  test('is gone from midnight on 7 January, South African time', async ({ page }) => {
    await page.clock.setFixedTime(at('2027-01-07T00:00:00+02:00'));
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveAttribute('data-season', /.*/);
    await expect(page.locator('.aw-garland')).toBeHidden();
    await expect(page.locator('.aw-season-trees')).toBeHidden();
    await expect(page.locator('.aw-hero__eyebrow')).not.toContainText(/season's greetings/i, { useInnerText: true });
  });

  test('does not show before 1 December', async ({ page }) => {
    await page.clock.setFixedTime(at('2026-11-30T23:59:00+02:00'));
    await page.goto('/');
    await expect(page.locator('.aw-garland')).toBeHidden();
  });

  test('?season=off and ?season=on override the date', async ({ page }) => {
    await page.clock.setFixedTime(at('2026-12-23T10:00:00+02:00'));
    await page.goto('/?season=off');
    await expect(page.locator('.aw-garland')).toBeHidden();
    await page.clock.setFixedTime(at('2027-02-01T10:00:00+02:00'));
    await page.goto('/?season=on');
    await expect(page.locator('.aw-garland')).toBeVisible();
  });

  test('the decoration is hidden from screen readers and does not block clicks', async ({ page }) => {
    await page.clock.setFixedTime(at('2026-12-23T10:00:00+02:00'));
    await page.goto('/');
    await expect(page.locator('.aw-garland')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.aw-garland')).toHaveCSS('pointer-events', 'none');
    // The first link under the garland must still be clickable.
    await page.getByRole('link', { name: 'Join early access' }).first().click();
    await expect(page).toHaveURL(/early-access/);
  });
});
