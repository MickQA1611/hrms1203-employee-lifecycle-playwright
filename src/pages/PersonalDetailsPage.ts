import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Employee } from '../data/Employee';
import { logger } from '../utils/logger';

export class PersonalDetailsPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly middleNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly employeeIdInput: Locator;
  private readonly personalDetailsSaveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.employeeIdInput = this.inputByLabel('Employee Id');
    // The page has a second Save button for custom fields; the first one belongs to the personal details form.
    this.personalDetailsSaveButton = page.getByRole('button', { name: 'Save' }).first();
  }

  async updateName(employee: Employee): Promise<void> {
    logger.info(`Updating employee name to: ${employee.firstName} ${employee.middleName} ${employee.lastName}`);
    await this.waitForDetailsToLoad();
    await this.firstNameInput.fill(employee.firstName);
    await this.middleNameInput.fill(employee.middleName);
    await this.lastNameInput.fill(employee.lastName);
    await this.personalDetailsSaveButton.click();
    await this.expectSuccessToast('Successfully Updated');
  }

  async expectDetailsToMatch(employee: Employee, employeeId: string): Promise<void> {
    await this.waitForDetailsToLoad();
    await expect(this.firstNameInput).toHaveValue(employee.firstName);
    await expect(this.middleNameInput).toHaveValue(employee.middleName);
    await expect(this.lastNameInput).toHaveValue(employee.lastName);
    await expect(this.employeeIdInput).toHaveValue(employeeId);
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  private async waitForDetailsToLoad(): Promise<void> {
    await expect(this.firstNameInput).not.toHaveValue('');
    await this.waitForFormToLoad();
  }
}
