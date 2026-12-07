import type { Locator, Page } from '@playwright/test';
import { ProductListComponent } from '../components/ProductListComponent';

export class CheckoutOverviewPage {
  readonly productList: ProductListComponent;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;

  private readonly finishButton: Locator;

  constructor(readonly page: Page) {
    this.productList = new ProductListComponent(page);
    this.itemTotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
