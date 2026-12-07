import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly title: Locator;

  constructor(readonly page: Page) {
    this.title = page.getByTestId('todo');
  }

  async logout(): Promise<void> {
    throw new Error('Not implemented');
  }
}
