import { expect } from '@playwright/test';

class ProductDetailsPage {
    constructor(page) {
        this.page = page;
        this.productInformation = page.locator('.product-information');
        this.productName = page.locator('.product-information h2');
        this.category = page.getByText('Category:', { exact: false });
        this.productPrice = page.locator('.product-information span span');
        this.availability = page.getByText('Availability:', { exact: false });
        this.condition = page.getByText('Condition:', { exact: false });
        this.brand = page.getByText('Brand:', { exact: false });
        this.writeReviewTitle = page.getByText('Write Your Review', { exact: true });
        this.reviewName = page.locator('#name');
        this.reviewEmail = page.locator('#email');
        this.reviewText = page.locator('#review');
        this.submitReviewButton = page.locator('#button-review');
        this.reviewSuccess = page.getByText('Thank you for your review.', { exact: true });
    }

    async validarDetalhesProduto() {
        await expect(this.productInformation).toBeVisible();
        await expect(this.productName).toBeVisible();
        await expect(this.category).toBeVisible();
        await expect(this.productPrice).toBeVisible();
        await expect(this.availability).toBeVisible();
        await expect(this.condition).toBeVisible();
        await expect(this.brand).toBeVisible();
    }

    async enviarAvaliacao(nome, email, avaliacao) {
        await this.writeReviewTitle.scrollIntoViewIfNeeded();
        await this.reviewName.fill(nome);
        await this.reviewEmail.fill(email);
        await this.reviewText.fill(avaliacao);
        await this.submitReviewButton.click();
    }
}

export default ProductDetailsPage;
