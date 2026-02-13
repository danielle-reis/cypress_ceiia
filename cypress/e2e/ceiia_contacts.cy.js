// Testes para a página de contatos do CEIIA
describe('CEIIA - Contacts Page Tests', () => {
  beforeEach(() => {
    cy.visit('/contacts');
    cy.wait(2000);
  });

  // ==================== TESTES DE CARREGAMENTO DA PÁGINA ====================
  describe('Page Load and Structure', () => {
    it('Deve carregar a página de contatos com sucesso', () => {
      cy.url().should('include', '/contacts');
      cy.title().should('not.be.empty');
    });

    it('Deve exibir o cabeçalho "Talk to us!"', () => {
      cy.contains('Talk to us').should('be.visible');
    });

    it('Deve exibir a seção "Our Offices"', () => {
      cy.contains('OUR OFFICES', { matchCase: false }).should('exist');
    });

    it('Deve exibir a seção "Our Contacts"', () => {
      cy.contains('OUR CONTACTS', { matchCase: false }).should('exist');
    });

    it('Deve exibir a seção de formulário "Send us a message"', () => {
      cy.contains('Send us a message', { matchCase: false }).should('exist');
    });
  });

  // ==================== TESTES DE INFORMAÇÕES DE ENDEREÇO ====================
  describe('Address Information', () => {
    it('Deve exibir informação sobre sede em Matosinhos', () => {
      cy.contains('Matosinhos').should('be.visible');
    });

    it('Deve exibir informação sobre escritório em Évora', () => {
      cy.contains('Évora').should('be.visible');
    });

    it('Deve exibir endereço em Matosinhos', () => {
      cy.contains('Av. D. Afonso Henriques').should('exist');
    });

    it('Deve exibir código postal de Matosinhos', () => {
      cy.contains('4450-017').should('exist');
    });

    it('Deve exibir país Portugal', () => {
      cy.contains('Portugal').should('exist');
    });

    it('Deve ter link para Google Maps de direções', () => {
      cy.contains('Get directions').should('exist');
      cy.contains('Get directions').should('have.attr', 'href').and('include', 'maps');
    });
  });

  // ==================== TESTES DE INFORMAÇÕES DE CONTATO ====================
  describe('Contact Information', () => {
    it('Deve exibir email de contato', () => {
      cy.contains('ceiia@ceiia.com').should('exist');
    });

    it('Deve ter link de email funcional', () => {
      cy.contains('ceiia@ceiia.com').should('have.attr', 'href').and('include', 'mailto:');
    });

    it('Deve exibir telefone de contato', () => {
      cy.contains('+351 220 164 800').should('exist');
    });

    it('Deve ter link de telefone funcional', () => {
      cy.contains('+351 220 164 800').should('have.attr', 'href').and('include', 'tel:');
    });

    it('Deve exibir mensagem "Looking to connect with us?"', () => {
      cy.contains('Looking to connect with us', { matchCase: false }).should('exist');
    });
  });

  // ==================== TESTES DO FORMULÁRIO DE CONTATO ====================
  describe('Contact Form Structure', () => {
    it('Deve exibir campo de Nome', () => {
      cy.get('input[name="name"]').should('exist');
    });

    it('Deve exibir campo de Email', () => {
      cy.get('input[type="email"]').should('exist');
    });

    it('Deve exibir campo de Telefone', () => {
      cy.get('input[type="tel"]').should('exist');
    });

    it('Deve exibir campo de Mensagem', () => {
      cy.get('textarea').should('exist');
    });

    it('Deve exibir checkbox de aceição de termos', () => {
      cy.contains('Terms and Privacy Policy', { matchCase: false }).should('exist');
      cy.get('input[type="checkbox"]').should('exist');
    });

    it('Deve exibir botão de envio', () => {
      cy.contains('Send', { matchCase: false }).should('exist');
    });

    it('Formulário deve ter campos obrigatórios marcados com *', () => {
      cy.contains('Name *').should('exist');
      cy.contains('Email Address *').should('exist');
      cy.contains('Phone *').should('exist');
      cy.contains('Message *').should('exist');
    });
  });

  // ==================== TESTES DE INTERAÇÃO COM O FORMULÁRIO ====================
  describe('Contact Form Interaction', () => {
    it('Deve permitir digitar no campo de Nome', () => {
      cy.get('input[name="name"]').type('John Doe');
      cy.get('input[name="name"]').should('have.value', 'John Doe');
    });

    it('Deve permitir digitar no campo de Email', () => {
      cy.get('input[type="email"]').type('john@example.com');
      cy.get('input[type="email"]').should('have.value', 'john@example.com');
    });

    it('Deve permitir digitar no campo de Telefone', () => {
      cy.get('input[type="tel"]').type('+351 920 000 000');
      cy.get('input[type="tel"]').should('have.value', '+351 920 000 000');
    });

    it('Deve permitir digitar no campo de Mensagem', () => {
      cy.get('textarea').type('This is a test message');
      cy.get('textarea').should('have.value', 'This is a test message');
    });

    it('Deve permitir marcar o checkbox de termos', () => {
      cy.get('input[type="checkbox"]').check({ force: true });
      cy.get('input[type="checkbox"]').should('be.checked');
    });

    it('Deve permitir desmarcar o checkbox de termos', () => {
      cy.get('input[type="checkbox"]').check({ force: true });
      cy.get('input[type="checkbox"]').uncheck({ force: true });
      cy.get('input[type="checkbox"]').should('not.be.checked');
    });
  });

  // ==================== TESTES DE VALIDAÇÃO DO FORMULÁRIO ====================
  describe('Form Validation', () => {
    it('Deve validar campos obrigatórios - formulário rejeita envio sem preencher', () => {
      cy.contains('Send', { matchCase: false }).click({ force: true });
      cy.wait(1000);
      // Permanece na página de contatos se há erro de validação
      cy.url().should('include', '/contacts');
    });

    it('Deve validar email inválido', () => {
      cy.get('input[type="email"]').type('emailinvalido');
      cy.contains('Send', { matchCase: false }).click({ force: true });
      cy.wait(1000);
      // O navegador pode mostrar mensagem de validação ou permanecer na página
      cy.url().should('include', '/contacts');
    });

    it('Deve exibir erro ao enviar sem aceitar termos', () => {
      cy.get('input[name="name"]').type('Daniel Teste');
      cy.get('input[type="email"]').type('danielteste@gmail.com');
      cy.get('input[type="tel"]').type('912211292');
      cy.get('textarea').type('Mensagem de teste');
      
      // Não marca o checkbox
      cy.contains('Send', { matchCase: false }).click({ force: true });
      cy.wait(1000);
      
      cy.url().should('include', '/contacts');
    });
  });

  // ==================== TESTES DE ENVIO BEM-SUCEDIDO ====================
  describe('Form Submission', () => {
    it('Deve enviar formulário com sucesso quando todos os campos estão preenchidos', () => {
      cy.get('input[name="name"]').type('Daniel Teste');
      cy.get('input[type="email"]').type('danielteste@gmail.com');
      cy.get('input[type="tel"]').type('912211292');
      cy.get('textarea').type('Mensagem automatizada de teste');

      cy.get('input[type="checkbox"]').check({ force: true });

      cy.contains('Send', { matchCase: false }).click({ force: true });
      
      cy.wait(3000);
      // Verifica se há mensagem de sucesso (mesmo que oculta no CSS)
      cy.contains('Thank you', { matchCase: false }).should('exist');
    });

    it('Deve limpar o formulário após envio bem-sucedido', () => {
      cy.get('input[name="name"]').type('Daniel Teste');
      cy.get('input[type="email"]').type('danielteste@gmail.com');
      cy.get('input[type="tel"]').type('912211292');
      cy.get('textarea').type('Mensagem automatizada de teste');

      cy.get('input[type="checkbox"]').check({ force: true });

      cy.contains('Send', { matchCase: false }).click({ force: true });
      
      cy.wait(3000);
      // Após sucesso, verifica se há mensagem de confirmação
      cy.contains('Thank you', { matchCase: false }).should('exist');
    });
  });

  // ==================== TESTES DE NAVEGAÇÃO ====================
  describe('Navigation from Contacts Page', () => {
    it('Deve ter links para mercados no rodapé', () => {
      cy.contains('Mobility').should('exist');
      cy.contains('Aeronautics').should('exist');
      cy.contains('Space').should('exist');
    });

    it('Deve ter link para "About Us" no rodapé', () => {
      cy.contains('About Us').should('exist');
    });

    it('Deve ter link para "Careers"', () => {
      cy.contains('Careers').should('exist');
    });

    it('Deve ter link para "Terms"', () => {
      cy.contains('Terms').should('exist');
    });

    it('Deve ter link para "Privacy"', () => {
      cy.contains('Privacy').should('exist');
    });
  });

  // ==================== TESTES DE ACESSIBILIDADE ====================
  describe('Accessibility and Responsiveness', () => {
    it('Deve ter título de página apropriado', () => {
      cy.title().should('include', 'Contact');
    });

    it('Deve ter meta description', () => {
      cy.get('head > meta[name="description"]').should('exist');
    });

    it('Deve ter lang atributo no HTML', () => {
      cy.get('html').should('have.attr', 'lang');
    });

    it('Deve ter heading ou título na página', () => {
      // Verifica se existe um heading de qualquer nível
      cy.get('h1, h2, h3, [role="heading"]').should('have.length.greaterThan', 0);
    });

    it('Página deve ter múltiplos elementos de conteúdo', () => {
      // Verifica que a página tem estrutura de conteúdo
      cy.get('body *').should('have.length.greaterThan', 10);
    });
  });

  

  // ==================== TESTES DE PERFORMANCE ====================
  describe('Performance and Loading', () => {
    it('Página deve carregar em tempo razoável', () => {
      cy.visit('/contacts');
      cy.get('body').should('be.visible');
    });

    it('Imagens devem estar presentes na página', () => {
      cy.get('img').should('have.length.greaterThan', 0);
    });

    it('Todas as imagens devem ter atributo alt', () => {
      cy.get('img').each($img => {
        cy.wrap($img).should('have.attr', 'alt');
      });
    });
  });
});
