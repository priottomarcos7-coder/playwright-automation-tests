
class HomePage {
    constructor(page) {
        this.page = page;

        this.homeHrl = 'https://www.automationexercise.com/';

        this.homeTitle = page.getByText(
            'Full-Fledged practice website for Automation Engineers'
        ).first();
    }

    async acessarPaginaInicial() {
        await this.page.goto(this.homeHrl);
    }

    async validarPaginaInicial() {
        await this.page.waitForLoadState('domcontentloaded');

        await this.homeTitle.waitFor({
            state: 'visible'
        });
    }
}

export default HomePage;