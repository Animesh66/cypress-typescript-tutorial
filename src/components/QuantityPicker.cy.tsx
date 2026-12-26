import { QuantityPicker } from './QuantityPicker';

describe('QuantityPicker', () => {
  it('starts with one', () => {
    cy.mount(<QuantityPicker />);
    cy.get('[data-cy="quantity"]').should('have.text', '1');
    cy.getByRole('button', { name: 'Less' }).should('be.disabled');
  });

  it('tells the page about a new quantity', () => {
    cy.mount(<QuantityPicker initial={2} onChange={cy.stub().as('onChange')} />);
    cy.getByRole('button', { name: 'More' }).click();

    cy.get('[data-cy="quantity"]').should('have.text', '3');
    cy.get('@onChange').should('have.been.calledOnceWith', 3);
  });

  it('stops at the maximum', () => {
    cy.mount(<QuantityPicker initial={3} max={3} />);
    cy.getByRole('button', { name: 'More' }).should('be.disabled');
  });
});
