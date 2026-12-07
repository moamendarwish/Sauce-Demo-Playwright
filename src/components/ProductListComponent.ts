import type { Locator, Page } from '@playwright/test';

export class ProductListComponent {
  readonly names: Locator;
  readonly prices: Locator;

  constructor(page: Page) {
    this.names = page.getByTestId('todo');
    this.prices = page.getByTestId('todo');
  }
}
