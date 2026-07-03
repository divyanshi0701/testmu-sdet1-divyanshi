# Automation Test Plan

## Test Coverage Summary

This suite automates OrangeHRM UI and ReqRes REST API coverage using Playwright JavaScript with page objects, fixtures, externalized test data, API client helpers, schema assertions, cross-browser projects, mobile viewport coverage, reporting, traces, screenshots, and videos on failure.

## Assumptions and Demo Limitations

- OrangeHRM demo credentials default to `Admin` / `admin123` and can be overridden in `.env.test`.
- ReqRes requires `x-api-key`; the default public key is configured as `REQRES_API_KEY=reqres-free-v1`.
- OrangeHRM dashboard role matrix, brute-force lockout, controllable session expiry, and real dashboard data states are not fully exposed by the public demo.
- ReqRes write operations are simulated and not persisted for later reads.
- ReqRes does not provide deterministic 429, 409, 422, 5xx, expired-token, or protected-token authorization behavior; these are covered by skips or mock-ready tests.

## Test Data Requirements

- UI credentials in `data/uiTestData.js` and `.env.test`.
- Login negative/security payloads externalized in `data/uiTestData.js`.
- API CRUD and invalid payloads externalized in `data/apiTestData.js`.
- Environment-specific URLs and thresholds in `config/env.js`.

## Coverage Matrix

| Module | Functional | Negative | Security | Authorization | Session | Validation | Contract/Schema | Responsive | Performance | Reliability |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Login | Yes | Yes | Yes | Yes | Yes | Yes | N/A | N/A | N/A | Yes |
| Forgot Password | Yes | Yes | N/A | N/A | N/A | Yes | N/A | N/A | N/A | N/A |
| Dashboard | Yes | Simulated | N/A | Baseline | N/A | N/A | N/A | Yes | Yes | Simulated |
| ReqRes Auth | Yes | Yes | N/A | Limited | N/A | Yes | Yes | N/A | N/A | N/A |
| ReqRes CRUD | Yes | Yes | N/A | N/A | N/A | Limited | Yes | N/A | N/A | N/A |
| ReqRes Errors | Limited | Yes | N/A | N/A | N/A | Limited | Yes | N/A | N/A | Simulated |
| ReqRes Rate Limit | Limited | N/A | N/A | N/A | N/A | N/A | Simulated | N/A | N/A | Yes |

## Suite Groups

- Login - Positive and Negative: `tests/ui/login.spec.js`
- Login - Forgot Password: `tests/ui/forgot-password.spec.js`
- Login - Session and Security: `tests/ui/session-security.spec.js`
- Dashboard - Widgets, Data, Filters, Permissions, Responsive, Reliability: `tests/ui/dashboard.spec.js`
- API - Authentication: `tests/api/authentication.spec.js`
- API - CRUD: `tests/api/crud.spec.js`
- API - Negative and Error Handling: `tests/api/negative-error-handling.spec.js`
- API - Rate Limiting: `tests/api/rate-limiting.spec.js`
- API - Schema and Contract Validation: `tests/api/schema-contract.spec.js`

Each unsupported or simulation-only scenario is annotated inside the Playwright test metadata as `Directly Testable`, `Requires Mocking/Simulation`, or `Not Supported by Demo Application`.
