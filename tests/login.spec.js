import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage.js';

test.describe('Login - Testes de autenticação', () => {
    test('TC005 - Deve acessr a página de login corretamente', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.acessarPaginaLogin();
        await loginPage.validarPaginaLogin();

        await expect(page).toHaveURL('https://www.automationexercise.com/login');
    });

    test('TC006 - Não deve permitir login com credenciais inválidas', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.acessarPaginaLogin();
        await loginPage.realizarLogin('usuario.invalido@email.com', 'senha123');

        await expect(
            page.getByText('Your email or password is incorrect!', { exact: true })
        ).toBeVisible();
    });

    test('TC007 - Deve iniciar o cadastro de um novo usuário', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.acessarPaginaLogin();
        await loginPage.iniciarCadastro(
            'Usuário de teste QA',
            `teste.qa${Date.now()}@email.com`
        );

        await expect(
            page.getByText('Enter Account Information', { exact: true })
        ).toBeVisible();
    });

    test('TC008 - Deve cadastrar um novo usuário com sucesso', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.acessarPaginaLogin();

        await loginPage.iniciarCadastro(
            'Usuário de teste QA',
            `teste.qa${Date.now()}@email.com`
        );

        await expect(
            page.getByText('Enter Account Information', { exact: true })
        ).toBeVisible();

        await loginPage.preencherDadosCadastro();

        await expect(
            page.getByText('Account Created!', { exact: true })
        ).toBeVisible();
    });

    test('TC009 - Deve realizar Logout e Login novamente com sucesso', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const email = `teste.qa${Date.now()}@email.com`;
        const senha = 'TesteQA@2026';

        // Acessar e iniciar cadastro
        await loginPage.acessarPaginaLogin();
        await loginPage.iniciarCadastro('Usuário de teste QA', email);

        // Preencher os dados e criar a conta
        await loginPage.preencherDadosCadastro();

        await expect(
            page.getByText('Account Created!', { exact: true })
        ).toBeVisible();

        // Entrar na conta
        await loginPage.continuarAposCadastro();
        await loginPage.validarLoginRealizado();

        // Realizar logout
        await loginPage.realizarLogout();

        // Fazer login novamente
        await loginPage.acessarPaginaLogin();
        await loginPage.realizarLogin(email, senha);

        // Validar autenticação
        await loginPage.validarLoginRealizado();

    });

});