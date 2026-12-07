import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmation: Locator;

  constructor(readonly page: Page) {
    this.confirmation = page.getByRole('heading', { level: 2 });
  }
}
