class HomePage {
    constructor(page) {
        this.page = page;
        this.homeUrl = 'https://www.automationexercise.com/';
        this.homeTitle = page.getByText(
            'Full-Fledged practice website for Automation Engineers',
            { exact: true }
        ).first();
        this.subscriptionTitle = page.getByText('Subscription', { exact: true });
        this.subscriptionEmail = page.locator('#susbscribe_email');
        this.subscriptionButton = page.locator('#subscribe');
        this.subscriptionSuccess = page.locator('#success-subscribe');
        this.recommendedItems = page.locator('.recommended_items');
        this.recommendedCards = page.locator('.recommended_items .product-image-wrapper');
        this.scrollUpButton = page.locator('#scrollUp');
        this.footer = page.locator('footer');
    }

    async acessarPaginaInicial() {
        await this.page.goto(this.homeUrl, { waitUntil: 'domcontentloaded' });
    }

    async validarPaginaInicial() {
        await this.homeTitle.waitFor({ state: 'visible' });
    }

    async assinarNewsletter(email) {
        await this.subscriptionTitle.scrollIntoViewIfNeeded();
        await this.subscriptionEmail.fill(email);
        await this.subscriptionButton.click();
    }

    async adicionarProdutoRecomendadoAoCarrinho(indice = 0) {
        const produto = this.recommendedCards.nth(indice);
        await produto.scrollIntoViewIfNeeded();
        await produto.hover();
        await produto.locator('.product-overlay .add-to-cart').click();
    }

    async voltarAoTopo() {
        await this.footer.scrollIntoViewIfNeeded();
        await this.scrollUpButton.waitFor({ state: 'visible' });
        await this.scrollUpButton.click();
    }
}

export default HomePage;
