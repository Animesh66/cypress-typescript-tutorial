describe('Products from the network', () => {
  it('spies on the real request', () => {
    cy.intercept('GET', '**/api/products').as('products');
    cy.visit('/shop');

    cy.wait('@products').its('response.statusCode').should('eq', 200);
    cy.getByText('40 items').should('be.visible');
  });

  it('shows our own two products', () => {
    cy.intercept('GET', '**/api/products', { fixture: 'products.json' });
    cy.visit('/shop');

    cy.getByText('2 items').should('be.visible');
    cy.contains('.card', 'Test Lamp').should('contain.text', '$10');
  });

  it('shows an empty shop', () => {
    cy.intercept('GET', '**/api/products', { body: [] });
    cy.visit('/shop');
    cy.getByText('0 items').should('be.visible');
  });

  it('shows a spinner while the server is slow', () => {
    cy.intercept('GET', '**/api/products', { fixture: 'products.json', delay: 1500 });
    cy.visit('/shop');

    cy.get('.loading-spinner').should('be.visible');
    cy.getByText('2 items').should('be.visible');
    cy.get('.loading-spinner').should('not.exist');
  });

  it('shows the message of the server', () => {
    cy.intercept('POST', '**/api/auth/login', {
      statusCode: 500,
      body: { message: 'Server is down' },
    }).as('login');

    cy.visit('/login');
    cy.getByPlaceholder('you@example.com').type('jane@example.com');
    cy.getByPlaceholder('Enter your password').type('Secret@123{enter}');

    cy.wait('@login').its('request.body.email').should('eq', 'jane@example.com');
    cy.getByText('Server is down').should('be.visible');
  });

  it('keeps only the first three real products', () => {
    cy.intercept('GET', '**/api/products', (req) => {
      req.continue((res) => {
        res.send(res.body.slice(0, 3));
      });
    });
    cy.visit('/shop');
    cy.getByText('3 items').should('be.visible');
  });
});
