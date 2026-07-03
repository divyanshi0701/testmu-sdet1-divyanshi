# Prompt

### Prompt 01 - Original Generation Prompt
Act as a Senior SDET with 10+ years of experience in Playwright with JavaScript, specializing in clean, scalable UI and REST API automation.

Your task is to analyze the applications below and generate comprehensive, automation-ready test cases—not framework code or mentoring content.

UI Application: OrangeHRM Demo
https://opensource-demo.orangehrmlive.com/

API Application: ReqRes
https://reqres.in/

==================================================
OBJECTIVE
==================================================

Generate production-quality test cases covering positive, negative, functional, validation, security, authorization, session, responsive, reliability, performance, API contract, schema, and edge-case testing.

Design test cases with clean automation in mind, including reusable Page Objects/components, fixtures, API helpers/clients, authentication handling, environment configuration, externalized and dynamic test data, stable accessibility-first locators, Playwright auto-waiting, network interception/mocking, parallel execution, cross-browser testing, logging, reporting, trace/screenshots/videos on failure, CI/CD readiness, sensible retries, and flaky-test prevention.

==================================================
MODULES TO COVER
==================================================

1. LOGIN

Cover:
- Valid and invalid credentials
- Empty username/password and both empty
- Leading/trailing spaces, case sensitivity, special characters
- Keyboard submission and repeated login attempts
- Forgot password: navigation, valid/invalid/empty username, cancel/reset flow, success/error messages
- Session expiry, logout, refresh, browser back after logout
- Protected URL access before login and after logout
- Multi-tab session consistency
- Invalid/expired session handling
- Brute-force lockout, if supported
- SQL injection and XSS input validation
- Authentication bypass attempts
- Sensitive information exposure and observable cookie/session security

2. DASHBOARD

Cover:
- Widget visibility, loading, titles, count and loading indicators
- Data accuracy and UI/API consistency where feasible
- Refresh, empty, zero-data, large-data and stale-data behavior
- Failed/slow API and network behavior
- Individual and combined filters
- Valid/invalid filter values
- Ascending/descending sorting
- Reset and persistence of filters
- No-result scenarios
- Role/permission-based widget and data visibility
- Restricted actions and direct URL authorization
- Desktop, tablet and mobile layouts
- Alignment, overflow, truncation, navigation and scrolling
- Dashboard load time, recovery, retry behavior and concurrent widget loading

3. REST API - REQRES

Authentication:
- Valid, invalid, missing and malformed token/header scenarios
- Expired token where supported
- Unauthorized access

CRUD:
- GET collection and single resource
- POST create
- PUT full update
- PATCH partial update
- DELETE
- Validate actual API behavior after operations

Negative and Error Handling:
- Invalid endpoint, method and resource ID
- Missing fields, null values and empty payload
- Malformed JSON and invalid data types
- Boundary and oversized values
- Unsupported Content-Type
- Validate applicable 400, 401, 403, 404, 405, 409, 422, 429 and 5xx behavior

Rate Limiting:
- Requests within limits
- Rapid repeated requests
- 429 behavior and rate-limit headers, if supported
- Recovery after rate-limit window

Schema, Contract and Response Validation:
- JSON schema validation
- Required/optional fields
- Data types and nullability
- Nested objects and arrays
- Unexpected fields
- Contract consistency
- Status code, headers, Content-Type and response body
- Response time
- Mandatory fields and field values
- Pagination metadata
- Error response structure

IMPORTANT:
Do not assume every scenario or HTTP status is supported by the public demo APIs. Mark each relevant case as:
- Directly Testable
- Requires Mocking/Simulation
- Not Supported by Demo Application

==================================================
TEST CASE FORMAT
==================================================

For every test case provide:

- Test Case ID
- Module
- Test Scenario
- Test Case Title
- Priority: P0 / P1 / P2 / P3
- Test Type
- Preconditions
- Test Data
- Detailed Test Steps
- Expected Result
- Automation Feasibility
- Automation Notes
- Tags

Test types may include:
Functional, Negative, Security, Authorization, Session, Validation, Contract, Schema, Responsive, Performance, Reliability and Edge Case.

==================================================
TEST DESIGN RULES
==================================================

Ensure that all generated test cases are:

- Specific, executable and measurable
- Independent and atomic
- Suitable for AAA (Arrange, Act, Assert)
- Free from duplicate or vague scenarios
- Parallel-execution safe
- Based on externalized/dynamic test data where appropriate
- Suitable for stable Playwright JavaScript automation

Prefer accessibility-first locators and Playwright auto-waiting. Avoid brittle selectors, hardcoded waits and unnecessary retries.

Use mocking/network interception for scenarios such as controlled 4xx/5xx failures, slow responses, unavailable services and unsupported rate-limit behavior when the real demo application cannot reliably produce them.

==================================================
OUTPUT FORMAT
==================================================

First provide:
1. Test Coverage Summary
2. Assumptions and Demo Application Limitations
3. Test Data Requirements
4. Coverage Matrix by Module and Test Type

Then provide detailed test cases grouped as:

1. Login - Positive & Negative
2. Login - Forgot Password
3. Login - Session & Security
4. Dashboard - Widgets & Data
5. Dashboard - Filters, Sorting & Permissions
6. Dashboard - Responsive & Reliability
7. API - Authentication
8. API - CRUD
9. API - Negative & Error Handling
10. API - Rate Limiting
11. API - Schema & Contract Validation

The final output should resemble a professional automation test suite and test plan prepared by a Senior SDET, with complete coverage while avoiding unnecessary explanation or repetition.


## What Did Not Work First Time and What Changed

# Login

The initial login implementation assumed case-sensitive authentication, but the OrangeHRM demo accepted lowercase usernames, so the test was updated to reflect the application's actual behavior. Login page loading was also intermittent on the public demo, requiring retryable navigation and an explicit wait for the username field. Forgot Password validation was revised to verify the password reset request instead of relying on inconsistent page navigation. Session and authorization tests were stabilized by increasing UI timeouts and reducing parallel workers.

# Dashboard

Dashboard tests initially failed due to an accessibility role-based header locator that behaved inconsistently across browsers, particularly Firefox. The locator was replaced with OrangeHRM's breadcrumb header for more reliable page readiness validation. Performance assertions were also updated to use a configurable MAX_UI_LOAD_MS threshold to account for variable response times on the public demo. Widget and session-based validations remained unchanged.

# REST API

API authentication initially failed because a machine-level REQRES_API_KEY overrode the project configuration; this was resolved by loading .env.test with override: true. CRUD and schema tests passed after the environment issue was fixed, while persistence checks were marked unsupported because ReqRes simulates resource creation. Negative and rate-limiting scenarios were updated to reflect actual demo behavior, with unsupported or non-deterministic cases handled through mocking and clearly documented.