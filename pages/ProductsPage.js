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

        // Elementos do Carrinho
        this.addToCartButtons = page.locator('.product-overlay .add-to-cart');
        this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
        this.continueShoppingButton = page.getByRole('button', {
            name: 'Continue Shopping'
        });

        this.productCards = page.locator('.product-image-wrapper');
    }

    async acessarPaginaProdutos() {
        await this.page.goto(this.productsUrl);
    }

    async validarPaginaProdutos() {
        await this.pageTitle.waitFor({ state: 'visible' });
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
        await this.continueShoppingButton.click();
    }

    async acessarCarrinhoPeloModal() {
        await this.viewCartLink.click();
    }
};

export default ProductsPage;