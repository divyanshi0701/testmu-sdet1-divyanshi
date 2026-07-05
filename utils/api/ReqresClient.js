const { expect } = require('@playwright/test');
const { env } = require('../../config/env');

class ReqresClient {
  constructor(request) {
    this.request = request;
    this.lastExchange = null;
    this.defaultHeaders = {
      'x-api-key': env.reqresApiKey,
      Accept: 'application/json',
    };
  }

  async get(path, options = {}) {
    return this.send('GET', path, undefined, options);
  }

  async post(path, data, options = {}) {
    return this.send('POST', path, data, options);
  }

  async put(path, data, options = {}) {
    return this.send('PUT', path, data, options);
  }

  async patch(path, data, options = {}) {
    return this.send('PATCH', path, data, options);
  }

  async delete(path, options = {}) {
    return this.send('DELETE', path, undefined, options);
  }

  async send(method, path, data, options = {}) {
    const requestOptions = data === undefined ? this.withHeaders(options) : this.withHeaders({ ...options, data });
    try {
      const response = await this.request[method.toLowerCase()](path, requestOptions);
      this.lastExchange = {
        method,
        path,
        requestBody: data,
        status: response.status(),
        headers: response.headers(),
        responsePreview: await response.text().catch((error) => `Unable to read response body: ${error.message}`),
      };
      return response;
    } catch (error) {
      this.lastExchange = {
        method,
        path,
        requestBody: data,
        transportError: error.message,
      };
      throw error;
    }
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
