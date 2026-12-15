import { expect } from '@playwright/test';

class CartPage {
    constructor(page) {
        this.page = page;

        // Elementos da página do carrinho
        this.cartUrl = 'https://www.automationexercise.com/view_cart';
        this.cartTable = page.locator('#cart_info_table');
        this.cartRows = page.locator('#cart_info_table tbody tr');
        this.cartTitle = page.getByText('Shopping Cart', { exact: true });
        this.productNames = page.locator('.cart_description h4 a');
        this.productPrices = page.locator('.cart_price p');
        this.productQuantities = page.locator('.cart_quantity button');
        this.productTotals = page.locator('.cart_total_price');
        this.deleteButtons = page.locator('.cart_quantity_delete');
    }

    async acessarPaginaCarrinho() {
        await this.page.goto(this.cartUrl);
    }

    async validarPaginaCarrinho() {
        await this.cartTitle.waitFor({ state: 'visible' });
    }

    async validarQuantidadeDeProdutos(quantidade) {
        await expect(this.cartRows).toHaveCount(quantidade);
    }

    async validarProdutoNoCarrinho(nomeProduto) {
        await expect(
            this.productNames.filter({ hastext: nomeProduto})
        ).toBeVisible();
    }
}

export default CartPage;