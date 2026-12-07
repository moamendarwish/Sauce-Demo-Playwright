import type { Page } from '@playwright/test';
import type { SortLabel } from '../../test-data/sorting';
import { ProductListComponent } from '../components/ProductListComponent';

export class InventoryPage {
  readonly productList: ProductListComponent;

  constructor(readonly page: Page) {
    this.productList = new ProductListComponent(page);
  }

  async goto(): Promise<void> {
    throw new Error('Not implemented');
  }

  async sortBy(_option: SortLabel): Promise<void> {
    throw new Error('Not implemented');
  }

  async openProduct(_name: string): Promise<void> {
    throw new Error('Not implemented');
  }
}
