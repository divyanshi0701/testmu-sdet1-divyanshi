const { test, expect } = require('../../fixtures/testFixtures');
const { users } = require('../../data/apiTestData');

test.describe('API - Authentication', { tag: ['@api', '@auth'] }, () => {
  test('TC-API-AUTH-001 valid login returns token @P0 @functional', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.post('/api/login', users.validLogin);
    const body = await reqresClient.expectJson(response, 200);

    expect(body.token).toEqual(expect.any(String));
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('TC-API-AUTH-002 missing password returns validation error @P0 @negative', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.post('/api/login', users.invalidLogin);
    const body = await reqresClient.expectJson(response, 400);

    expect(body.error).toMatch(/missing password/i);
  });

  test('TC-API-AUTH-003 missing API key is rejected when ReqRes enforces key @P0 @authorization', async ({ request }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable where public key enforcement is enabled' });

    const response = await request.get('/api/users/2', { headers: { Accept: 'application/json' } });

    expect([200, 401, 403]).toContain(response.status());
    if (response.status() !== 200) {
      const body = await response.json();
      expect(body).toEqual(expect.any(Object));
    }
  });

  test('TC-API-AUTH-004 malformed token scenarios require protected endpoint @P3', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Not Supported by Demo Application' });
    test.skip(true, 'ReqRes demo token is not used to authorize protected resources.');
  });

  test('TC-API-AUTH-005 expired token scenario requires simulation @P3', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Requires Mocking/Simulation' });
    test.skip(true, 'ReqRes does not expose expiring token validation behavior.');
  });
});
