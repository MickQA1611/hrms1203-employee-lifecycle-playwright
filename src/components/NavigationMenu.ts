import { expect, Locator, Page } from '@playwright/test';
import { logger } from '../utils/logger';

export class NavigationMenu {
  private readonly pimSideMenuLink: Locator;

  constructor(private readonly page: Page) {
    this.pimSideMenuLink = page.getByRole('link', { name: 'PIM' });
  }

  async openPim(): Promise<void> {
    logger.info('Navigating to PIM module');
    await this.pimSideMenuLink.click();
    await expect(this.page).toHaveURL(/pim\/viewEmployeeList/);
  }

  async openPimTab(tabName: 'Employee List' | 'Add Employee'): Promise<void> {
    logger.info(`Opening PIM tab: ${tabName}`);
    await this.page.getByRole('link', { name: tabName }).click();
  }
}
