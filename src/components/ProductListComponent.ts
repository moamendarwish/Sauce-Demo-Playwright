import type { Locator, Page } from '@playwright/test';

/** The product rows shared by the inventory, cart and checkout overview pages. */
export class ProductListComponent {
  readonly items: Locator;
  readonly names: Locator;
  readonly prices: Locator;

  constructor(private readonly page: Page) {
    this.items = page.getByTestId('inventory-item');
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
  }

  item(name: string): Locator {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }
}
