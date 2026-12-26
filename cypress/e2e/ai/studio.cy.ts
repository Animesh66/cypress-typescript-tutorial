describe('Made with Studio', () => {
  it('filters the category Food', () => {
    cy.visit('/shop');
    cy.getByRole('button', { name: 'Food' }).click();
    cy.getByText('5 items').should('be.visible');
  });
});
