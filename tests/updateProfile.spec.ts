import { test, expect } from '../fixtures/fixture';

test('Modifier informations personnelles', async ({ accountPage, profilePage, page }) => {
  page.goto(process.env.URL!);
  page.getByTestId('login-button').click();
  await accountPage.loadAccount();
  await expect(page.getByText('Connexion réussie', { exact: true })).toBeVisible();
  await profilePage.updateProfileInfo();
  await expect(page.getByText('Profil mis à jour', { exact: true })).toBeVisible();
});
