export interface User {
  name: string;
  email: string;
  password: string;
  gender: string;
  dateOfBirth: string;
}
export function buildUser(changes: Partial<User> = {}): User {
  return {
    name: 'Jane Tester',
    email: `jane.${Date.now()}.${Cypress._.random(1000, 9999)}@example.com`,
    password: 'Secret@123',
    gender: 'female',
    dateOfBirth: '1995-04-20',
    ...changes,
  };
}
