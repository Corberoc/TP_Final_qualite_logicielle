import { test, expect } from '../fixtures/fixture';

test('Ajouter Produit avec compte', async ({ accountPage, page }) => {
  await page.goto(process.env.URL!);
  await expect(page).toHaveURL(process.env.URL!);
  await page.getByTestId('login-button').click();
  await accountPage.loadAccount();
  await page.getByTestId('product-card-1').click();
  await expect(page.getByTestId('product-detail-add-to-cart')).toBeVisible();
  await page.getByTestId('product-detail-add-to-cart').click();
  await expect(page.getByTestId('cart-count')).toHaveText(/^[1-9]\d*$/);
  await page.getByTestId('cart-button').click();
  await expect(page.getByTestId('checkout-button')).toBeVisible();
  await page.getByTestId('checkout-button').click();
  await expect(page.getByTestId('checkout-back-link')).toBeVisible();
  await page.getByTestId('checkout-back-link').click();
  await expect(page.getByTestId('cart-button')).toBeVisible();
});

test('Ajouter Produit sans compte', async ({ page }) => {
  await page.goto(process.env.URL!);
  await expect(page).toHaveURL(process.env.URL!);
  await page.getByTestId('product-card-1').click();
  await expect(page.getByTestId('product-detail-add-to-cart')).toBeVisible();
  await page.getByTestId('product-detail-add-to-cart').click();
  await expect(page.getByTestId('cart-count')).toHaveText(/^[1-9]\d*$/);
  await page.getByTestId('cart-button').click();
  await expect(page.getByTestId('checkout-button')).toBeVisible();
  await page.getByTestId('checkout-button').click();
  await expect(page.getByTestId('checkout-back-to-cart-button')).toBeVisible();
  await page.getByTestId('checkout-back-to-cart-button').click();
  await expect(page.getByTestId('cart-button')).toBeVisible();
});
