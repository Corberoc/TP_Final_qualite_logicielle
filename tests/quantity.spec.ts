import { test, expect } from '@playwright/test';

test("Augmenter et diminuer la quantité", async ({ page }) => {
  await page.goto(process.env.URL!);
  await page.getByTestId('product-card-1').click();
  await page.getByTestId('product-detail-add-to-cart').click();
  await page.getByTestId('cart-button').click();

  const increase = page.getByTestId('increase-quantity-1');
  const decrease = page.getByTestId('decrease-quantity-1');

  await expect(page.getByTestId('quantity-1')).toHaveText('1');
  await increase.click();
  await expect(page.getByTestId('quantity-1')).toHaveText('2');
  await decrease.click();
  await decrease.click();
});
