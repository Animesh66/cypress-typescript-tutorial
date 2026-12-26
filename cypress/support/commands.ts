import type { User } from './utils/user';

declare global {
  namespace Cypress {
    interface Chainable {
      /** Finds a field by its placeholder text. */
      getByPlaceholder(text: string): Chainable<JQuery<HTMLElement>>;
      /** Creates a customer with the API. */
      registerByApi(user: User): Chainable<void>;
      /** Logs in with the API, and remembers the session. */
      login(email: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.addQuery('getByPlaceholder', function (text: string) {
  const selector = `[placeholder="${text}"]`;
  const find = cy.now('get', selector) as (subject: unknown) => JQuery<HTMLElement>;
  return (subject) => find(subject);
});

Cypress.Commands.add('registerByApi', (user: User) => {
  cy.request('POST', `${Cypress.expose('apiUrl')}/auth/register`, user)
    .its('status')
    .should('eq', 201);
});

Cypress.Commands.add('login', (email: string, password: string) => {
  cy.session(
    email,
    () => {
      cy.request('POST', `${Cypress.expose('apiUrl')}/auth/login`, { email, password })
        .then(({ body }) => {
          window.localStorage.setItem('token', body.token);
          window.localStorage.setItem('user', JSON.stringify(body.user));
        });
    },
    {
      validate() {
        cy.window({ log: false }).then((win) => {
          cy.request({
            url: `${Cypress.expose('apiUrl')}/orders`,
            headers: { Authorization: `Bearer ${win.localStorage.getItem('token')}` },
          }).its('status').should('eq', 200);
        });
      },
      cacheAcrossSpecs: true,
    },
  );
});
