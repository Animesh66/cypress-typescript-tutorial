describe('Assertions', () => {
  beforeEach(() => {
    cy.visit('/shop');
  });

  it('shows five products in the category Food', () => {
    cy.getByRole('button', { name: 'Food' }).click();
    cy.get('.card').should('have.length', 5);
    cy.get('.card').first()
      .should('be.visible')
      .and('contain.text', 'Gourmet Coffee Beans');
  });

  it('shows a price below 500 dollars', () => {
    cy.contains('.card', '4K Monitor')
      .contains(/^\$\d+$/)
      .should(($price) => {
        const price = Number($price.text().replace('$', ''));
        expect(price).to.be.greaterThan(0);
        expect(price).to.be.lessThan(500);
      });
  });
});
