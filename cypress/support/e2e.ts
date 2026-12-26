import './commands';

Cypress.ElementSelector.defaults({
  selectorPriority: ['data-cy', 'attribute:aria-label', 'id', 'name', 'attributes', 'class'],
});
