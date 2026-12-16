import { expect } from '@playwright/test';

class ProductsPage {
    constructor(page) {
        this.page = page;
        this.productsUrl = 'https://www.automationexercise.com/products';
        this.pageTitle = page.getByText('All Products', { exact: true });
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsTitle = page.getByText('Searched Products', {
            exact: true
        });
        this.addToCartButtons = page.locator('.product-overlay .add-to-cart');
        this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
        this.continueShoppingButton = page.getByRole('button', {
            name: 'Continue Shopping'
        });
        this.addedMessage = page.getByText('Added!', { exact: true });
        this.productCards = page.locator('.product-image-wrapper');
        this.viewProductLinks = page.getByRole('link', { name: 'View Product' });
    }

    async acessarPaginaProdutos() {
        await this.page.goto(this.productsUrl, { waitUntil: 'domcontentloaded' });
    }

    async validarPaginaProdutos() {
        await expect(this.pageTitle).toBeVisible({ timeout: 30000 });
    }

    async acessarDetalhesProduto(indice = 0) {
        await this.viewProductLinks.nth(indice).click();
    }

    async pesquisarProduto(nomeProduto) {
        await this.searchInput.fill(nomeProduto);
        await this.searchButton.click();
    }

    async validarResultadoPesquisa() {
        await this.searchedProductsTitle.waitFor({ state: 'visible' });
    }

    async adicionarProdutoAoCarrinho(indice = 0) {
        const produto = this.productCards.nth(indice);
        await produto.hover();
        await this.addToCartButtons.nth(indice).click();
        await expect(this.addedMessage).toBeVisible();
        await expect(this.viewCartLink).toBeVisible();
    }

    async obterDetalhesProduto(indice = 0) {
        const produto = this.productCards.nth(indice);
        const nome = await produto.locator('.productinfo p').textContent();
        const preco = await produto.locator('.productinfo h2').textContent();

        return {
            nome: nome.trim(),
            preco: preco.trim()
        };
    }

    async continuarComprando() {
        await expect(this.continueShoppingButton).toBeVisible();
        await this.continueShoppingButton.click();
    }

    async acessarCarrinhoPeloModal() {
        await expect(this.viewCartLink).toBeVisible();
        await this.viewCartLink.click();
    }
}

export default ProductsPage;