describe('Login page', () => {
  it('refuses a wrong password', () => {
    cy.visit('/login');
    cy.get('input[type="email"]').type('jane@example.com');
    cy.get('input[type="password"]').type('wrong-password');
    cy.get('button[type="submit"]').click();
    cy.contains('Invalid credentials').should('be.visible');
    cy.url().should('include', '/login');
  });
});
