export class ShopPage {
  card(product: string) { return cy.contains('.card', product); }

  open() {
    cy.get('header').getByRole('link', { name: 'Shop Now' }).click();
  }

  addToCart(product: string) {
    this.card(product).getByRole('button', { name: '+ Add to Cart' }).click();
  }

  openCart() {
    cy.get('a[href="/cart"]').click();
  }
}
