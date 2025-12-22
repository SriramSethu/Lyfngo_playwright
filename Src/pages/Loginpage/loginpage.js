// ✅ DEFAULT EXPORT (important)
export default class LoginPage {
  constructor(page) {
    this.page = page;

    // 🔹 Update selectors if Lyngo uses different ones
    this.usernameInput = 'input[name="email"]';
    this.passwordInput = 'input[name="password"]';
    this.loginButton = 'button[type="submit"]';
  }

  async goto() {
    // 🔹 Lyngo site URL
    await this.page.goto("https://flash.lyf.yoga/");
  }

  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }
}
