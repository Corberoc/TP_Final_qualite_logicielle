import { Locator, Page } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class ProfilePage {
  userMenuButton: Locator;
  accountLink: Locator;
  editButton: Locator;
  saveButton: Locator;

  fullNameInput: Locator;
  phoneInput: Locator;
  cityInput: Locator;
  addressInput: Locator;
  postalCodeInput: Locator;

  constructor(private page: Page) {
    this.userMenuButton = this.page.getByTestId('user-menu-button');
    this.accountLink = this.page.getByTestId('account-link');

    this.editButton = this.page.getByTestId('account-edit-button');

    this.saveButton = this.page.getByTestId('account-save-button');
    
    this.fullNameInput = this.page.getByTestId('account-fullname-input');

    this.phoneInput = this.page.getByTestId('account-phone-input');
    this.cityInput = this.page.getByTestId('account-city-input');
    this.addressInput = this.page.getByTestId('account-address-input');
    this.postalCodeInput = this.page.getByTestId('account-postalcode-input');
  }

  async updateProfileInfo() {
    await this.userMenuButton.click();
    await this.accountLink.click();
    await this.editButton.click();
    await this.fullNameInput.clear();
    await this.fullNameInput.fill(faker.person.fullName());
    await this.phoneInput.clear();
    await this.phoneInput.fill(faker.phone.number());
    await this.cityInput.clear();
    await this.cityInput.fill(faker.location.city());
    await this.addressInput.clear();
    await this.addressInput.fill(faker.location.streetAddress());
    await this.postalCodeInput.clear();
    await this.postalCodeInput.fill(faker.location.zipCode('#####'));
    await this.saveButton.click();
  }
}
