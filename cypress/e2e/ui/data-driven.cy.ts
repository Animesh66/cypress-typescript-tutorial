import refusedLogins from '../../fixtures/refused-logins.json';

interface RefusedLogin {
  reason: string;
  email: string;
  password: string;
}

const logins: RefusedLogin[] = refusedLogins;

describe('Refused logins', () => {
  logins.forEach(({ reason, email, password }) => {
    it(`refuses ${reason}`, () => {
      cy.visit('/login');
      cy.get('[placeholder="you@example.com"]').type(email);
      cy.get('[placeholder="Enter your password"]').type(password);
      cy.getByRole('button', { name: 'Sign In' }).click();
      cy.getByText('Invalid credentials').should('be.visible');
    });
  });
});
