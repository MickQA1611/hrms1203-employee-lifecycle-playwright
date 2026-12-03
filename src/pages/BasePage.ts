import { expect, Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly successToast: Locator;
  protected readonly formLoader: Locator;

  constructor(protected readonly page: Page) {
    this.successToast = page.locator('.oxd-toast--success');
    this.formLoader = page.locator('.oxd-form-loader');
  }

  async expectSuccessToast(expectedText: string): Promise<void> {
    await expect(this.successToast.filter({ hasText: expectedText })).toBeVisible();
  }

  async waitForFormToLoad(): Promise<void> {
    await expect(this.formLoader).toHaveCount(0);
  }

  // OrangeHRM renders labels and inputs as siblings inside .oxd-input-group, so inputs are found by label text.
  protected inputByLabel(label: string): Locator {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.getByText(label, { exact: true }) })
      .locator('input');
  }
}
