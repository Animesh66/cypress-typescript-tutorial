import { buildUser } from '../../support/utils/user';

describe('Registration', () => {
  beforeEach(() => {
    cy.visit('/register');
  });

  it('creates a new account', () => {
    const user = buildUser();

    cy.getByPlaceholder('John Doe').type(user.name);
    cy.getByPlaceholder('you@example.com').type(user.email);
    cy.get('input[type="radio"]').check(user.gender);
    cy.get('input[type="date"]').type(user.dateOfBirth);
    cy.getByPlaceholder('Create a strong password').type(user.password, { log: false });
    cy.getByPlaceholder('Re-enter your password').type(user.password, { log: false });
    cy.getByRole('button', { name: 'Create Account' }).click();

    cy.contains('Account created!').should('be.visible');
    cy.location('pathname').should('eq', '/login');
  });

  it('refuses two different passwords', () => {
    const user = buildUser();

    cy.getByPlaceholder('John Doe').type(user.name);
    cy.getByPlaceholder('you@example.com').type(user.email);
    cy.get('input[type="date"]').type(user.dateOfBirth);
    cy.getByPlaceholder('Create a strong password').type(user.password);
    cy.getByPlaceholder('Re-enter your password').type('something-else{enter}');

    cy.getByText('Passwords do not match').should('be.visible');
  });

  it('needs an email address', () => {
    cy.getByPlaceholder('John Doe').type('Jane Tester');
    cy.getByRole('button', { name: 'Create Account' }).click();

    cy.getByPlaceholder('you@example.com').then(($email) => {
      const field = $email[0] as HTMLInputElement;
      expect(field.checkValidity()).to.eq(false);
    });
  });

  it('moves to the next field with the Tab key', () => {
    cy.getByPlaceholder('John Doe').type('Jane Tester');
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.getByPlaceholder('you@example.com').should('have.focus');
  });
});
