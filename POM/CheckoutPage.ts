import { Locator, Page } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class CheckoutPage {
  firstName: Locator;
  lastName: Locator;
  email: Locator;
  phone: Locator;
  address: Locator;
  city: Locator;
  postalCode: Locator;
  continueToPayment: Locator;

  constructor(private page: Page) {
    this.firstName = this.page.locator('#firstName');
    this.lastName = this.page.locator('#lastName');
    this.email = this.page.locator('#email');
    this.phone = this.page.locator('#phone');
    this.address = this.page.locator('#address');
    this.city = this.page.locator('#city');
    this.postalCode = this.page.locator('#postalCode');

    this.continueToPayment = this.page.getByTestId('shipping-submit-button');
  }

async fillShippingAddress() {

  await this.firstName.type(faker.person.firstName(), { delay: 50 });

  await this.lastName.type(faker.person.lastName(), { delay: 50 });

  await this.email.clear();
  await this.email.type(faker.internet.email(), { delay: 50 });

  await this.phone.type(faker.phone.number(), { delay: 50 });

  await this.address.type(faker.location.streetAddress(), { delay: 50 });

  await this.city.type(faker.location.city(), { delay: 50 });

  await this.postalCode.type(faker.location.zipCode('#####'), { delay: 50 });

  await this.continueToPayment.click();
}

}
