class HomePage {
    constructor(page) {
        this.page = page;
        this.homeUrl = 'https://www.automationexercise.com/';
        this.homeTitle = page.getByText(
            'Full-Fledged practice website for Automation Engineers',
            { exact: true }
        ).first();
    }

    async acessarPaginaInicial() {
        await this.page.goto(this.homeUrl, { waitUntil: 'domcontentloaded' });
    }

    async validarPaginaInicial() {
        await this.homeTitle.waitFor({ state: 'visible' });
    }
}

export default HomePage;
