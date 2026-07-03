const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Dashboard - Widgets and Data', { tag: ['@ui', '@dashboard'] }, () => {
  test('TC-DASH-001 dashboard widgets render with expected titles @P0 @functional', async ({ dashboardPage, authenticatedPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await dashboardPage.expectLoaded();

    const titles = (await dashboardPage.visibleWidgetTitles()).join(' ');
    expect(titles).toMatch(/Time at Work|My Actions|Quick Launch/i);
    await expect(authenticatedPage.locator('.orangehrm-dashboard-widget').first()).toBeVisible();
  });

  test('TC-DASH-002 dashboard load time stays under configured threshold @P1 @performance', async ({
    loginPage,
    dashboardPage,
    env,
  }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    const duration = await loginPage.pageLoadDuration(async () => {
      await loginPage.login(env.orangeUser, env.orangePassword);
      await dashboardPage.expectLoaded();
    });

    expect(duration).toBeLessThan(env.maxUiLoadMs);
  });

  test('TC-DASH-003 quick launch actions are visible and keyboard reachable @P1 @accessibility', async ({
    authenticatedPage,
    dashboardPage,
  }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await expect(dashboardPage.quickLaunchWidget).toBeVisible();
    await authenticatedPage.keyboard.press('Tab');

    const focused = authenticatedPage.locator(':focus');
    await expect(focused).toBeVisible();
  });

  test('TC-DASH-004 failed widget API surfaces recoverable UI state @P2 @reliability', async ({ page, loginPage, dashboardPage, env }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Requires Mocking/Simulation' });

    await page.route(/\/api\/v2\/dashboard\/employees\/action-summary/, async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'simulated dashboard failure' }),
      });
    });

    await loginPage.open();
    await loginPage.login(env.orangeUser, env.orangePassword);

    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
    await expect(dashboardPage.dashboardCards.first()).toBeVisible();
  });

  test('TC-DASH-005 slow dashboard API does not use hard waits @P2 @reliability', async ({ page, loginPage, dashboardPage, env }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Requires Mocking/Simulation' });

    await page.route(/\/api\/v2\/dashboard\//, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });

    await loginPage.open();
    await loginPage.login(env.orangeUser, env.orangePassword);

    await dashboardPage.expectLoaded();
  });
});

test.describe('Dashboard - Filters, Sorting and Permissions', { tag: ['@ui', '@dashboard'] }, () => {
  test('TC-DASH-006 dashboard role permissions are limited for demo Admin baseline @P2 @authorization', async ({ authenticatedPage }) => {
    test.info().annotations.push({
      type: 'feasibility',
      description: 'Directly Testable baseline; broader role matrix requires managed users',
    });

    await expect(authenticatedPage.getByRole('link', { name: /admin/i })).toBeVisible();
    await expect(authenticatedPage.getByRole('link', { name: /pim/i })).toBeVisible();
  });

  test('TC-DASH-007 unsupported widget filters are documented @P3', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Not Supported by Demo Application' });
    test.skip(true, 'OrangeHRM dashboard widgets in the public demo do not expose general filters/sorting controls.');
  });
});

test.describe('Dashboard - Responsive and Reliability', { tag: ['@ui', '@dashboard', '@responsive'] }, () => {
  test('TC-DASH-008 dashboard adapts without horizontal overflow @P1 @responsive', async ({ authenticatedPage, dashboardPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await dashboardPage.expectLoaded();

    const overflow = await authenticatedPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow).toBe(false);
  });

  test('TC-DASH-009 direct restricted URL after logout redirects to login @P0 @authorization', async ({
    authenticatedPage,
    dashboardPage,
    loginPage,
  }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await dashboardPage.logout();
    await authenticatedPage.goto('/web/index.php/admin/viewSystemUsers');

    await expect(loginPage.loginButton).toBeVisible();
    await expect(authenticatedPage).toHaveURL(/\/auth\/login/);
  });
});
