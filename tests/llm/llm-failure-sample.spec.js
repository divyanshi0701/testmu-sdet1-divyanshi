const { test, expect } = require('../../fixtures/testFixtures');

test.describe('LLM Failure Explainer sample', () => {
  test.skip(process.env.RUN_LLM_SAMPLE !== 'true', 'Set RUN_LLM_SAMPLE=true to generate a sample LLM report attachment.');

  test('TC-LLM-001 sample API failure attaches LLM explanation @llm @sample', async ({ reqresClient }) => {
    const response = await reqresClient.get('/api/users/2');

    await expect(response.status()).toBe(500);
  });
});
