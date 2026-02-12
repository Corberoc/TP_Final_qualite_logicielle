import { test, expect } from '../fixtures/fixture';


test('Payer Produit', async ({ accountPage,checkoutPage,paymentPage,page }) => {
    await page.goto(process.env.URL!);
    await page.getByTestId('login-button').click();
    await accountPage.loadAccount();
    await expect(page.getByText('Connexion réussie', { exact: true })).toBeVisible();
    await page.getByTestId('product-card-1').click();
    await expect(page.getByTestId('product-detail-add-to-cart')).toBeVisible();
    await page.getByTestId('product-detail-add-to-cart').click();
    await expect(page.getByTestId('cart-count')).toHaveText(/^[1-9]\d*$/);
    await page.getByTestId('cart-button').click();
    await expect(page.getByTestId('checkout-button')).toBeVisible();
    await page.getByTestId('checkout-button').click();
    await checkoutPage.fillShippingAddress();
    await paymentPage.fillCardAndPay();
    await expect(page.getByRole('heading', { name: 'Commande confirmée !' })).toBeVisible();
});