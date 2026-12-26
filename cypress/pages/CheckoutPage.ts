export interface Card {
  number: string;
  name: string;
  expiry: string;
  cvv: string;
}

export const validCard: Card = {
  number: '4242424242424242',
  name: 'Jane Tester',
  expiry: '12/39',
  cvv: '123',
};

export class CheckoutPage {
  get payButton() { return cy.contains('button', 'Pay $'); }

  open() {
    cy.getByRole('button', { name: 'Proceed to Checkout' }).click();
  }

  pay(card: Card = validCard) {
    cy.getByPlaceholder('1234 5678 9012 3456').type(card.number);
    cy.getByPlaceholder('John Doe').type(card.name);
    cy.getByPlaceholder('MM/YY').type(card.expiry);
    cy.getByPlaceholder('123').type(card.cvv);
    this.payButton.click();
  }
}
