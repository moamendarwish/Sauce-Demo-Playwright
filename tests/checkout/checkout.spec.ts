// spec: specs/checkout.plan.md
import { test, expect } from '../../src/fixtures/test';
import { customer, incompleteCustomers, TAX_RATE } from '../../test-data/checkout';
import { ORDER_CONFIRMATION } from '../../test-data/messages';
import { ROUTES } from '../../test-data/paths';
import { formatPrice, products } from '../../test-data/products';

const order = [products.backpack, products.bikeLight];

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.goto();
    for (const product of order) {
      await inventoryPage.addToCart(product.name);
    }
    await header.openCart();
    await cartPage.checkout();
  });

  test(
    'customer can complete an order',
    { tag: '@smoke' },
    async ({ checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage, header }) => {
      await checkoutInfoPage.submit(customer);
      await expect(checkoutOverviewPage.productList.names).toHaveText(order.map((p) => p.name));

      await checkoutOverviewPage.finish();

      await expect(checkoutCompletePage.confirmation).toHaveText(ORDER_CONFIRMATION);
      await expect(header.cartBadge).toBeHidden();
    },
  );

  for (const { missing, customer: incomplete, error } of incompleteCustomers) {
    test(`requires the ${missing}`, async ({ checkoutInfoPage, page }) => {
      await checkoutInfoPage.submit(incomplete);

      await expect(checkoutInfoPage.errorMessage).toHaveText(error);
      await expect(page).toHaveURL(ROUTES.checkoutInfo);
    });
  }

  test('order totals are correct', async ({ checkoutInfoPage, checkoutOverviewPage }) => {
    const itemTotal = order.reduce((sum, product) => sum + product.price, 0);
    const tax = Math.round(itemTotal * TAX_RATE * 100) / 100;

    await checkoutInfoPage.submit(customer);

    await expect(checkoutOverviewPage.itemTotal).toHaveText(
      `Item total: ${formatPrice(itemTotal)}`,
    );
    await expect(checkoutOverviewPage.tax).toHaveText(`Tax: ${formatPrice(tax)}`);
    await expect(checkoutOverviewPage.total).toHaveText(`Total: ${formatPrice(itemTotal + tax)}`);
  });
});
