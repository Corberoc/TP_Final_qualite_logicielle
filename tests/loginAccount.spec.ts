import { test, expect } from '../fixtures/fixture';

test('connexion', async ({ accountPage,page }) => {
  await page.goto(process.env.URL!);
  await page.getByTestId('login-button').click();
  await accountPage.loadAccount();
  await expect(page.getByText('Connexion réussie', { exact: true })).toBeVisible();
});
