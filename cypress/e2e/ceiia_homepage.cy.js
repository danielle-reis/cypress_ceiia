// Testes para validar a carregamento e elementos principais da página CEIIA
describe('CEIIA - Homepage Tests', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.wait(2000); // Aguardar carregamento completo
  });

  // Testes de Carregamento e Estrutura Básica
  describe('Homepage Load and Structure', () => {
    it('Deve carregar a página inicial com sucesso', () => {
      cy.url().should('include', 'ceiia.com');
      cy.title().should('not.be.empty');
    });

    it('Deve exibir o cabeçalho principal da página', () => {
      cy.contains('We make the future a reality').should('be.visible');
    });

    it('Deve exibir a seção de conteúdo principal', () => {
      cy.contains('What We Do at CEIIA', { matchCase: false }).should('exist');
    });

    it('Deve exibir informações sobre "Own Product Development"', () => {
      cy.contains('Own Product Development').should('be.visible');
    });

    it('Deve exibir informações sobre "Product Development for Partners"', () => {
      cy.contains('Product Development for Partners').should('be.visible');
    });
  });

  // Testes de Navegação pelos Mercados
  describe('Markets Navigation', () => {
    it('Deve exibir seção de mercados principais', () => {
      cy.contains('Main Markets', { matchCase: false }).should('exist');
    });

    it('Deve ter link para seção Mobility', () => {
      cy.contains('Mobility').should('exist');
    });

    it('Deve ter link para seção Aeronautics', () => {
      cy.contains('Aeronautics').should('exist');
    });

    it('Deve ter link para seção Space', () => {
      cy.contains('Space').should('exist');
    });

    it('Deve ter link para seção Others', () => {
      cy.contains('Others').should('exist');
    });

    it('Deve navegar para Mobility quando clicado', () => {
      cy.contains('a', 'Mobility').first().click({ force: true });
      cy.url().should('include', '/mobility');
    });
  });

  // Testes de Links do Rodapé e Navegação Geral
  describe('Navigation Links and Footer', () => {
    it('Deve ter link para página de Carreiras', () => {
      cy.contains('Careers').should('exist');
    });

    it('Deve ter link para página de Contatos', () => {
      cy.contains('Contacts').should('exist');
    });

    it('Deve ter link para página "About Us"', () => {
      cy.contains('About Us').should('exist');
    });

    it('Deve ter link para Partners', () => {
      cy.contains('Partners').should('exist');
    });

    it('Deve ter link para Quality & Certification', () => {
      cy.contains('Quality & Certification').should('exist');
    });
  });

  // Testes de Conteúdo News/Notícias
  describe('News and Featured Content', () => {
    it('Deve exibir conteúdo de notícias', () => {
      cy.contains("What's New", { matchCase: false }).should('exist');
    });

    it('Deve exibir notícia sobre Engineering Creativity +25', () => {
      cy.contains('Engineering Creativity', { matchCase: false }).should('be.visible');
    });
  });

  // Testes de Seção de Carreiras
  describe('Careers Section', () => {
    it('Deve exibir seção de Carreiras', () => {
      cy.contains('Careers', { matchCase: false }).should('exist');
    });

    it('Deve exibir mensagem sobre missão de recrutamento', () => {
      cy.contains('Join us in our mission', { matchCase: false }).should('be.visible');
    });

    it('Deve ter botão ou link para posições abertas', () => {
      cy.contains('See our open positions', { matchCase: false }).should('be.visible');
    });
  });

  // Testes de Responsividade de Imagens
  describe('Images and Media', () => {
    it('Deve carregar imagem de Mobility', () => {
      cy.get('img[alt="Mobility"]').should('be.visible');
    });

    it('Deve carregar imagem de Aeronautics', () => {
      cy.get('img[alt="Aeronautics"]').should('be.visible');
    });

    it('Deve carregar imagem de Space', () => {
      cy.get('img[alt="Space"]').should('be.visible');
    });
  });

  // Testes de Acessibilidade e Performance
  describe('Performance and Accessibility', () => {
    it('Deve ter URL correta', () => {
      cy.url().should('include', 'ceiia.com');
    });

    it('Deve ter meta description', () => {
      cy.get('head > meta[name="description"]').should('exist');
    });

    it('Deve ter lang atributo no HTML', () => {
      cy.get('html').should('have.attr', 'lang');
    });
  });
});
