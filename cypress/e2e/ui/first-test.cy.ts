import { buildUser } from '../../support/utils/user';

describe('Login page', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('refuses a wrong password', () => {
    cy.getByPlaceholder('you@example.com').type('jane@example.com');
    cy.getByPlaceholder('Enter your password').type('wrong-password{enter}');

    cy.contains('Invalid credentials').should('be.visible');
    cy.url().should('include', '/login');
  });

  it('accepts a new customer', () => {
    const user = buildUser();
    cy.registerByApi(user);

    cy.getByPlaceholder('you@example.com').type(user.email);
    cy.getByPlaceholder('Enter your password').type(`${user.password}{enter}`);

    cy.getByRole('button', { name: 'Logout' }).should('be.visible');
  });
});
