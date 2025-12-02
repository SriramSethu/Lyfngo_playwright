// pages/loginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailField = page.getByRole('textbox', { name: 'Email id *' });
    this.passwordField = page.getByRole('textbox', { name: 'Enter Password *' });
    this.submitBtn = page.getByRole('button', { name: 'Submit' });
  }

  async goto() {
    await this.page.goto('https://flash.lyf.yoga/');
  }

  async login(email, password) {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.submitBtn.click();
  }
}

export default LoginPage;
