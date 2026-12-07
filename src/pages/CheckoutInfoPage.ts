import type { Locator, Page } from '@playwright/test';
import type { Customer } from '../../test-data/checkout';

export class CheckoutInfoPage {
  readonly errorMessage: Locator;

  constructor(readonly page: Page) {
    this.errorMessage = page.getByTestId('todo');
  }

  async submit(_customer: Customer): Promise<void> {
    throw new Error('Not implemented');
  }
}
