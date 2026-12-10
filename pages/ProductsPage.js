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
}

export default ProductsPage;