// Testes específicos de navegação entre páginas
describe('CEIIA - Navigation Between Pages', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('Market Pages Navigation', () => {
    it('Deve navegar para página de Mobility', () => {
      cy.contains('a', 'Mobility').first().click({ force: true });
      cy.url().should('include', '/mobility');
      cy.wait(1000);
    });

    it('Deve navegar para página de Aeronautics', () => {
      cy.contains('a', 'Aeronautics').first().click({ force: true });
      cy.url().should('include', '/aeronautics');
      cy.wait(1000);
    });

    it('Deve navegar para página de Space', () => {
      cy.contains('a', 'Space').first().click({ force: true });
      cy.url().should('include', '/space');
      cy.wait(1000);
    });

    it('Deve navegar para página Others', () => {
      cy.contains('a', 'Others').first().click({ force: true });
      cy.url().should('include', '/others');
      cy.wait(1000);
    });
  });

  describe('Company Information Pages', () => {
    it('Deve navegar para página About Us', () => {
      cy.contains('a', 'About Us').click({ force: true });
      cy.url().should('include', '/about-us');
      cy.wait(1000);
    });

    it('Deve navegar para página Expertise', () => {
      cy.contains('a', 'Expertise').click({ force: true });
      cy.url().should('include', '/expertise');
      cy.wait(1000);
    });

    it('Deve navegar para página Partners', () => {
      cy.contains('a', 'Partners').should('exist');
      cy.contains('a', 'Partners').click({ force: true });
      cy.wait(1000);
    });

    it('Deve navegar para página COLAB S2UL', () => {
      cy.contains('a', 'COLAB').click({ force: true });
      cy.url().should('include', '/colab');
      cy.wait(1000);
    });
  });

  describe('Additional Pages', () => {
    it('Deve navegar para página de Contatos', () => {
      cy.contains('a', 'Contacts').click({ force: true });
      cy.url().should('include', '/contacts');
      cy.wait(1000);
    });

    it('Deve navegar para página de Projetos R&D', () => {
      cy.contains('a', 'R&D').click({ force: true });
      cy.url().should('include', 'projects');
      cy.wait(1000);
    });

    it('Deve navegar para página de Fornecedores', () => {
      cy.contains('a', 'Suppliers').click({ force: true });
      cy.url().should('include', '/suppliers');
      cy.wait(1000);
    });
  });

  describe('External Links', () => {
    it('Deve ter link para página de Carreiras', () => {
      cy.contains('a', 'See our open positions')
        .should('have.attr', 'href')
        .and('include', 'smartrecruiters.com');
    });

    it('Deve exibir link de Carreiras no menu', () => {
      cy.contains('a', 'Careers')
        .should('exist');
    });
  });
});
