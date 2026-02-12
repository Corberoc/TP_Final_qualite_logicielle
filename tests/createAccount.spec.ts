import { test, expect } from '../fixtures/fixture';

test('inscription', async ({ accountPage,page }) => {
  await page.goto(process.env.URL!);
  await page.getByTestId('login-button').click();
  await accountPage.createAccount();
  await expect(page.getByText('Inscription réussie !', { exact: true })).toBeVisible();
});
