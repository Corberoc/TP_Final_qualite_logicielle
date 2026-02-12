import { test, expect } from '../fixtures/fixture';


test('Mon test E2E', async ({ accountPage,checkoutPage,paymentPage,page }) => {
    await page.goto(process.env.URL!);
    await page.getByTestId('product-card-1').click();
    await expect(page.getByTestId('product-detail-add-to-cart')).toBeVisible();
    await page.getByTestId('product-detail-add-to-cart').click();
    await expect(page.getByTestId('cart-count')).toHaveText(/^[1-9]\d*$/);
    await page.getByTestId('cart-button').click();
    await page.getByTestId('checkout-button').click();
    await page.getByTestId('checkout-login-button').click();
    await accountPage.createAccount();
    await expect(page.getByText('Inscription réussie !', { exact: true })).toBeVisible();
    await page.getByTestId('cart-button').click();
    await page.getByTestId('checkout-button').click();
    await checkoutPage.fillShippingAddress();
    await paymentPage.fillCardAndPay();
    await expect(page.getByRole('heading', { name: 'Commande confirmée !' })).toBeVisible();
    await page.getByTestId('track-order-button').click();
    await page.getByRole('tab', { name: 'Commandes' }).click();
    await page.locator('button').filter({ hasText: 'Commande #' }).first().click();
});