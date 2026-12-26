import { buildUser } from '../../support/utils/user';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

const api = Cypress.expose('apiUrl');

describe('Shop API', () => {
  it('returns forty products', () => {
    cy.request<Product[]>(`${api}/products`).then(({ status, headers, body }) => {
      expect(status).to.eq(200);
      expect(headers['content-type']).to.include('application/json');
      expect(body).to.have.length(40);
      expect(body[0]).to.include.keys('id', 'name', 'price', 'category');
    });
  });

  it('refuses the orders without a token', () => {
    cy.request({ url: `${api}/orders`, failOnStatusCode: false })
      .its('status')
      .should('eq', 401);
  });

  it('places an order', () => {
    const user = buildUser();
    cy.registerByApi(user);

    cy.request('POST', `${api}/auth/login`, { email: user.email, password: user.password })
      .its('body.token')
      .then((token) => {
        cy.request({
          method: 'POST',
          url: `${api}/orders`,
          headers: { Authorization: `Bearer ${token}` },
          body: {
            items: [{ productId: '1', quantity: 2 }],
            total: 70,
            paymentMethod: 'VISA',
          },
        }).then(({ status, body }) => {
          expect(status).to.eq(201);
          expect(body.order.status).to.eq('new');
        });
      });
  });
});
