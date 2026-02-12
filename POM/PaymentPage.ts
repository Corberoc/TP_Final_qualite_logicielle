import { fa, faker } from '@faker-js/faker';  
import { Locator, Page } from '@playwright/test';

export class PaymentPage {
  cardNumber: Locator;
  cardName: Locator;
  expiry: Locator;
  cvv: Locator;
  payButton: Locator;

  constructor(private page: Page) {
    this.cardNumber = this.page.locator('#cardNumber');
    this.cardName = this.page.locator('#cardName');
    this.expiry = this.page.locator('#expiry');
    this.cvv = this.page.locator('#cvv');
    this.payButton = this.page.getByTestId('payment-submit-button');
  }

  async fillCardAndPay() {
    await this.cardNumber.fill(faker.finance.creditCardNumber());
    await this.cardName.fill(faker.person.fullName());
    await this.expiry.fill(faker.date.future().toLocaleDateString('en-CA', { month: '2-digit', year: '2-digit' }));
    await this.cvv.fill(faker.finance.creditCardCVV());
    await this.payButton.click();
  }
}
