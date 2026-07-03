const { test, expect } = require('../../fixtures/testFixtures');
const { invalidLoginCases, requiredFieldCases, securityPayloads, validUser } = require('../../data/uiTestData');

test.describe('Login - Positive and Negative', { tag: ['@ui', '@login'] }, () => {
  test('TC-LOGIN-001 valid credentials redirect to dashboard @P0 @functional', async ({ loginPage, dashboardPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);

    await dashboardPage.expectLoaded();
  });

  for (const data of invalidLoginCases) {
    test(`TC-LOGIN-NEG invalid login rejects ${data.title} ${data.tags.join(' ')}`, async ({ loginPage }) => {
      test.info().annotations.push({
        type: 'feasibility',
        description: data.note || 'Directly Testable',
      });

      await loginPage.open();
      await loginPage.login(data.username, data.password);

      if (data.expectedMessage) {
        await loginPage.expectInvalidCredentials(data.expectedMessage);
      } else {
        await expect(loginPage.page).toHaveURL(data.expectedPath);
      }
    });
  }

  for (const data of requiredFieldCases) {
    test(`TC-LOGIN-VAL ${data.title} @P0 @validation`, async ({ loginPage }) => {
      test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

      await loginPage.open();
      await loginPage.login(data.username, data.password);

      await loginPage.expectRequiredMessageCount(data.missingCount);
    });
  }

  test('TC-LOGIN-006 keyboard submission authenticates valid user @P1 @functional', async ({ loginPage, dashboardPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await loginPage.submitWithKeyboard(validUser.username, validUser.password);

    await dashboardPage.expectLoaded();
  });

  test('TC-LOGIN-007 repeated failed attempts keep user on login page @P1 @reliability', async ({ loginPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      await loginPage.login(validUser.username, `bad-password-${attempt}`);
      await loginPage.expectInvalidCredentials();
    }

    await expect(loginPage.loginButton).toBeEnabled();
  });
});

test.describe('Login - Security Inputs', { tag: ['@ui', '@login', '@security'] }, () => {
  for (const payload of securityPayloads) {
    test(`TC-LOGIN-SEC rejects injection payload ${payload} @P1`, async ({ loginPage, page }) => {
      test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

      await loginPage.open();
      await loginPage.login(payload, payload);

      await loginPage.expectInvalidCredentials();
      await expect(page).toHaveURL(/\/auth\/login/);
      await expect(page.locator('script', { hasText: payload })).toHaveCount(0);
    });
  }

  test('TC-LOGIN-SEC brute force lockout behavior is not exposed by demo @P3', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Not Supported by Demo Application' });
    test.skip(true, 'OrangeHRM public demo does not reliably expose brute-force lockout controls.');
  });
});
