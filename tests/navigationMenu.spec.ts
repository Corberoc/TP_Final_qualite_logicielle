import { test, expect } from '@playwright/test';

test('Navigation', async ({ page }) => {
  await page.goto(process.env.URL!);
  await page.getByTestId('nav-link-home').click();
  await expect(page).toHaveURL(process.env.URL!);
  await page.getByTestId('nav-link-products').click();
  await expect(page).toHaveURL(/products/i);
  await expect(page.getByTestId('product-card-1')).toBeVisible();
  await page.getByTestId('nav-link-about').click();
  await expect(page).toHaveURL(/about/i);
  await page.getByTestId('nav-link-contact').click();
await expect(page).toHaveURL(/contact/i);

});
