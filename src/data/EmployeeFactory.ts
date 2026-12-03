import { faker } from '@faker-js/faker';
import { Employee } from './Employee';

export class EmployeeFactory {
  static create(): Employee {
    return {
      firstName: faker.person.firstName(),
      middleName: faker.person.middleName(),
      lastName: faker.person.lastName(),
    };
  }

  // Regenerates until every field differs, so a missed update cannot go unnoticed.
  static createUpdateFor(original: Employee): Employee {
    let updated = EmployeeFactory.create();
    while (
      updated.firstName === original.firstName ||
      updated.middleName === original.middleName ||
      updated.lastName === original.lastName
    ) {
      updated = EmployeeFactory.create();
    }
    return updated;
  }
}
