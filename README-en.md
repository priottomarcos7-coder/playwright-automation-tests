# Playwright Automation Tests

🌐 **[Leia este README em português](README.md)**

End-to-end (E2E) test automation project built with **Playwright and JavaScript**, using the **Page Object Model (POM)** design pattern and continuous integration with **GitHub Actions**.

The goal is to practice and demonstrate web test automation, business rule validation, code organization, positive and negative test coverage, and automated execution.

## Technologies

- JavaScript
- Node.js
- Playwright
- Page Object Model (POM)
- Git and GitHub
- GitHub Actions
- HTML Report

## Application under test

[Automation Exercise](https://www.automationexercise.com/)

A public demo application used to practice functional testing and E2E automation.

## Automated test scenarios

The project contains **24 test scenarios**, organized by feature.

| ID | Scenario |
|---|---|
| TC001 | Home page loads correctly |
| TC002 | Open the products page |
| TC003 | Search for an existing product |
| TC004 | Search with no matching results |
| TC005 | Open the login page |
| TC006 | Reject login with invalid credentials |
| TC007 | Start user registration |
| TC008 | Complete user registration |
| TC009 | Log out and log in again |
| TC010 | Add a product to the cart |
| TC011 | Add two different products to the cart |
| TC012 | Remove a product from the cart |
| TC013 | Validate product quantity |
| TC014 | Validate the total price |
| TC015 | Validate product name and price in the cart |
| TC016 | View product details |
| TC017 | Navigate by product category |
| TC018 | Navigate by brand |
| TC019 | Submit a product review |
| TC020 | Subscribe to the newsletter from the home page |
| TC021 | Subscribe to the newsletter from the cart page |
| TC022 | Add a recommended product to the cart |
| TC023 | Return to the top using the scroll button |
| TC024 | Require authentication for guest checkout |

## Project structure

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

## Design pattern

The **Page Object Model (POM)** separates page elements and actions from test scenarios.

This organization improves maintainability, code reuse, and the ability to evolve the automation suite.

## Run the project locally

### 1. Clone the repository

```bash
git clone https://github.com/priottomarcos7-coder/playwright-automation-tests.git
```

### 2. Open the project folder

```bash
cd playwright-automation-tests
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

### 5. Run the tests

Run the complete suite across the browsers configured for local execution:

```bash
npm test
```

Run against a specific browser:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Other useful commands:

```bash
npm run test:headed
npm run test:ui
npm run test:debug
npm run report
```

## Continuous Integration — GitHub Actions

The GitHub Actions workflow runs on pushes and pull requests targeting the `main` and `master` branches.

The pipeline performs these steps:

1. Checks out the repository code.
2. Sets up Node.js.
3. Installs project dependencies.
4. Installs Playwright and Chromium dependencies.
5. Runs the automated tests in Chromium.
6. Uploads the HTML report as an artifact, retained for 30 days.

In CI, tests run sequentially to reduce interference between scenarios that use the same public demo website. The workflow also allows one automatic retry for transient failures. The local Playwright configuration includes Chromium, Firefox, and WebKit projects.

## Project goal

This project is part of my Software Quality Assurance (QA) learning portfolio. It focuses on web test automation with Playwright, JavaScript, Page Object Model, functional validation, and continuous integration.

---

**Developed by Marcos Priotto**
