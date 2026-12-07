import type { Locator, Page } from '@playwright/test';
import { ROUTES } from '../../test-data/paths';
import type { SortLabel } from '../../test-data/sorting';
import { ProductListComponent } from '../components/ProductListComponent';

export class InventoryPage {
  readonly productList: ProductListComponent;
  private readonly sortDropdown: Locator;

  constructor(readonly page: Page) {
    this.productList = new ProductListComponent(page);
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
  }

  async goto(): Promise<void> {
    await this.page.goto(ROUTES.inventory);
  }

  async sortBy(option: SortLabel): Promise<void> {
    await this.sortDropdown.selectOption({ label: option });
  }

  async addToCart(_name: string): Promise<void> {
    throw new Error('Not implemented');
  }

  async removeFromCart(_name: string): Promise<void> {
    throw new Error('Not implemented');
  }

  async openProduct(name: string): Promise<void> {
    await this.productList.item(name).getByText(name, { exact: true }).click();
  }
}
