const { test, expect } = require('../../fixtures/testFixtures');
const { users } = require('../../data/apiTestData');

test.describe('API - CRUD', { tag: ['@api', '@crud'] }, () => {
  test('TC-API-CRUD-001 get paged user collection @P0 @contract', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users?page=2');
    const body = await reqresClient.expectJson(response, 200);

    expect(body.page).toBe(2);
    expect(body.data).toEqual(expect.any(Array));
    expect(body.data.length).toBeGreaterThan(0);
  });

  test('TC-API-CRUD-002 get single user @P0 @functional', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.get('/api/users/2');
    const body = await reqresClient.expectJson(response, 200);

    expect(body.data.id).toBe(2);
    expect(body.data.email).toMatch(/@reqres\.in$/);
  });

  test('TC-API-CRUD-003 create user @P0 @functional', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.post('/api/users', users.createdUser);
    const body = await reqresClient.expectJson(response, 201);

    expect(body).toMatchObject(users.createdUser);
    expect(body.id).toEqual(expect.any(String));
    expect(body.createdAt).toEqual(expect.any(String));
  });

  test('TC-API-CRUD-004 full update user @P0 @functional', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.put('/api/users/2', users.updatedUser);
    const body = await reqresClient.expectJson(response, 200);

    expect(body).toMatchObject(users.updatedUser);
    expect(body.updatedAt).toEqual(expect.any(String));
  });

  test('TC-API-CRUD-005 partial update user @P0 @functional', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.patch('/api/users/2', users.patchedUser);
    const body = await reqresClient.expectJson(response, 200);

    expect(body).toMatchObject(users.patchedUser);
    expect(body.updatedAt).toEqual(expect.any(String));
  });

  test('TC-API-CRUD-006 delete user returns no content @P0 @functional', async ({ reqresClient }) => {
    test.info().annotations.push({ type: 'feasibility', description: 'Directly Testable' });

    const response = await reqresClient.delete('/api/users/2');

    expect(response.status()).toBe(204);
    expect(await response.text()).toBe('');
  });

  test('TC-API-CRUD-007 created resource persistence is not supported @P3', async () => {
    test.info().annotations.push({ type: 'feasibility', description: 'Not Supported by Demo Application' });
    test.skip(true, 'ReqRes simulates writes and does not persist created resources for follow-up reads.');
  });
});
