import { expect } from '@playwright/test';

class CartPage {
    constructor(page) {
        this.page = page;
        this.cartUrl = 'https://www.automationexercise.com/view_cart';
        this.cartTable = page.locator('#cart_info_table');
        this.cartRows = page.locator('#cart_info_table tbody tr');
        this.cartTitle = page.getByText('Shopping Cart', { exact: true });
        this.productNames = page.locator('.cart_description h4 a');
        this.productPrices = page.locator('.cart_price p');
        this.productQuantities = page.locator('.cart_quantity button');
        this.productTotals = page.locator('.cart_total_price');
        this.deleteButtons = page.locator('.cart_quantity_delete');
        this.proceedToCheckoutButton = page.getByText('Proceed To Checkout', { exact: true });
        this.subscriptionTitle = page.getByText('Subscription', { exact: true });
        this.subscriptionEmail = page.locator('#susbscribe_email');
        this.subscriptionButton = page.locator('#subscribe');
        this.subscriptionSuccess = page.locator('#success-subscribe');
    }

    async acessarPaginaCarrinho() {
        await this.page.goto(this.cartUrl, { waitUntil: 'domcontentloaded' });
    }

    async validarPaginaCarrinho() {
        await this.cartTitle.waitFor({ state: 'visible' });
    }

    async validarQuantidadeDeProdutos(quantidade) {
        await expect(this.productNames).toHaveCount(quantidade);
    }

    async validarProdutoNoCarrinho(nomeProduto) {
        await expect(this.productNames.filter({ hasText: nomeProduto })).toBeVisible();
    }

    async validarCarrinhoVazio() {
        // O site mantém a mensagem "Cart is empty!" no DOM, mas oculta em
        // determinadas situações. A ausência de produtos é a validação estável.
        await expect(this.productNames).toHaveCount(0);
    }

    async validarQuantidadeSelecionada(quantidade) {
        await expect(this.productQuantities).toHaveText(String(quantidade));
    }

    async validarPrecoTotal() {
        const preco = await this.productPrices.first().textContent();
        const quantidade = await this.productQuantities.first().textContent();
        const total = await this.productTotals.first().textContent();

        const precoNumerico = Number(preco.replace(/[^\d.]/g, ''));
        const quantidadeNumerica = Number(quantidade);
        const totalNumerico = Number(total.replace(/[^\d.]/g, ''));

        expect(totalNumerico).toBe(precoNumerico * quantidadeNumerica);
    }

    async prosseguirParaCheckout() {
        await this.proceedToCheckoutButton.click();
    }

    async assinarNewsletter(email) {
        await this.subscriptionTitle.scrollIntoViewIfNeeded();
        await this.subscriptionEmail.fill(email);
        await this.subscriptionButton.click();
    }

    async removerProdutoDoCarrinho(indice = 0) {
        await this.deleteButtons.nth(indice).click();
    }
}

export default CartPage;
