import { test, expect } from '../fixtures/fixture';

test('supprimer compte', async ({ accountPage, profilePage, page }) => {
  await page.goto(process.env.URL!);
  await page.getByTestId('login-button').click();
  await accountPage.loadAccount();
  await expect(page.getByText('Connexion réussie', { exact: true })).toBeVisible();
  await profilePage.userMenuButton.click();
  await profilePage.accountLink.click();
  await page.getByRole('tab', { name: 'Paramètres' }).click();
  await page.getByRole('button', { name: /^Supprimer mon compte$/ }).click();
});
