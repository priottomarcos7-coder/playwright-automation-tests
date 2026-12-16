import { expect } from '@playwright/test';

class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.addressDetailsTitle = page.getByText('Address Details', { exact: true });
        this.reviewOrderTitle = page.getByText('Review Your Order', { exact: true });
        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.commentInput = page.locator('textarea[name="message"]');
        this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
        this.nameOnCard = page.locator('[data-qa="name-on-card"]');
        this.cardNumber = page.locator('[data-qa="card-number"]');
        this.cvc = page.locator('[data-qa="cvc"]');
        this.expiryMonth = page.locator('[data-qa="expiry-month"]');
        this.expiryYear = page.locator('[data-qa="expiry-year"]');
        this.payButton = page.locator('[data-qa="pay-button"]');
        this.orderPlacedTitle = page.locator('[data-qa="order-placed"]');
    }

    async validarPaginaCheckout() {
        await expect(this.addressDetailsTitle).toBeVisible();
        await expect(this.reviewOrderTitle).toBeVisible();
        await expect(this.deliveryAddress).toBeVisible();
        await expect(this.billingAddress).toBeVisible();
    }

    async validarEndereco(endereco) {
        await expect(this.deliveryAddress).toContainText(endereco);
        await expect(this.billingAddress).toContainText(endereco);
    }

    async preencherComentarioEProsseguir(comentario) {
        await this.commentInput.fill(comentario);
        await this.placeOrderButton.click();
    }

    async preencherPagamento() {
        await this.nameOnCard.fill('Usuario QA');
        await this.cardNumber.fill('4111111111111111');
        await this.cvc.fill('123');
        await this.expiryMonth.fill('12');
        await this.expiryYear.fill('2030');
        await this.payButton.click();
    }

    async validarPedidoConfirmado() {
        await expect(this.orderPlacedTitle).toBeVisible();
    }
}

export default CheckoutPage;
