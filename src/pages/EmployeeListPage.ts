import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export interface EmployeeRow {
  id: string;
  firstAndMiddleName: string;
  lastName: string;
}

export class EmployeeListPage extends BasePage {
  private readonly employeeIdFilter: Locator;
  private readonly searchButton: Locator;
  private readonly resultRows: Locator;
  private readonly noRecordsMessage: Locator;
  private readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    super(page);
    this.employeeIdFilter = this.inputByLabel('Employee Id');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resultRows = page.locator('.oxd-table-body .oxd-table-card');
    this.noRecordsMessage = page.locator('.orangehrm-horizontal-padding').getByText('No Records Found');
    this.confirmDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });
  }

  async searchByEmployeeId(employeeId: string): Promise<void> {
    logger.info(`Searching for Employee ID: ${employeeId}`);
    await this.employeeIdFilter.fill(employeeId);
    await this.searchButton.click();
    await this.waitForFormToLoad();
  }

  async expectSingleResultFor(employeeId: string): Promise<EmployeeRow> {
    const row = this.rowForEmployeeId(employeeId);
    await expect(this.resultRows).toHaveCount(1);
    await expect(row).toBeVisible();
    return this.readRow(row);
  }

  async expectNoRecordsFound(): Promise<void> {
    await expect(this.noRecordsMessage).toBeVisible();
    await expect(this.resultRows).toHaveCount(0);
  }

  async openEmployee(employeeId: string): Promise<void> {
    logger.info(`Opening Employee ID: ${employeeId}`);
    await this.rowForEmployeeId(employeeId).click();
    await expect(this.page).toHaveURL(/pim\/viewPersonalDetails\/empNumber\/\d+/);
  }

  async deleteEmployee(employeeId: string): Promise<void> {
    logger.info(`Deleting Employee ID: ${employeeId}`);
    await this.rowForEmployeeId(employeeId).locator('button:has(.bi-trash)').click();
    await this.confirmDeleteButton.click();
    await this.expectSuccessToast('Successfully Deleted');
  }

  private rowForEmployeeId(employeeId: string): Locator {
    return this.resultRows.filter({
      has: this.page.getByRole('cell', { name: employeeId, exact: true }),
    });
  }

  private async readRow(row: Locator): Promise<EmployeeRow> {
    const cells = row.getByRole('cell');
    return {
      id: (await cells.nth(1).innerText()).trim(),
      firstAndMiddleName: (await cells.nth(2).innerText()).trim(),
      lastName: (await cells.nth(3).innerText()).trim(),
    };
  }
}
