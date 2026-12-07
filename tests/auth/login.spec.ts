// spec: specs/authentication.plan.md
import { test, expect } from '../../src/fixtures/test';
import { rejectedLogins } from '../../test-data/login';
import { loginErrors } from '../../test-data/messages';
import { ROUTES } from '../../test-data/paths';
import { users } from '../../test-data/users';

// These tests exercise signing in, so they start without the shared session.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authentication', () => {
  test('standard user can sign in', { tag: '@smoke' }, async ({ loginPage, header, page }) => {
    await loginPage.goto();
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(ROUTES.inventory);
    await expect(header.title).toHaveText('Products');
  });

  for (const { scenario, user, error } of rejectedLogins) {
    test(`rejects sign-in with ${scenario}`, async ({ loginPage, page }) => {
      await loginPage.goto();
      await loginPage.login(user);

      await expect(loginPage.errorMessage).toHaveText(error);
      await expect(page).toHaveURL(ROUTES.login);
    });
  }

  for (const path of [ROUTES.inventory, ROUTES.cart]) {
    test(`redirects anonymous visitors away from ${path}`, async ({ loginPage, page }) => {
      await page.goto(path);

      await expect(page).toHaveURL(ROUTES.login);
      await expect(loginPage.errorMessage).toHaveText(loginErrors.accessDenied(path));
    });
  }

  test('user can log out', async ({ loginPage, header, page }) => {
    await loginPage.goto();
    await loginPage.login(users.standard);
    await header.logout();

    await expect(loginPage.loginButton).toBeVisible();
    await page.goto(ROUTES.inventory);
    await expect(loginPage.errorMessage).toHaveText(loginErrors.accessDenied(ROUTES.inventory));
  });
});
