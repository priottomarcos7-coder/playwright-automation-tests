# Playwright Automation Tests

Projeto de automação de testes End-to-End (E2E) desenvolvido com **Playwright e JavaScript**, utilizando o padrão **Page Object Model (POM)** e integração contínua com **GitHub Actions**.

O objetivo é praticar e demonstrar automação de testes web, validação de regras de negócio, organização de código, cobertura de cenários positivos e negativos e execução em diferentes navegadores.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Playwright
- Page Object Model (POM)
- Git e GitHub
- GitHub Actions
- HTML Report

## Aplicação testada

[Automation Exercise](https://www.automationexercise.com/)

Aplicação pública de demonstração utilizada para praticar testes funcionais e automação E2E.

## Cenários automatizados

O projeto possui **25 cenários de teste**, organizados por funcionalidade.

| ID | Cenário |
|---|---|
| TC001 | Carregamento correto da página inicial |
| TC002 | Acesso à página de produtos |
| TC003 | Pesquisa de produto existente |
| TC004 | Pesquisa sem resultados |
| TC005 | Acesso à página de login |
| TC006 | Bloqueio de login com credenciais inválidas |
| TC007 | Início do cadastro de usuário |
| TC008 | Cadastro completo de usuário |
| TC009 | Logout e novo login |
| TC010 | Adição de um produto ao carrinho |
| TC011 | Adição de dois produtos diferentes ao carrinho |
| TC012 | Remoção de produto do carrinho |
| TC013 | Validação da quantidade do produto |
| TC014 | Validação do preço total |
| TC015 | Validação do nome e preço do produto no carrinho |
| TC016 | Visualização dos detalhes do produto |
| TC017 | Navegação por categoria de produtos |
| TC018 | Navegação por marca de produtos |
| TC019 | Envio de avaliação de produto |
| TC020 | Inscrição na newsletter pela página inicial |
| TC021 | Inscrição na newsletter pela página do carrinho |
| TC022 | Adição de produto recomendado ao carrinho |
| TC023 | Retorno ao topo pelo botão de rolagem |
| TC024 | Solicitação de autenticação no checkout como visitante |
| TC025 | Cadastro, checkout, pagamento e confirmação do pedido |

## Estrutura do projeto

```text
playwright-automation-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── ProductDetailsPage.js
│   └── ProductsPage.js
├── tests/
│   ├── advanced.spec.js
│   ├── home.spec.js
│   ├── login.spec.js
│   └── products.spec.js
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Padrão de projeto

Foi utilizado o **Page Object Model (POM)** para separar os elementos e ações das páginas dos cenários de teste.

Essa organização facilita a manutenção, a reutilização de código e a evolução da automação.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/priottomarcos7-coder/playwright-automation-tests.git
```

### 2. Acessar a pasta

```bash
cd playwright-automation-tests
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Instalar os navegadores

```bash
npx playwright install
```

### 5. Executar os testes

Executar a suíte completa nos navegadores configurados:

```bash
npm test
```

Executar em um navegador específico:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Outros comandos úteis:

```bash
npm run test:headed
npm run test:ui
npm run test:debug
npm run report
```

## Integração contínua – GitHub Actions

O projeto possui um workflow do GitHub Actions acionado em eventos de push e pull request nas branches `main` e `master`.

O pipeline realiza:

1. Checkout do código.
2. Configuração do Node.js.
3. Instalação das dependências.
4. Instalação dos navegadores do Playwright.
5. Execução dos testes automatizados.
6. Armazenamento do relatório HTML como artefato por 30 dias.

A execução dos testes é sequencial para reduzir interferências entre cenários que utilizam o mesmo site de demonstração.

## Objetivo do projeto

Este projeto faz parte do meu portfólio de estudos em Quality Assurance (QA), com foco no desenvolvimento de habilidades em automação de testes web utilizando Playwright, JavaScript, Page Object Model, validações funcionais e integração contínua.

---

**Desenvolvido por Marcos Priotto**
