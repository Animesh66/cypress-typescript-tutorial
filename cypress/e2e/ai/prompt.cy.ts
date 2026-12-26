// These tests need Cypress Cloud. Start them with: npm run cy:ai
const describeAi = Cypress.expose('cloudAi') ? describe : describe.skip;

describeAi('Written in plain English', () => {
  it('puts coffee into the cart', () => {
    cy.prompt([
      'visit /shop',
      'click the "Food" button',
      'verify the text "5 items" is visible',
      'click the "+ Add to Cart" button in the "Gourmet Coffee Beans" card',
      'verify the text "Gourmet Coffee Beans added to cart!" is visible',
    ]);
  });
});
