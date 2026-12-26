describe('Shop on a phone', { viewportWidth: 390, viewportHeight: 844 }, () => {
  it('shows the products', () => {
    cy.visit('/shop');
    cy.getByRole('heading', { name: 'Shop All Products' }).should('be.visible');
    cy.task('log', 'The shop works on a phone');
  });

  it('reads a secret and a public value', () => {
    cy.env(['USER_PASSWORD']).then(({ USER_PASSWORD }) => {
      expect(Boolean(USER_PASSWORD), 'password is set').to.eq(true);
    });
    expect(Cypress.expose('apiUrl')).to.include('/api');
  });
});
