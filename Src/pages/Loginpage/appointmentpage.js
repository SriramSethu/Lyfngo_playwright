export class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.emailInput = page.getByRole("textbox", { name: "Email id *" });
    this.passwordInput = page.getByRole("textbox", { name: "Enter Password *" });
    this.showPasswordIcon = page.getByText("visibility_off");
    this.loginButton = page.getByRole("button", { name: "Submit" });
  }

  // Navigate to application
  async goto() {
    await this.page.goto("https://flash.lyfngo.com/");
  }

  // Enter email
  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  // Enter password
  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  // Show / hide password (optional)
  async togglePasswordVisibility() {
    await this.showPasswordIcon.click();
  }

  // Click login
  async clickLogin() {
    await this.loginButton.click();
  }

  // Complete login flow
  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }
}
