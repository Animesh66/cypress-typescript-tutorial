describe('Locators', () => {
  beforeEach(() => {
    cy.visit('/shop');
  });

  it('finds elements like a user does', () => {
    cy.getByRole('heading', { name: 'Shop All Products' }).should('be.visible');
    cy.getByRole('button', { name: 'Food' }).click();
    cy.getByText('5 items').should('be.visible');
  });

  it('adds one product out of forty', () => {
    cy.contains('.card', 'Yoga Mat')
      .getByRole('button', { name: '+ Add to Cart' })
      .click();
    cy.getByText('Yoga Mat added to cart!').should('be.visible');
  });
});
