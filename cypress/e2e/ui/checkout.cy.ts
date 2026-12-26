import { CheckoutPage } from '../../pages/CheckoutPage';
import { LoginPage } from '../../pages/LoginPage';
import { ShopPage } from '../../pages/ShopPage';
import { buildUser } from '../../support/utils/user';

const loginPage = new LoginPage();
const shopPage = new ShopPage();
const checkoutPage = new CheckoutPage();

describe('Checkout', () => {
  it('buys two products', () => {
    const user = buildUser();
    cy.registerByApi(user);

    loginPage.open();
    loginPage.login(user.email, user.password);
    cy.getByRole('button', { name: 'Logout' }).should('be.visible');

    shopPage.open();
    shopPage.addToCart('Yoga Mat');
    shopPage.addToCart('Desk Organizer');
    shopPage.openCart();

    checkoutPage.open();
    checkoutPage.pay();

    cy.getByRole('heading', { name: 'Payment Successful!' }).should('be.visible');
    cy.contains('Yoga Mat (x1)').should('be.visible');
  });
});
