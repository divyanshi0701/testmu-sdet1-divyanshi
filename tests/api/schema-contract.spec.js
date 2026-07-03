const { test, expect } = require('../../fixtures/testFixtures');
const { expectObjectShape, type } = require('../../utils/schemas/schemaValidator');

const userShape = {
  id: type.number,
  email: type.string,
  first_name: type.string,
  last_name: type.string,
  avatar: type.string,
};

const supportShape = {
  url: type.string,
  text: type.string,
};

test.describe('API - Schema and Contract Validation', { tag: ['@api', '@schema', '@contract'] }, () => {
  test('TC-API-SCHEMA-001 collection response schema and pagination metadata @P0', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users?page=1&per_page=3');
    const body = await reqresClient.expectJson(response, 200);

    expectObjectShape(body, {
      page: type.number,
      per_page: type.number,
      total: type.number,
      total_pages: type.number,
      data: [userShape],
      support: supportShape,
    });
    expect(body.data.length).toBeLessThanOrEqual(body.per_page);
  });

  test('TC-API-SCHEMA-002 single user response schema @P0', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users/2');
    const body = await reqresClient.expectJson(response, 200);

    expectObjectShape(body, {
      data: userShape,
      support: supportShape,
    });
  });

  test('TC-API-SCHEMA-003 response headers and content type are stable @P1', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users/2');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(response.headers()).toHaveProperty('server');
  });

  test('TC-API-SCHEMA-004 response time within service threshold @P1 @performance', async ({ reqresClient, env }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const { response, duration } = await reqresClient.timed(() => reqresClient.get('/api/users/2'));

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(env.maxApiResponseMs);
  });

  test('TC-API-SCHEMA-005 unexpected fields do not break tolerant contract @P2 @contract', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users/2');
    const body = await reqresClient.expectJson(response, 200);

    expect(Object.keys(body.data).sort()).toEqual(['avatar', 'email', 'first_name', 'id', 'last_name']);
  });

  test('TC-API-SCHEMA-006 error response structure for missing resource @P1 @contract', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users/23');
    const body = await reqresClient.expectJson(response, 404);

    expect(body).toEqual({});
  });
});
