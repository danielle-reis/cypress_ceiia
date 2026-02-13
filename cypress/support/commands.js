// Comando customizado para logar na consola
Cypress.Commands.add('logMessage', (message) => {
  cy.task('log', message);
});

// Comando para verificar se um elemento é visível com scroll
Cypress.Commands.add('scrollToElement', (selector) => {
  cy.get(selector).scrollIntoView().should('be.visible');
});

// Comando para fazer login (se necessário no futuro)
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login');
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').click();
});
