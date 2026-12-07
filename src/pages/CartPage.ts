import type { Locator, Page } from '@playwright/test';
import { ProductListComponent } from '../components/ProductListComponent';

export class CartPage {
  readonly productList: ProductListComponent;
  readonly quantities: Locator;

  constructor(readonly page: Page) {
    this.productList = new ProductListComponent(page);
    this.quantities = page.getByTestId('todo');
  }

  async remove(_name: string): Promise<void> {
    throw new Error('Not implemented');
  }

  async continueShopping(): Promise<void> {
    throw new Error('Not implemented');
  }
}
