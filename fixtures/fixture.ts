import { test as base } from '@playwright/test';
import { AccountPage } from '../POM/AccountPage';
import { CheckoutPage } from '../POM/CheckoutPage';
import { PaymentPage } from '../POM/PaymentPage';
import { ContactPage } from '../POM/ContactPage';
import { ProfilePage } from '../POM/ProfilePage';

type Fixtures = {
  accountPage: AccountPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  contactPage: ContactPage;
  profilePage: ProfilePage;
};

const test = base.extend<Fixtures>({
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
    contactPage: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
    profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
});

const expect = base.expect;
export { test, expect };
