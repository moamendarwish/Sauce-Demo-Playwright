// spec: specs/inventory.plan.md
import { test, expect } from '../../src/fixtures/test';
import { catalogue, formatPrice, products } from '../../test-data/products';
import { sortCases } from '../../test-data/sorting';

test.describe('Inventory', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('catalogue shows every product', { tag: '@smoke' }, async ({ inventoryPage }) => {
    const { names, prices } = inventoryPage.productList;

    await expect(names).toHaveText(catalogue.map((product) => product.name));
    await expect(prices).toHaveText(catalogue.map((product) => formatPrice(product.price)));
  });

  for (const { option, expected } of sortCases) {
    test(`sorts products by ${option}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);

      await expect(inventoryPage.productList.names).toHaveText(
        expected.map((product) => product.name),
      );
    });
  }

  test('shows product details', async ({ inventoryPage, productPage, page }) => {
    const product = products.onesie;

    await inventoryPage.openProduct(product.name);
    await expect(page).toHaveURL(/inventory-item\.html/);

    await expect(productPage.name).toHaveText(product.name);
    await expect(productPage.description).toHaveText(product.description);
    await expect(productPage.price).toHaveText(formatPrice(product.price));
  });
});
