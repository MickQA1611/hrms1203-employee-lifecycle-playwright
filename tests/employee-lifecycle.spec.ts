import { test, expect } from '../src/fixtures/test-fixtures';
import { env } from '../src/config/env';
import { Employee } from '../src/data/Employee';
import { EmployeeFactory } from '../src/data/EmployeeFactory';
import { logger } from '../src/utils/logger';

test.describe('HRMS employee lifecycle', () => {
  let createdEmployeeId: string | undefined;
  let employeeDeleted = false;

  test.afterEach(async ({ page, loginPage, navigationMenu, employeeListPage }) => {
    if (!createdEmployeeId || employeeDeleted) return;

    logger.warn(`Test ended before deletion, cleaning up Employee ID ${createdEmployeeId}`);
    try {
      await page.goto('/web/index.php/pim/viewEmployeeList');
      if (page.url().includes('/auth/login')) {
        await loginPage.loginAs(env.adminUsername, env.adminPassword);
        await navigationMenu.openPim();
      }
      await employeeListPage.searchByEmployeeId(createdEmployeeId);
      await employeeListPage.deleteEmployee(createdEmployeeId);
    } catch (error) {
      logger.error(`Cleanup failed for Employee ID ${createdEmployeeId}: ${error}`);
    }
  });

  test('create, search, update and delete an employee', async ({
    loginPage,
    navigationMenu,
    addEmployeePage,
    employeeListPage,
    personalDetailsPage,
  }) => {
    const employee: Employee = EmployeeFactory.create();
    const updatedEmployee: Employee = EmployeeFactory.createUpdateFor(employee);

    await test.step('Step 1: Login as Admin', async () => {
      await loginPage.open();
      await loginPage.loginAs(env.adminUsername, env.adminPassword);
      await loginPage.expectLoggedIn();
    });

    await test.step('Step 2: Create employee and validate dynamic Employee ID', async () => {
      await navigationMenu.openPim();
      await navigationMenu.openPimTab('Add Employee');

      createdEmployeeId = await addEmployeePage.getGeneratedEmployeeId();
      expect(createdEmployeeId, 'Employee ID should be auto-generated and numeric').toMatch(/^\d+$/);

      await addEmployeePage.fillAndSave(employee);
      await personalDetailsPage.expectDetailsToMatch(employee, createdEmployeeId);
    });

    await test.step('Step 3: Search employee by generated ID', async () => {
      await navigationMenu.openPimTab('Employee List');
      await employeeListPage.searchByEmployeeId(createdEmployeeId!);

      const row = await employeeListPage.expectSingleResultFor(createdEmployeeId!);
      expect(row.id).toBe(createdEmployeeId);
      expect(row.firstAndMiddleName).toBe(`${employee.firstName} ${employee.middleName}`);
      expect(row.lastName).toBe(employee.lastName);
    });

    await test.step('Step 4: Update employee details', async () => {
      await employeeListPage.openEmployee(createdEmployeeId!);
      await personalDetailsPage.updateName(updatedEmployee);
    });

    await test.step('Step 5: Verify update', async () => {
      await personalDetailsPage.reload();
      await personalDetailsPage.expectDetailsToMatch(updatedEmployee, createdEmployeeId!);

      await navigationMenu.openPimTab('Employee List');
      await employeeListPage.searchByEmployeeId(createdEmployeeId!);
      const row = await employeeListPage.expectSingleResultFor(createdEmployeeId!);
      expect(row.firstAndMiddleName).toBe(`${updatedEmployee.firstName} ${updatedEmployee.middleName}`);
      expect(row.lastName).toBe(updatedEmployee.lastName);
    });

    await test.step('Step 6: Delete employee', async () => {
      await employeeListPage.deleteEmployee(createdEmployeeId!);
      employeeDeleted = true;
    });

    await test.step('Step 7: Search after deletion returns no records', async () => {
      await employeeListPage.searchByEmployeeId(createdEmployeeId!);
      await employeeListPage.expectNoRecordsFound();
    });
  });
});
