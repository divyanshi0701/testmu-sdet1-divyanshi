const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ForgotPasswordPage } = require('../pages/ForgotPasswordPage');
const { DashboardPage } = require('../pages/DashboardPage');
const { ReqresClient } = require('../utils/api/ReqresClient');
const { env } = require('../config/env');
const { validUser } = require('../data/uiTestData');

const test = base.test.extend({
  page: async ({ page }, use) => {
    await page.context().setExtraHTTPHeaders({
      'Accept-Language': 'en-US,en;q=0.9',
    });
    await use(page);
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

  reqresClient: async ({ request }, use) => {
    await use(new ReqresClient(request));
  },

  env: async ({}, use) => {
    await use(env);
  },
});

module.exports = {
  expect: base.expect,
  test,
};
