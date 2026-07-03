const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.forgotPasswordLink = page.getByText(/forgot your password/i);
    this.errorAlert = page.getByRole('alert');
    this.requiredMessages = page.locator('.oxd-input-field-error-message');
    this.loginForm = page.locator('.orangehrm-login-form');
  }

  async open() {
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      await this.goto('/web/index.php/auth/login');
      try {
        await expect(this.usernameInput).toBeVisible({ timeout: 45_000 });
        return;
      } catch (error) {
        if (attempt === 3) {
          throw error;
        }
      }
    }
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async submitWithKeyboard(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.passwordInput.press('Enter');
  }

  async expectInvalidCredentials(message = /invalid credentials/i) {
    await expect(this.errorAlert).toContainText(message);
  }

  async expectRequiredMessageCount(count) {
    await expect(this.requiredMessages).toHaveCount(count);
    for (let index = 0; index < count; index += 1) {
      await expect(this.requiredMessages.nth(index)).toHaveText(/required/i);
    }
  }
}

module.exports = { LoginPage };
