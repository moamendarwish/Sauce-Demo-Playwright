import type { Locator, Page } from '@playwright/test';
import type { User } from '../../test-data/users';

export class LoginPage {
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(readonly page: Page) {
    this.loginButton = page.getByTestId('todo');
    this.errorMessage = page.getByTestId('todo');
  }

  async goto(): Promise<void> {
    throw new Error('Not implemented');
  }

  async login(_user: User): Promise<void> {
    throw new Error('Not implemented');
  }
}
