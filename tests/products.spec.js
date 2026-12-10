import { test, expect } from '@playwright/test';
import ProductsPage from '../pages/ProductsPage.js';

test.describe('Products - Testes da página de produtos', () => {
    test('TC002 - Deve carregar a página de produtos corretamente', async ({ page }) => {
        const products = new ProductsPage(page);

        await products.acessarPaginaProdutos();
        await products.validarPaginaProdutos();

        await expect(page).toHaveURL('https://www.automationexercise.com/products');
    });

    test('TC003 - Deve pesquisar um produto pelo nome', async ({ page }) => {
        const products = new ProductsPage(page);

        await products.acessarPaginaProdutos();
        await products.pesquisarProduto('Blue Top');
        await products.validarResultadoPesquisa();

        await expect(page.getByText('Blue Top', { exact: true }).first()).toBeVisible();
    });

    test('TC004 - Deve exibir mensagem quando não encontrar produto', async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await productsPage.acessarPaginaProdutos();
        await productsPage.pesquisarProduto('ProdutoInexistente123');
        await productsPage.validarResultadoPesquisa();

        await expect(page.getByText('Searched Products', { exact: true })).toBeVisible();
        await expect(page.getByText('Blue Top', { exact: true })).toHaveCount(0);
    });
});