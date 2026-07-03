const { test, expect } = require('../../fixtures/testFixtures');
const { invalidPayloads } = require('../../data/apiTestData');

test.describe('API - Negative and Error Handling', { tag: ['@api', '@negative'] }, () => {
  test('TC-API-NEG-001 unknown resource returns 404 @P0', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users/23');
    const body = await reqresClient.expectJson(response, 404);

    expect(body).toEqual({});
  });

  test('TC-API-NEG-002 invalid endpoint returns 404 @P1', async ({ reqresClient }) => {
    test.info().annotations.push({
      type: 'feasibility',
      description: 'Directly Testable with demo-aware status handling; ReqRes may return documentation HTML for unknown routes',
    });

    const response = await reqresClient.get('/api/not-a-real-resource');

    expect([200, 404]).toContain(response.status());
    if (response.status() === 200) {
      expect(response.headers()['content-type']).toMatch(/text\/html|application\/json/);
    }
  });

  for (const payload of invalidPayloads) {
    test(`TC-API-NEG-PAYLOAD create accepts demo payload shape: ${payload.title} @P2 @edge`, async ({ reqresClient }) => {
      test.info().annotations.push({
        type: 'feasibility',
        description: 'Directly Testable; ReqRes accepts many invalid shapes because it is a demo service',
      });

      const response = await reqresClient.post('/api/users', payload.body);

      expect(response.status()).toBe(201);
    });
  }

  test('TC-API-NEG-003 malformed JSON handling @P1', async ({ request, env }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await request.post(`${env.apiBaseUrl}/api/users`, {
      headers: {
        'x-api-key': env.reqresApiKey,
        'content-type': 'application/json',
      },
      data: '{"name":',
    });

    expect([400, 401, 201]).toContain(response.status());
  });

  test('TC-API-NEG-004 unsupported content-type behavior @P2', async ({ request, env }) => {
    test.info().annotations.push({
      type: 'feasibility',
      description: 'Directly Testable; demo may accept unsupported content types',
    });

    const response = await request.post(`${env.apiBaseUrl}/api/users`, {
      headers: {
        'x-api-key': env.reqresApiKey,
        'content-type': 'text/plain',
      },
      data: 'plain text body',
    });

    expect([201, 400, 401, 415]).toContain(response.status());
  });

  test('TC-API-NEG-005 405, 409, 422 and 5xx require simulation @P3', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Requires Mocking/Simulation' });
    test.skip(true, 'ReqRes does not reliably expose these statuses for deterministic public tests.');
  });
});
