# HRMS Employee Lifecycle – Playwright + TypeScript

Automated CRUD lifecycle test for the [OrangeHRM demo](https://opensource-demo.orangehrmlive.com/) built with the **Page Object Model**.

## Scenario covered

| Step | Action | Where |
|------|--------|-------|
| 1 | Login as Admin | `LoginPage` |
| 2 | Create employee (ID auto-generated) | `AddEmployeePage` |
| 3 | Search employee by generated ID | `EmployeeListPage` |
| 4 | Update first, middle and last name | `PersonalDetailsPage` |
| 5 | Verify update (after page reload, and in the list) | `PersonalDetailsPage`, `EmployeeListPage` |
| 6 | Delete employee | `EmployeeListPage` |
| 7 | Search after deletion, expect no records | `EmployeeListPage` |

Validation criteria:
1. **Employee ID generated dynamically.** The ID pre-filled by the app is read at runtime. The test asserts it is numeric, persisted on the saved record, and found in search. No ID is hardcoded.
2. **Search after deletion returns no records.** The test asserts the "No Records Found" message is visible and the result table has zero rows.

## Tech stack

- Playwright Test (TypeScript) with built-in auto-waiting and web-first assertions (no `sleep`)
- `@faker-js/faker` for random employee data
- `winston` for structured logs (console and `logs/test-run.log`)
- Playwright HTML report (screenshot, video and trace kept on failure)

## Project structure

```
src/
  config/env.ts            URL and credentials (env vars with defaults)
  components/              Reusable UI parts (NavigationMenu)
  pages/                   Page objects: BasePage, LoginPage, AddEmployeePage, EmployeeListPage, PersonalDetailsPage
  data/                    Employee model and EmployeeFactory (random data)
  fixtures/test-fixtures.ts  Injects page objects into tests
  utils/logger.ts          Winston logger
tests/employee-lifecycle.spec.ts   The test (assertions live here, locators do not)
playwright.config.ts       Timeouts, reporters, artifacts
```

Design rules: page objects hold locators and actions, and the spec holds the test flow and assertions. Waiting is done only through Playwright auto-wait and `expect(...)` retries.

## Prerequisites

- Node.js 18+ (tested with Node 20)
- Internet access to the demo site

## Setup and run

```bash
npm install
npx playwright install chromium
npm test                # headless
npm run test:headed     # watch the browser
npm run report          # open the HTML report
```

Optional: copy `.env.example` to `.env` to override `BASE_URL`, `ADMIN_USERNAME` or `ADMIN_PASSWORD`. The defaults are the public demo credentials.

## Assumptions

- The demo site is shared and reset periodically, so employee names are random and records are located by the **generated Employee ID**, not by name.
- "Update employee details" means changing the first, middle and last name on the Personal Details page.
- The test is a single flow with one `test.step` per scenario step. Steps depend on each other, so the report shows exactly where a failure occurred.
- If the test fails after creating the employee, an `afterEach` hook deletes the record so no data is left behind.
- Tests run on one worker with one retry, because the public demo site can be slow.
