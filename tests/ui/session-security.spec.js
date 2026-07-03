const { test, expect } = require('../../fixtures/testFixtures');
const { validUser } = require('../../data/uiTestData');

test.describe('Login - Session and Authorization', { tag: ['@ui', '@session', '@authorization'] }, () => {
  test('TC-SESSION-001 protected URL redirects unauthenticated user @P0', async ({ page, loginPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await page.goto('/web/index.php/dashboard/index');

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC-SESSION-002 logout invalidates dashboard access through browser back @P0', async ({
    authenticatedPage,
    dashboardPage,
    loginPage,
  }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await dashboardPage.logout();
    await authenticatedPage.goBack();

    await expect(loginPage.loginButton).toBeVisible();
    await expect(authenticatedPage).toHaveURL(/\/auth\/login/);
  });

  test('TC-SESSION-003 refresh keeps active authenticated session @P1', async ({ authenticatedPage, dashboardPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await authenticatedPage.reload({ waitUntil: 'domcontentloaded' });

    await dashboardPage.expectLoaded();
  });

  test('TC-SESSION-004 multi-tab session consistency after logout @P1', async ({ page, context, loginPage, dashboardPage }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);
    await dashboardPage.expectLoaded();

    const secondTab = await context.newPage();
    await secondTab.goto('/web/index.php/dashboard/index');
    await expect(secondTab.getByRole('heading', { name: /dashboard/i })).toBeVisible();

    await dashboardPage.logout();
    await secondTab.reload({ waitUntil: 'domcontentloaded' });

    await expect(secondTab).toHaveURL(/\/auth\/login/);
    await page.close();
  });

  test('TC-SESSION-005 expired session handling requires server-side control @P2', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Requires Mocking/Simulation' });
    test.skip(true, 'Public demo does not expose controllable session expiry; cover with mocked 401 route in owned environments.');
  });

  test('TC-SESSION-006 cookie flags are observable @P2 @security', async ({ page, loginPage, dashboardPage, context }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    await loginPage.open();
    await loginPage.login(validUser.username, validUser.password);
    await dashboardPage.expectLoaded();

    const cookies = await context.cookies();
    const sessionCookies = cookies.filter((cookie) => /orangehrm|session/i.test(cookie.name));

    expect(sessionCookies.length).toBeGreaterThan(0);
    for (const cookie of sessionCookies) {
      expect(cookie.httpOnly, `${cookie.name} should be httpOnly`).toBe(true);
      expect(cookie.secure, `${cookie.name} should be secure`).toBe(true);
    }
  });
});
