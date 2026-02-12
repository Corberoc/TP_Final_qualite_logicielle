import { Locator, Page } from '@playwright/test';
import { faker } from '@faker-js/faker';

export class ContactPage {
  fullName: Locator;
  email: Locator;
  subject: Locator;
  message: Locator;
  sendButton: Locator;

  constructor(private page: Page) {
    this.fullName = this.page.locator('#name');
    this.email = this.page.locator('#email');
    this.subject = this.page.locator('#subject');
    this.message = this.page.locator('#message');

    this.sendButton = this.page.getByRole('button', { name: /envoyer le message/i });
  }

  async sendRandomMessage() {
    await this.fullName.fill(faker.person.fullName());
    await this.email.fill(faker.internet.email());
    await this.subject.fill(faker.lorem.sentence(4));
    await this.message.fill(faker.lorem.paragraph());

    await this.sendButton.click();
  }
}
