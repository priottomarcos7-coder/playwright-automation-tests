import { test, expect } from '@playwright/test';
import HomePage from '../pages/HomePage.js';
import ProductsPage from '../pages/ProductsPage.js';
import ProductDetailsPage from '../pages/ProductDetailsPage.js';
import CartPage from '../pages/CartPage.js';
import LoginPage from '../pages/LoginPage.js';
import CheckoutPage from '../pages/CheckoutPage.js';

test.describe('Advanced - Fluxos complementares da loja', () => {
    test('TC016 - Deve exibir os detalhes do primeiro produto', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const detailsPage = new ProductDetailsPage(page);

        await productsPage.acessarPaginaProdutos();
        await productsPage.validarPaginaProdutos();
        await productsPage.acessarDetalhesProduto(0);

        await expect(page).toHaveURL(/product_details/);
        await detailsPage.validarDetalhesProduto();
    });

    test('TC017 - Deve navegar para uma categoria de produtos', async ({ page }) => {
        await page.goto('https://www.automationexercise.com/products', {
            waitUntil: 'domcontentloaded'
        });

        await page.locator('a[href="/category_products/1"]').click();

        await expect(page).toHaveURL(/category_products\/1/);
        await expect(page.locator('.features_items h2').first()).toContainText('Women');
    });

    test('TC018 - Deve navegar para uma marca de produtos', async ({ page }) => {
        await page.goto('https://www.automationexercise.com/products', {
            waitUntil: 'domcontentloaded'
        });

        await page.locator('a[href="/brand_products/Polo"]').click();

        await expect(page).toHaveURL(/brand_products\/Polo/);
        await expect(page.locator('.features_items h2').first()).toContainText('Polo');
    });

    test('TC019 - Deve enviar uma avaliação para um produto', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const detailsPage = new ProductDetailsPage(page);

        await productsPage.acessarPaginaProdutos();
        await productsPage.acessarDetalhesProduto(0);

        await expect(detailsPage.writeReviewTitle).toBeVisible();
        await detailsPage.enviarAvaliacao(
            'Usuario QA',
            `qa.review.${Date.now()}@email.com`,
            'Produto utilizado para validar o fluxo de avaliação automatizada.'
        );

        await expect(detailsPage.reviewSuccess).toBeVisible();
    });

    test('TC020 - Deve realizar inscrição na newsletter pela página inicial', async ({ page }) => {
        const homePage = new HomePage(page);

        await homePage.acessarPaginaInicial();
        await homePage.assinarNewsletter(`qa.home.${Date.now()}@email.com`);

        await expect(
            page.getByText('You have been successfully subscribed!', { exact: true })
        ).toBeVisible();
    });

    test('TC021 - Deve realizar inscrição na newsletter pela página do carrinho', async ({ page }) => {
        const cartPage = new CartPage(page);

        await cartPage.acessarPaginaCarrinho();
        await cartPage.assinarNewsletter(`qa.cart.${Date.now()}@email.com`);

        await expect(
            page.getByText('You have been successfully subscribed!', { exact: true })
        ).toBeVisible();
    });

    test('TC022 - Deve adicionar um produto recomendado ao carrinho', async ({ page }) => {
        const homePage = new HomePage(page);
        const cartPage = new CartPage(page);

        await homePage.acessarPaginaInicial();
        await homePage.adicionarProdutoRecomendadoAoCarrinho(0);

        await expect(page.getByText('Added!', { exact: true })).toBeVisible();
        const viewCartLink = page.getByRole('link', { name: 'View Cart' });
        await expect(viewCartLink).toBeVisible();
        await viewCartLink.click();

        await cartPage.validarPaginaCarrinho();
        await cartPage.validarQuantidadeDeProdutos(1);
    });

    test('TC023 - Deve retornar ao topo da página pelo botão de rolagem', async ({ page }) => {
        const homePage = new HomePage(page);

        await homePage.acessarPaginaInicial();
        await homePage.voltarAoTopo();

        await expect(homePage.homeTitle).toBeInViewport();
    });

    test('TC024 - Deve solicitar autenticação ao tentar finalizar compra como visitante', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);

        await productsPage.acessarPaginaProdutos();
        await productsPage.adicionarProdutoAoCarrinho(0);
        await productsPage.acessarCarrinhoPeloModal();

        await cartPage.validarPaginaCarrinho();
        await cartPage.prosseguirParaCheckout();

        await expect(
            page.getByRole('link', { name: 'Register / Login' })
        ).toBeVisible();
    });

    test('TC025 - Deve concluir uma compra após cadastro e validar a confirmação do pedido', async ({ page }) => {
        test.setTimeout(120000);
        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);
        const email = `qa.checkout.${Date.now()}@email.com`;

        // Criar uma conta exclusiva para este cenário
        await loginPage.acessarPaginaLogin();
        await loginPage.iniciarCadastro('Usuario QA Checkout', email);

        await expect(
            page.getByText('Enter Account Information', { exact: true })
        ).toBeVisible();

        await loginPage.preencherDadosCadastro();

        await expect(
            page.getByText('Account Created!', { exact: true })
        ).toBeVisible();

        await loginPage.continuarAposCadastro();
        await loginPage.validarLoginRealizado();

        // Adicionar produto e iniciar o checkout
        await productsPage.acessarPaginaProdutos();
        await productsPage.adicionarProdutoAoCarrinho(0);
        await productsPage.acessarCarrinhoPeloModal();

        await cartPage.validarPaginaCarrinho();
        await cartPage.prosseguirParaCheckout();

        // Validar endereços e revisar o pedido
        await checkoutPage.validarPaginaCheckout();
        await checkoutPage.validarEndereco('Rua Teste, 123');
        await checkoutPage.preencherComentarioEProsseguir(
            'Pedido realizado durante teste automatizado Playwright.'
        );

        // Finalizar pagamento e validar confirmação
        await checkoutPage.preencherPagamento();
        await checkoutPage.validarPedidoConfirmado();

        // Remover a conta de teste criada neste cenário
        await loginPage.deleteAccountLink.click();
        await expect(
            page.getByText('Account Deleted!', { exact: true })
        ).toBeVisible();
    });
});
