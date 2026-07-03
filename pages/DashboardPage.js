const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.header = page.locator('.oxd-topbar-header-breadcrumb h6').filter({ hasText: 'Dashboard' });
    this.userMenu = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.getByRole('menuitem', { name: /logout/i });
    this.sideNav = page.locator('.oxd-sidepanel');
    this.dashboardCards = page.locator('.orangehrm-dashboard-widget');
    this.quickLaunchWidget = page.getByText(/quick launch/i);
    this.buzzLatestPostsWidget = page.getByText(/buzz latest posts/i);
  }

  async expectLoaded() {
    await expect(this.header).toBeVisible();
    await expect(this.dashboardCards.first()).toBeVisible();
  }

  async logout() {
    await this.userMenu.click();
    await this.logoutLink.click();
    await expect(this.page).toHaveURL(/\/auth\/login/);
  }

  async visibleWidgetTitles() {
    return this.page.locator('.orangehrm-dashboard-widget-name').allTextContents();
  }
}

module.exports = { DashboardPage };
