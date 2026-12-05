class AdactinLoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByText('Existing User Login - Build 1');
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async goto() {
    await this.page.goto('https://adactinhotelapp.com/');
  }

  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async submitLogin() {
    await this.loginButton.click();
  }
}

module.exports = { AdactinLoginPage };
