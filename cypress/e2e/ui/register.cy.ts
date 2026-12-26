import { buildUser } from '../../support/utils/user';

describe('Registration', () => {
  beforeEach(() => {
    cy.visit('/register');
  });

  it('creates a new account', () => {
    const user = buildUser();

    cy.get('[placeholder="John Doe"]').type(user.name);
    cy.get('[placeholder="you@example.com"]').type(user.email);
    cy.get('input[type="radio"]').check(user.gender);
    cy.get('input[type="date"]').type(user.dateOfBirth);
    cy.get('[placeholder="Create a strong password"]').type(user.password, { log: false });
    cy.get('[placeholder="Re-enter your password"]').type(user.password, { log: false });
    cy.getByRole('button', { name: 'Create Account' }).click();

    cy.contains('Account created!').should('be.visible');
    cy.location('pathname').should('eq', '/login');
  });

  it('refuses two different passwords', () => {
    const user = buildUser();

    cy.get('[placeholder="John Doe"]').type(user.name);
    cy.get('[placeholder="you@example.com"]').type(user.email);
    cy.get('input[type="date"]').type(user.dateOfBirth);
    cy.get('[placeholder="Create a strong password"]').type(user.password);
    cy.get('[placeholder="Re-enter your password"]').type('something-else{enter}');

    cy.getByText('Passwords do not match').should('be.visible');
  });

  it('needs an email address', () => {
    cy.get('[placeholder="John Doe"]').type('Jane Tester');
    cy.getByRole('button', { name: 'Create Account' }).click();

    cy.get('[placeholder="you@example.com"]').then(($email) => {
      const field = $email[0] as HTMLInputElement;
      expect(field.checkValidity()).to.eq(false);
    });
  });

  it('moves to the next field with the Tab key', () => {
    cy.get('[placeholder="John Doe"]').type('Jane Tester');
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.get('[placeholder="you@example.com"]').should('have.focus');
  });
});
