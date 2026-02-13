# Projeto de Testes Cypress - CEIIA

Este é um projeto de testes automatizados para o site da CEIIA (Centro de Engenharia e Inovação) usando Cypress.

## Instalação

O projeto já possui o Cypress instalado. Para executar, use:

```bash
npm install  # Se necessário reinstalar dependências
```

## Executar Testes

### Modo Interativo (Cypress Test Runner)
```bash
npm run test:open
```
Este comando abre a interface gráfica do Cypress onde você pode:
- Visualizar os testes disponíveis
- Executar testes individuais
- Ver os testes rodando em tempo real
- Debugar problemas

### Modo Headless (Linha de Comando)
```bash
npm run test:headless
```
Ou simplesmente:
```bash
npm test
```

### Executar em um Navegador Específico
```bash
npm run test:chrome    # Usar Chrome
npm run test:firefox   # Usar Firefox
```

## Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── ceiia_homepage.cy.js      # Testes da página inicial
│   └── ceiia_navigation.cy.js    # Testes de navegação entre páginas
├── support/
│   ├── commands.js               # Comandos customizados do Cypress
│   └── e2e.js                   # Configurações globais e2e
└── fixtures/                     # Arquivos de dados de teste (se necessário)

cypress.config.js                 # Configuração do Cypress
package.json                      # Dependências e scripts
```

## Testes Disponíveis

### 1. Testes da Página Inicial (ceiia_homepage.cy.js)

- **Carregamento e Estrutura**
  - Validação do carregamento da página
  - Verificação do título e cabeçalho
  - Exibição de seções principais

- **Navegação por Mercados**
  - Validação de links para Mobility
  - Validação de links para Aeronautics
  - Validação de links para Space
  - Validação de links para Others

- **Links do Rodapé**
  - Validação de links para Carreiras
  - Validação de links para Contatos
  - Validação de links para Partners
  - Validação de outros links importantes

- **Conteúdo e Imagens**
  - Validação de notícias
  - Carregamento de imagens
  - Acessibilidade

### 2. Testes de Navegação (ceiia_navigation.cy.js)

- **Navegação entre Páginas de Mercados**
  - Navegar para Mobility
  - Navegar para Aeronautics
  - Navegar para Space
  - Navegar para Others

- **Páginas Informativas**
  - About Us
  - Expertise & Facilities
  - Partners
  - COLAB S2UL
  - Contatos
  - Projetos R&D
  - Fornecedores

- **Links Externos**
  - Validação de links para carreiras

## Configuração

A configuração do Cypress está em `cypress.config.js`:

- **Base URL**: https://www.ceiia.com/
- **Viewport**: 1280x720
- **Timeouts**:
  - Default Command: 10 segundos
  - Request: 10 segundos
  - Response: 10 segundos

## Comandos Customizados

O arquivo `cypress/support/commands.js` contém comandos customizados:

- `cy.logMessage(message)` - Loga mensagem no console
- `cy.scrollToElement(selector)` - Scroll para elemento com validação
- `cy.login(email, password)` - Login (preparado para uso futuro)

## Boas Práticas

1. **Sempre usar seletores robustos**: Prefira texto visível ou atributos específicos
2. **Aguardar elementos**: O Cypress já faz retry automático
3. **Testes independentes**: Cada teste deve ser capaz de rodar isoladamente
4. **Descrições claras**: Use descrições descritivas nos testes

## Troubleshooting

### Erro: "Element not found"
- Verifique se o seletor está correto
- Verifique se o elemento está visível (não escondido)
- Use `cy.wait()` se necessário para aguardar elementos dinâmicos

### Erro: "Command timed out"
- Aumente o timeout no cypress.config.js
- Verifique a conexão com a internet
- Teste a URL manualmente no navegador

### Testes falhando aleatoriamente
- Aumente os timeouts
- Adicione esperas explícitas com `cy.wait()`
- Verifique se há conteúdo dinâmico

## Recursos

- [Documentação Cypress](https://docs.cypress.io/)
- [Site CEIIA](https://www.ceiia.com/)

## Autor

Testes criados para validar funcionalidades do site CEIIA.

## Próximos Passos

Possíveis melhorias e testes adicionais:
- [ ] Testes de formulários (se existirem)
- [ ] Testes de performance
- [ ] Testes de acessibilidade (axe-core)
- [ ] Testes de responsividade mobile
- [ ] Testes de SEO
- [ ] Testes de integração com APIs
- [ ] Captura de screenshots/vídeos em caso de falha
