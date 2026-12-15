import { test, expect } from '@playwright/test';
import ProductsPage from '../pages/ProductsPage.js';
import CartPage from '../pages/CartPage.js';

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

    test('TC010 - Deve adicionar um produto ao carrinho com sucesso', async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await productsPage.acessarPaginaProdutos();
        await productsPage.validarPaginaProdutos();

        await productsPage.adicionarProdutoAoCarrinho();

        await expect(page.getByText('Added!', { exact: true })).toBeVisible();
        await expect(productsPage.viewCartLink).toBeVisible();
    });

    test('TC011 - Deve adicionar dois produtos diferentes ao carrinho', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);

        await productsPage.acessarPaginaProdutos();
        await productsPage.validarPaginaProdutos();

        // Adicionar o primeiro produto ao carrinho
        await productsPage.adicionarProdutoAoCarrinho(0);
        await productsPage.continuarComprando();

        // Adicionar o segundo produto ao carrinho
        await productsPage.adicionarProdutoAoCarrinho(1);
        await productsPage.acessarCarrinhoPeloModal();

        // Valida o carrinho
        await cartPage.validarPaginaCarrinho();
        await cartPage.validarQuantidadeDeProdutos(2);

        await expect(cartPage.productNames).toHaveCount(2);

        const primeiroProduto = await cartPage.productNames.nth(0).textContent();
        const segundoProduto = await cartPage.productNames.nth(1).textContent();

        expect(primeiroProduto).not.toBe(segundoProduto);

    });

});