describe('Special elements', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5174/home');
  });

  it('checks the text of an alert', () => {
    cy.on('window:alert', (text) => {
      expect(text).to.eq('This is a simple Alert!');
    });
    cy.get('#alert-btn').click();
    cy.contains('Alert Closed').should('be.visible');
  });

  it('presses Cancel in a confirm dialog', () => {
    cy.on('window:confirm', () => false);
    cy.get('#confirm-btn').click();
    cy.contains('Cancelled!').should('be.visible');
  });

  it('answers a prompt', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Animesh');
    });
    cy.get('#prompt-btn').click();
    cy.contains('Hello Animesh!').should('be.visible');
  });

  it('works inside an iframe', () => {
    cy.get('#test-iframe')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap)
      .as('frame');

    cy.get('@frame').find('#iframe-btn').click();
    cy.get('@frame').find('#iframe-msg').should('have.text', 'Clicked inside iFrame!');
  });

  it('opens a new tab in the same tab', () => {
    cy.get('#new-tab-btn')
      .should('have.attr', 'target', '_blank')
      .invoke('removeAttr', 'target')
      .click();
    cy.location('pathname').should('eq', '/sample.html');
  });

  it('hovers, and clicks in three ways', () => {
    cy.get('#hover-area').trigger('mouseover');
    cy.get('#hover-area').should('have.text', 'You are hovering!');

    cy.get('#dbl-click-btn').dblclick();
    cy.get('#dbl-click-msg').should('have.text', 'Double Click Performed!');
    cy.get('#right-click-btn').rightclick();
    cy.get('#right-click-msg').should('have.text', 'Right Click Performed!');
  });

  it('drags and drops', () => {
    const dataTransfer = new DataTransfer();
    cy.get('#draggable').trigger('dragstart', { dataTransfer });
    cy.get('#drop-zone').trigger('drop', { dataTransfer });
    cy.get('#drop-msg').should('have.text', 'Dropped Successfully!');
  });

  it('uploads a file', () => {
    cy.get('#file-upload').selectFile('cypress/fixtures/products.json');
    cy.get('#upload-msg').should('have.text', 'Upload Successful: products.json');
  });

  it('types inside a shadow DOM', () => {
    cy.get('#shadow-host').shadow().find('#shadow-input').type('Hello');
    cy.get('#shadow-host').shadow().find('#shadow-input').should('have.value', 'Hello');
  });
});
