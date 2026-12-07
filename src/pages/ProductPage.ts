import type { Locator, Page } from '@playwright/test';

export class ProductPage {
  /** Only rendered on this page, so tests use it to know the view has switched. */
  readonly backButton: Locator;
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;

  private readonly addToCartButton: Locator;

  constructor(readonly page: Page) {
    this.backButton = page.getByTestId('back-to-products');
    this.name = page.getByTestId('inventory-item-name');
    this.description = page.getByTestId('inventory-item-desc');
    this.price = page.getByTestId('inventory-item-price');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
