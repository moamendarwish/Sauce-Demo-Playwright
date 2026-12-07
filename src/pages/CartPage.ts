import type { Locator, Page } from '@playwright/test';
import { ProductListComponent } from '../components/ProductListComponent';

export class CartPage {
  readonly productList: ProductListComponent;
  readonly quantities: Locator;

  private readonly continueShoppingButton: Locator;

  private readonly checkoutButton: Locator;

  constructor(readonly page: Page) {
    this.productList = new ProductListComponent(page);
    this.quantities = page.getByTestId('item-quantity');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async remove(name: string): Promise<void> {
    await this.productList.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
