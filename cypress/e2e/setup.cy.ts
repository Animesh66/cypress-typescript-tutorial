describe('Project setup', () => {
  it('opens the demo shop', () => {
    cy.visit('/');
    cy.contains('Shop Now').should('be.visible');
  });
});
