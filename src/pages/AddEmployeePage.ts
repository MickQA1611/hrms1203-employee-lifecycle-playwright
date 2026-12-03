import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Employee } from '../data/Employee';
import { logger } from '../utils/logger';

export class AddEmployeePage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly middleNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly employeeIdInput: Locator;
  private readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.employeeIdInput = this.inputByLabel('Employee Id');
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  // The ID is pre-filled asynchronously by the app, so we wait for a non-empty value instead of reading it immediately.
  async getGeneratedEmployeeId(): Promise<string> {
    await expect(this.employeeIdInput).not.toHaveValue('');
    const employeeId = await this.employeeIdInput.inputValue();
    logger.info(`System generated Employee ID: ${employeeId}`);
    return employeeId;
  }

  async fillAndSave(employee: Employee): Promise<void> {
    logger.info(`Creating employee: ${employee.firstName} ${employee.middleName} ${employee.lastName}`);
    await this.firstNameInput.fill(employee.firstName);
    await this.middleNameInput.fill(employee.middleName);
    await this.lastNameInput.fill(employee.lastName);
    await this.saveButton.click();
    await this.expectSuccessToast('Successfully Saved');
    await expect(this.page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
  }
}
