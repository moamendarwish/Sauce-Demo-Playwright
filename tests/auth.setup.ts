import { test as setup, expect } from '@playwright/test';
import { ROUTES, STORAGE_STATE } from '../test-data/paths';
import { users } from '../test-data/users';

setup('authenticate as the standard user', async ({ page }) => {
  await page.goto(ROUTES.login);
  await page.getByTestId('username').fill(users.standard.username);
  await page.getByTestId('password').fill(users.standard.password);
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(ROUTES.inventory);
  await page.context().storageState({ path: STORAGE_STATE });
});
