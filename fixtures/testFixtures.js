const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ForgotPasswordPage } = require('../pages/ForgotPasswordPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { ReqresClient } = require('../utils/api/ReqresClient');
const { attachFailureExplanation, truncate } = require('../utils/llm/FailureExplainer');
const { env } = require('../config/env');
const { validUser } = require('../data/uiTestData');

const test = base.test.extend({
  page: async ({ page }, use, testInfo) => {
    await page.context().setExtraHTTPHeaders({
      'Accept-Language': 'en-US,en;q=0.9',
    });
    await use(page);
    await attachFailureExplanation(testInfo, await capturePageState(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  authenticatedPage: async ({ page, loginPage, dashboardPage }, use) => {
    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);
    await dashboardPage.expectLoaded();
    await use(page);
  },

  reqresClient: async ({ request }, use, testInfo) => {
    const client = new ReqresClient(request);
    await use(client);
    await attachFailureExplanation(testInfo, {
      type: 'api',
      lastExchange: client.lastExchange,
    });
  },

  env: async ({}, use) => {
    await use(env);
  },
});

async function capturePageState(page) {
  if (page.isClosed()) {
    return { type: 'ui', closed: true };
  }

  return {
    type: 'ui',
    url: page.url(),
    title: await page.title().catch((error) => `Unable to read title: ${error.message}`),
    visibleText: truncate(
      await page
        .locator('body')
        .innerText({ timeout: 2_000 })
        .catch((error) => `Unable to read body text: ${error.message}`),
      5_000,
    ),
  };
}

module.exports = {
  expect: base.expect,
  test,
};
