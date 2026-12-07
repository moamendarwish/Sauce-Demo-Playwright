import { test as base } from '@playwright/test';
import { HeaderComponent } from '../components/HeaderComponent';
import { LoginPage } from '../pages/LoginPage';

interface Pages {
  header: HeaderComponent;
  loginPage: LoginPage;
}

export const test = base.extend<Pages>({
  header: async ({ page }, use) => use(new HeaderComponent(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
});

export { expect } from '@playwright/test';
