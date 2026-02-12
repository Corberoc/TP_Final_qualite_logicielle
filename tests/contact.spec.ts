import { test, expect } from '../fixtures/fixture';

test('Envoyer un message', async ({ contactPage, page }) => {
  await page.goto(process.env.URL!);
  await expect(page).toHaveURL(process.env.URL!);
  await page.getByTestId('nav-link-contact').click();
  await expect(page).toHaveURL(/contact/i);
  await contactPage.sendRandomMessage();
  await expect(page.getByText('Message envoyé !')).toBeVisible();
});
