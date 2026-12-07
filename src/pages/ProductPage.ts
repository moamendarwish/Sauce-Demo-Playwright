import type { Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;

  constructor(readonly page: Page) {
    this.name = page.getByTestId('todo');
    this.description = page.getByTestId('todo');
    this.price = page.getByTestId('todo');
  }
}
