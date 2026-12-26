describe('Command queue and aliases', () => {
  beforeEach(() => {
    cy.visit('/shop');
    cy.contains('.card', 'Yoga Mat').as('yogaMat');
  });

  it('compares the name on two pages', () => {
    cy.get('@yogaMat').find('h3').invoke('text').then((name) => {
      cy.get('@yogaMat').find('img').click();
      cy.location('pathname').should('include', '/product/');
      cy.getByRole('heading', { name }).should('be.visible');
    });
  });

  it('works inside one card', () => {
    cy.get('@yogaMat').within(() => {
      cy.get('h3').should('have.text', 'Yoga Mat');
      cy.get('button').should('contain.text', 'Add to Cart').click();
    });
  });
});
