const { test, expect } = require('../../fixtures/testFixtures');
const { validUser } = require('../../data/uiTestData');

test.describe('Login - Forgot Password', { tag: ['@ui', '@forgot-password'] }, () => {
  test('TC-FORGOT-001 opens forgot password workflow @P1 @functional', async ({ loginPage, forgotPasswordPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await forgotPasswordPage.openFromLogin(loginPage);

    await expect(forgotPasswordPage.usernameInput).toBeVisible();
    await expect(forgotPasswordPage.resetButton).toBeEnabled();
  });

  test('TC-FORGOT-002 validates empty username @P1 @validation', async ({ loginPage, forgotPasswordPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await forgotPasswordPage.openFromLogin(loginPage);
    await forgotPasswordPage.resetButton.click();

    await forgotPasswordPage.expectRequiredUsername();
  });

  test('TC-FORGOT-003 valid username shows reset confirmation @P1 @functional', async ({ loginPage, forgotPasswordPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await forgotPasswordPage.openFromLogin(loginPage);
    const resetRequestUrl = await forgotPasswordPage.requestReset(validUser.username);

    expect(resetRequestUrl).toMatch(/\/auth\/(sendPasswordReset|requestResetPassword)/);
  });

  test('TC-FORGOT-004 invalid username behavior follows demo confirmation page @P2 @edge', async ({ loginPage, forgotPasswordPage }) => {
    test.info().annotations.push({
      type: 'feasibility',
      description: 'Directly Testable; demo does not disclose whether account exists',
    });

    await loginPage.open();
    await forgotPasswordPage.openFromLogin(loginPage);
    const resetRequestUrl = await forgotPasswordPage.requestReset('unknown.user');

    expect(resetRequestUrl).toMatch(/\/auth\/(sendPasswordReset|requestResetPassword)/);
  });

  test('TC-FORGOT-005 cancel returns to login page @P1 @functional', async ({ loginPage, forgotPasswordPage, page }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await forgotPasswordPage.openFromLogin(loginPage);
    await forgotPasswordPage.cancel();

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
