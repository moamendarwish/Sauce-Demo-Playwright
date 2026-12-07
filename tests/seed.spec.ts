import { test, expect } from '@playwright/test';
import { ROUTES } from '../test-data/paths';

// Starting point for `playwright-cli` exploration: a logged-in user on the inventory page.
test('seed', async ({ page }) => {
  await page.goto(ROUTES.inventory);
  await expect(page).toHaveURL(ROUTES.inventory);
});
