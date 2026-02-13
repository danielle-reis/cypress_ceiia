// Configurações de suporte para e2e
import './commands';

// Configurar comportamento global
beforeEach(() => {
  // Ignorar erros não capturados da aplicação
  cy.on('uncaught:exception', (err, runnable) => {
    // Retorna false para prevenir que Cypress falhe o teste
    return false;
  });
});

// Desabilitar relatórios de validação de CORS se necessário
const app = window.top;

try {
  if (app.document.head.querySelector('script[src*="sentry"]') === null) {
    cy.on('uncaught:exception', () => false);
  }
} catch (e) {
  // ignore
}
