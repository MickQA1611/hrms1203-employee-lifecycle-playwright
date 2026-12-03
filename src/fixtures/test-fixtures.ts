import { test as base } from '@playwright/test';
import { NavigationMenu } from '../components/NavigationMenu';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { LoginPage } from '../pages/LoginPage';
import { PersonalDetailsPage } from '../pages/PersonalDetailsPage';

interface PageObjects {
  loginPage: LoginPage;
  navigationMenu: NavigationMenu;
  addEmployeePage: AddEmployeePage;
  employeeListPage: EmployeeListPage;
  personalDetailsPage: PersonalDetailsPage;
}

export const test = base.extend<PageObjects>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  navigationMenu: async ({ page }, use) => use(new NavigationMenu(page)),
  addEmployeePage: async ({ page }, use) => use(new AddEmployeePage(page)),
  employeeListPage: async ({ page }, use) => use(new EmployeeListPage(page)),
  personalDetailsPage: async ({ page }, use) => use(new PersonalDetailsPage(page)),
});

export { expect } from '@playwright/test';
