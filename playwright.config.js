// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { loadProjectEnv } = require('./config/loadEnv');

loadProjectEnv();

const isCI = !!process.env.CI;

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: 2,
  timeout: 120_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'reports/playwright-results.json' }],
  ],
  use: {
    baseURL: process.env.UI_BASE_URL,
    actionTimeout: 15_000,
    navigationTimeout: 60_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: 'ui-chromium',
      testMatch: '**/ui/**/*.spec.js',
      retries: isCI ? 2 : 1,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'ui-firefox',
      testMatch: '**/ui/**/*.spec.js',
      retries: isCI ? 2 : 1,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'ui-mobile-chrome',
      testMatch: '**/ui/**/*.spec.js',
      retries: isCI ? 2 : 1,
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js',
      use: {
        baseURL: process.env.API_BASE_URL || 'https://reqres.in',
      },
    },
    {
      name: 'llm-sample',
      testMatch: '**/llm/**/*.spec.js',
      retries: 0,
      use: {
        baseURL: process.env.API_BASE_URL || 'https://reqres.in',
      },
    },
  ],
});
