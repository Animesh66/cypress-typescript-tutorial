import { buildUser } from '../../support/utils/user';

describe('My account', () => {
  const user = buildUser();

  before(() => {
    cy.registerByApi(user);
  });

  beforeEach(() => {
    cy.login(user.email, user.password);
    cy.visit('/');
  });

  it('starts logged in', () => {
    cy.getByRole('button', { name: 'Logout' }).should('be.visible');
  });

  it('is still logged in, without a second login', () => {
    cy.get('a[href="/cart"]').should('be.visible');
  });
});
