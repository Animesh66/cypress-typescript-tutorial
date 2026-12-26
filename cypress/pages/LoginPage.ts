export class LoginPage {
  get email() { return cy.getByPlaceholder('you@example.com'); }
  get password() { return cy.getByPlaceholder('Enter your password'); }
  get signIn() { return cy.getByRole('button', { name: 'Sign In' }); }

  open() {
    cy.visit('/login');
  }

  login(email: string, password: string) {
    this.email.type(email);
    this.password.type(password, { log: false });
    this.signIn.click();
  }
}
