# OrangeHRM + ReqRes Playwright Automation Suite

This project contains UI and API automated tests built with Playwright JavaScript using page objects, fixtures, externalized data, API helpers, schema checks, reporting, and an LLM-powered failure explainer.

## What Is Included

- UI automation for OrangeHRM Demo.
- REST API automation for ReqRes.
- Page Object Model for UI flows.
- Shared Playwright fixtures for pages, authenticated sessions, API clients, and LLM failure analysis.
- API client wrapper for ReqRes.
- Schema/contract validation helpers.
- HTML, JSON, trace, screenshot, and video reporting.
- Task 3 LLM integration: real OpenAI Responses API call on test failure.

## Setup

Install dependencies:

powershell
npm install


Install Playwright browsers if needed:

powershell
npx playwright install


Configure `.env.test`:

UI_BASE_URL=https://opensource-demo.orangehrmlive.com/
API_BASE_URL=https://reqres.in/
REQRES_API_KEY=<reqres-api-key>
OPENAI_API_KEY=<your-openai-api-key>
OPENAI_MODEL=gpt-5-mini
LLM_FAILURE_EXPLAINER_ENABLED=true


## Run Tests

Run API tests:
npm.cmd run test:api


Run Chromium UI tests:
npm.cmd run test:ui


Run all UI browser projects:
npm.cmd run test:ui:all


List all tests:
npm.cmd test -- --list

Open the Playwright report:
npm.cmd run test:report

## Task 3: LLM Failure Explainer

I selected Option A, Failure Explainer.

The LLM integration is wired into the actual Playwright test lifecycle. When a test fails, the fixture captures the UI page state or the last API request/response, sends it to the OpenAI Responses API, and attaches the response to the Playwright report as:

llm-failure-explanation

Core files:
utils/llm/FailureExplainer.js
fixtures/testFixtures.js
utils/api/ReqresClient.js
tests/llm/llm-failure-sample.spec.js
docs/llm-failure-explainer.md
docs/llm-sample-output.md

Run the intentional sample failure:
npm.cmd run test:llm-sample

The sample test calls ReqRes, intentionally expects the wrong status code, and triggers the LLM explainer. With a real `OPENAI_API_KEY`, the report attachment contains the LLM's explanation and suggested fix.

## Sample LLM Output

See [docs/llm-sample-output.md](docs/llm-sample-output.md).

Observed local output without a real key:


# LLM Failure Explanation

LLM Failure Explainer was not executed because OPENAI_API_KEY is missing or still set to the placeholder value.


Expected output shape with a real key:

# LLM Failure Explanation

The test expected the ReqRes /api/users/2 call to return HTTP 500, but the captured API exchange shows the endpoint returned HTTP 200 with a valid user payload. The failure is in the test expectation, not in the API response.

Suggested fix: change the expected status to 200 for the happy-path single-user test, or mock a 500 response if the scenario is intended to validate server-error handling.

## Verification Performed

npm.cmd test -- --list
136 tests discovered

npm.cmd run test:api
25 passed, 5 skipped

npm.cmd run test:llm-sample
Intentional failure produced llm-failure-explanation attachment

The LLM sample requires a real `OPENAI_API_KEY` to complete the external OpenAI call. The code path is real and uses `POST https://api.openai.com/v1/responses`.


## What I Would Build Next With More Time

- Add a custom Playwright reporter that aggregates all LLM explanations into a single `llm-failure-summary.md`.
- Add redaction rules for sensitive values before sending context to the LLM.
- Add a CI job that runs the LLM sample only when `OPENAI_API_KEY` is available as a secret.
- Add richer API failure context, including request timing, retries, and correlation IDs.
- Add controlled OrangeHRM mocks for deterministic dashboard error, empty-state, and permission scenarios.
