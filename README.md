
# Playwright Automation Tests

Projeto de automação de testes End-to-End (E2E) desenvolvido com **Playwright e JavaScript**, utilizando o padrão **Page Object Model (POM)** e integração contínua com **GitHub Actions**.

O objetivo é praticar e demonstrar conhecimentos em automação de testes web, validação de funcionalidades, organização de código e execução automatizada de testes em diferentes navegadores.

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

Aplicação web utilizada para praticar cenários de testes funcionais e automação E2E.

## Cenários automatizados

| ID | Cenário |
|---|---|
| TC001 | Validação da página inicial |
| TC002 | Acesso à página de produtos |
| TC003 | Pesquisa de produto existente |
| TC004 | Pesquisa de produto inexistente |
| TC005 | Validação da página de login |
| TC006 | Tentativa de login com credenciais inválidas |
| TC007 | Início do cadastro de usuário |
| TC008 | Cadastro completo de usuário |
| TC009 | Cadastro, logout e novo login |

## Estrutura do projeto

```text
playwright-automation-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── HomePage.js
│   ├── ProductsPage.js
│   └── LoginPage.js
├── tests/
│   ├── home.spec.js
│   ├── products.spec.js
│   └── login.spec.js
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Padrão de projeto

Foi utilizado o **Page Object Model (POM)** para separar os elementos e ações das páginas dos cenários de teste.

Essa organização facilita a manutenção, reutilização de código e evolução da automação.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/SEU-USUARIO/playwright-automation-tests.git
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

```bash
npm test
```

### Executar em um navegador específico

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Executar com navegador visível

```bash
npm run test:headed
```

### Visualizar o relatório

```bash
npm run report
```

## Integração contínua – GitHub Actions

O projeto possui um workflow configurado com GitHub Actions para automatizar a execução dos testes.

O pipeline realiza:

1. Checkout do código.
2. Configuração do Node.js.
3. Instalação das dependências.
4. Instalação dos navegadores do Playwright.
5. Execução dos testes automatizados.
6. Armazenamento do relatório como artefato.

A execução é acionada em eventos de push e pull request nas branches `main` e `master`.

## Objetivo do projeto

Este projeto faz parte do meu portfólio de estudos em Quality Assurance (QA), com foco no desenvolvimento de habilidades em automação de testes web utilizando Playwright, JavaScript, boas práticas de organização e integração contínua.

---

**Desenvolvido por Marcos Priotto**
