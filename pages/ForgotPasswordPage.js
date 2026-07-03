const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class ForgotPasswordPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.getByPlaceholder('Username');
    this.resetButton = page.getByRole('button', { name: /reset password/i });
    this.cancelButton = page.getByRole('button', { name: /cancel/i });
    this.requiredMessage = page.locator('.oxd-input-field-error-message');
    this.successTitle = page.getByRole('heading', { name: /reset password link sent/i });
  }

  async openFromLogin(loginPage) {
    await loginPage.forgotPasswordLink.click();
    await expect(this.page).toHaveURL(/\/auth\/requestPasswordResetCode/);
  }

  async requestReset(username) {
    await this.usernameInput.fill(username);
    const [request] = await Promise.all([
      this.page.waitForRequest(/\/auth\/(sendPasswordReset|requestResetPassword)/, { timeout: 30_000 }),
      this.resetButton.click({ noWaitAfter: true }),
    ]);
    return request.url();
  }

  async expectRequiredUsername() {
    await expect(this.requiredMessage).toHaveText(/required/i);
  }

  async cancel() {
    await this.cancelButton.click();
  }
}

module.exports = { ForgotPasswordPage };
