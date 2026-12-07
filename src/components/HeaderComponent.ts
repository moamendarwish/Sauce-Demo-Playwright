import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly title: Locator;
  private readonly menuButton: Locator;
  private readonly logoutButton: Locator;

  constructor(readonly page: Page) {
    this.title = page.getByTestId('title');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutButton.click();
  }
}
