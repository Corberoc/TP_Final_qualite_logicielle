import { Locator, Page } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class AccountPage {
   signupTab: Locator;
   fullName: Locator;
   email: Locator;
   password: Locator;
   confirmPassword: Locator;
   submit: Locator;
   submitLogin: Locator;
   loginEmail: Locator;
   loginPassword: Locator;

  constructor(private page: Page) {
    this.signupTab = this.page.getByTestId('signup-tab');
    this.fullName = this.page.locator('#signup-name');
    this.email = this.page.locator('#signup-email');
    this.password = this.page.locator('#signup-password');
    this.confirmPassword = this.page.locator('#signup-confirm');
    this.submit = this.page.getByTestId('signup-submit-button');
    this.submitLogin = this.page.getByTestId('login-submit-button');
    this.loginEmail = this.page.locator('#login-email');
    this.loginPassword = this.page.locator('#login-password');
  }

  async createAccount() {
    await this.signupTab.click();

    const pwd = faker.internet.password({ length: 10, memorable: false });

    await this.fullName.fill(faker.person.fullName());
    await this.email.fill(faker.internet.email());
    await this.password.fill(pwd);
    await this.confirmPassword.fill(pwd);

    await this.submit.click();
  }

  async loadAccount(){
    await this.loginEmail.fill( process.env.TEST_EMAIL!);
    await this.loginPassword.fill(process.env.TEST_PASSWORD!);
    await this.submitLogin.click();
  }
}
