import { test as setup, expect } from '../src/fixtures/test';
import { ROUTES, STORAGE_STATE } from '../test-data/paths';
import { users } from '../test-data/users';

setup('authenticate as the standard user', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login(users.standard);

  await expect(page).toHaveURL(ROUTES.inventory);
  await page.context().storageState({ path: STORAGE_STATE });
});
