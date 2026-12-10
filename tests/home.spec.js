import { test, expect } from '@playwright/test';
import HomePage from '../pages/HomePage.js';

test.describe(' Home - Testes da página inicial', () => {
    test('TC001 - Deve carregar a página inicial corretamente', async ({ page }) => {

        const homePage = new HomePage(page);

        await homePage.acessarPaginaInicial();

        await homePage.validarPaginaInicial();

        await expect(page).toHaveURL('https://www.automationexercise.com/'
        );

    });

});