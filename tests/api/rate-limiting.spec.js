const { test, expect } = require('../../fixtures/testFixtures');

test.describe('API - Rate Limiting', { tag: ['@api', '@rate-limit'] }, () => {
  test('TC-API-RATE-001 normal repeated requests remain stable @P1 @reliability', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const responses = await Promise.all(Array.from({ length: 5 }, () => reqresClient.get('/api/users/2')));

    for (const response of responses) {
      expect(response.status()).toBe(200);
    }
  });

  test('TC-API-RATE-002 public 429 behavior is not deterministic @P3', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Not Supported by Demo Application' });
    test.skip(true, 'Public ReqRes rate limits are not deterministic enough for CI assertions.');
  });

  test('TC-API-RATE-003 429 contract can be simulated with Playwright route mocks @P2', async ({ page }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Requires Mocking/Simulation' });

    await page.route('**/api/users/2', async (route) => {
      await route.fulfill({
        status: 429,
        headers: {
          'access-control-allow-origin': '*',
          'access-control-expose-headers': 'retry-after',
          'content-type': 'application/json',
          'retry-after': '60',
        },
        body: JSON.stringify({ error: 'Too many requests' }),
      });
    });

    const response = await page.evaluate(async () => {
      const result = await fetch('https://reqres.in/api/users/2');
      return {
        status: result.status,
        retryAfter: result.headers.get('retry-after'),
        body: await result.json(),
      };
    });

    expect(response.status).toBe(429);
    expect(response.retryAfter).toBe('60');
    expect(response.body.error).toBe('Too many requests');
  });
});
