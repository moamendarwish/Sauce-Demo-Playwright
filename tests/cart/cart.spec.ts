// spec: specs/cart.plan.md
import { test, expect } from '../../src/fixtures/test';
import { formatPrice, products } from '../../test-data/products';

const { backpack, bikeLight } = products;

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test(
    'added product appears in the cart',
    { tag: '@smoke' },
    async ({ inventoryPage, header, cartPage }) => {
      await inventoryPage.addToCart(backpack.name);
      await header.openCart();

      await expect(cartPage.productList.names).toHaveText([backpack.name]);
      await expect(cartPage.productList.prices).toHaveText([formatPrice(backpack.price)]);
      await expect(cartPage.quantities).toHaveText(['1']);
    },
  );

  test('badge follows the number of items', async ({ inventoryPage, header }) => {
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
    await expect(header.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart(backpack.name);
    await expect(header.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart(bikeLight.name);
    await expect(header.cartBadge).toBeHidden();
  });

  test('product can be removed on the cart page', async ({ inventoryPage, header, cartPage }) => {
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
    await header.openCart();

    await cartPage.remove(backpack.name);

    await expect(cartPage.productList.names).toHaveText([bikeLight.name]);
    await expect(header.cartBadge).toHaveText('1');
  });

  test('product can be added from its details page', async ({
    inventoryPage,
    productPage,
    header,
    cartPage,
    page,
  }) => {
    await inventoryPage.openProduct(backpack.name);
    await expect(page).toHaveURL(/inventory-item\.html/);

    await productPage.addToCart();

    await expect(header.cartBadge).toHaveText('1');
    await header.openCart();
    await expect(cartPage.productList.names).toHaveText([backpack.name]);
  });

  test('cart survives a reload and navigation', async ({
    inventoryPage,
    header,
    cartPage,
    page,
  }) => {
    await inventoryPage.addToCart(backpack.name);
    await header.openCart();

    await page.reload();
    await expect(cartPage.productList.names).toHaveText([backpack.name]);
    await cartPage.continueShopping();

    await expect(header.cartBadge).toHaveText('1');
  });
});
