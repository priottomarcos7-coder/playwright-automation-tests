class LoginPage {
    constructor(page) {
        this.page = page;

        this.loginUrl = 'https://www.automationexercise.com/login';

        this.loginLink = page.locator('a[href="/login"]');

        this.loginTitle = page.getByText('Login to your account', {
            exact: true
        });

        this.signupTitle = page.getByText('New User Signup!', {
            exact: true
        });

        this.loginEmail = page.locator('[data-qa="login-email"]');
        this.loginPassword = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');
        this.signupName = page.locator('[data-qa="signup-name"]');
        this.signupEmail = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');
        this.genderTitle = page.locator('#id_gender1');
        this.passwordInput = page.locator('#password');
        this.fistNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.addressInput = page.locator('#address1');
        this.countrySelect = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipcodeInput = page.locator('#zipcode');
        this.mobileInput = page.locator('#mobile_number');
        this.createAccountButton = page.locator('[data-qa="create-account"]');
        this.logoutLink = page.locator('a[href="/logout"]');
        this.loggedInMessage = page.getByText('Logged in as', { exact: false });
        this.deleteAccountLink = page.locator('a[href="/delete_account"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async acessarPaginaLogin() {
        await this.page.goto(this.loginUrl, { waitUntil: 'domcontentloaded' });
    }

    async validarPaginaLogin() {
        await this.loginTitle.waitFor({ state: 'visible' });
        await this.signupTitle.waitFor({ state: 'visible' });
    }

    async realizarLogin(email, senha) {
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(senha);
        await this.loginButton.click();
    }

    async iniciarCadastro(nome, email) {
        await this.signupName.fill(nome);
        await this.signupEmail.fill(email);
        await this.signupButton.click();
    }

    async preencherDadosCadastro() {
        await this.genderTitle.check();
        await this.passwordInput.fill('TesteQA@2026');
        await this.fistNameInput.fill('Usuario');
        await this.lastNameInput.fill('Teste');
        await this.addressInput.fill('Rua Teste, 123');

        await this.countrySelect.selectOption({ label: 'Canada' });

        await this.stateInput.fill('Ontario');
        await this.cityInput.fill('Toronto');
        await this.zipcodeInput.fill('M5V 2T6');
        await this.mobileInput.fill('1234567890');

        await this.createAccountButton.click();
    }

    async realizarLogout() {
        await this.logoutLink.click();
    }

    async validarLoginRealizado() {
        await this.loggedInMessage.waitFor({ state: 'visible' });
    }

    async continuarAposCadastro() {
        await this.continueButton.click();
    }
}

export default LoginPage;