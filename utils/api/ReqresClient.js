const { expect } = require('@playwright/test');
const { env } = require('../../config/env');

class ReqresClient {
  constructor(request) {
    this.request = request;
    this.defaultHeaders = {
      'x-api-key': env.reqresApiKey,
      Accept: 'application/json',
    };
  }

  async get(path, options = {}) {
    return this.request.get(path, this.withHeaders(options));
  }

  async post(path, data, options = {}) {
    return this.request.post(path, this.withHeaders({ ...options, data }));
  }

  async put(path, data, options = {}) {
    return this.request.put(path, this.withHeaders({ ...options, data }));
  }

  async patch(path, data, options = {}) {
    return this.request.patch(path, this.withHeaders({ ...options, data }));
  }

  async delete(path, options = {}) {
    return this.request.delete(path, this.withHeaders(options));
  }

  withHeaders(options = {}) {
    return {
      ...options,
      headers: {
        ...this.defaultHeaders,
        ...(options.headers || {}),
      },
    };
  }

  async expectJson(response, expectedStatus) {
    expect(response.status()).toBe(expectedStatus);
    expect(response.headers()['content-type']).toContain('application/json');
    return response.json();
  }

  async timed(action) {
    const start = Date.now();
    const response = await action();
    return { response, duration: Date.now() - start };
  }
}

module.exports = { ReqresClient };
