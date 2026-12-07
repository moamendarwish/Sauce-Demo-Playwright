import type { Locator, Page } from '@playwright/test';
import { ProductListComponent } from '../components/ProductListComponent';

export class CheckoutOverviewPage {
  readonly productList: ProductListComponent;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;

  constructor(readonly page: Page) {
    this.productList = new ProductListComponent(page);
    this.itemTotal = page.getByTestId('todo');
    this.tax = page.getByTestId('todo');
    this.total = page.getByTestId('todo');
  }

  async finish(): Promise<void> {
    throw new Error('Not implemented');
  }
}
