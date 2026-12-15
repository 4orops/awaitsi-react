import { test, expect } from '@playwright/test';

const plans = [
  { name: 'Care Plan', monthly: 'R350', yearly: 'R3,500' },
  { name: 'Care Plan + AI', monthly: 'R700', yearly: 'R7,000' },
  { name: 'Website + CRM', monthly: 'R450', yearly: 'R4,500' },
  { name: 'Website + CRM + AI', monthly: 'R800', yearly: 'R8,000' },
  { name: 'Starter Website', monthly: 'R399', yearly: null },
];

test.describe('pricing', () => {
  test('shows the five approved plans with monthly prices', async ({ page }) => {
    await page.goto('/pricing');
    for (const p of plans) {
      const card = page.getByRole('article', { name: p.name, exact: true });
      await expect(card).toContainText(`${p.monthly} / month`);
    }
  });

  test('yearly toggle shows yearly prices; Starter Website is monthly only', async ({ page }) => {
    await page.goto('/pricing');
    const yearly = page.getByRole('button', { name: 'Yearly' });
    await yearly.click();
    await expect(yearly).toHaveAttribute('aria-pressed', 'true');
    for (const p of plans) {
      const card = page.getByRole('article', { name: p.name, exact: true });
      if (p.yearly) await expect(card).toContainText(`${p.yearly} / year`);
      else await expect(card).toContainText('Monthly only');
    }
  });

  test('states the terms: no VAT, fees included, minimum term, no trial, launch', async ({ page }) => {
    await page.goto('/pricing');
    const main = page.locator('main');
    await expect(main).toContainText('not VAT registered');
    await expect(main).toContainText("Paystack's card fees are included");
    await expect(main).toContainText('12-month minimum term');
    await expect(main).toContainText('No free trial');
    await expect(main).toContainText('Payments open at launch in 2027');
  });
});
