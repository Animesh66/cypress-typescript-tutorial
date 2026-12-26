import type { User } from './utils/user';

declare global {
  namespace Cypress {
    interface Chainable {
      /** Finds a field by its placeholder text. */
      getByPlaceholder(text: string): Chainable<JQuery<HTMLElement>>;
      /** Creates a customer with the API. */
      registerByApi(user: User): Chainable<void>;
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
