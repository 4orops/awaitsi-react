import { test, expect } from '@playwright/test';

test.describe('navigation', () => {
  test('skip link moves focus to the main content', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: /skip to/i });
    await expect(skip).toBeFocused();
    await skip.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('Sign in goes to the Awaitsi app, not this site', async ({ page, isMobile }) => {
    await page.goto('/');
    if (isMobile) await page.getByRole('button', { name: /menu/i }).click();
    const signIn = page.getByRole('link', { name: 'Sign in' }).first();
    await expect(signIn).toHaveAttribute('href', 'https://app.awaitsi.co.za');
  });

  test('main menu reaches every section', async ({ page, isMobile }) => {
    await page.goto('/');
    for (const [label, path] of [
      ['Business Cloud', '/business-cloud'],
      ['Pricing', '/pricing'],
      ['Platform', '/platform'],
      ['Solutions', '/solutions'],
      ['Industries', '/industries'],
      ['Insights', '/insights'],
      ['About', '/about'],
    ]) {
      if (isMobile) {
        const button = page.getByRole('button', { name: /menu/i });
        await button.click();
        await expect(button).toHaveAttribute('aria-expanded', 'true');
      }
      await page.locator('header').getByRole('link', { name: label, exact: true }).locator('visible=true').first().click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
    }
  });
});
