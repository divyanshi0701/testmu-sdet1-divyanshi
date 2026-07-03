class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '') {
    let lastError;

    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        await this.page.goto(path, { waitUntil: 'commit', timeout: 60_000 });
        return;
      } catch (error) {
        lastError = error;
        if (attempt < 3) {
          await this.page.waitForTimeout(attempt * 1_000);
        }
      }
    }

    throw lastError;
  }

  async pageLoadDuration(action) {
    const start = Date.now();
    await action();
    return Date.now() - start;
  }
}

module.exports = { BasePage };
