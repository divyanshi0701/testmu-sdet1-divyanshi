# LLM Failure Explainer

## Option Selected

I selected Option A, Failure Explainer.

This option is wired into the real Playwright failure lifecycle through fixtures. When a test fails, the framework captures either UI page state or the last API exchange, sends that context to the OpenAI Responses API, and attaches the plain-English explanation to the Playwright report as `llm-failure-explanation`.

## How It Works

- `utils/llm/FailureExplainer.js` performs the real OpenAI API call.
- `fixtures/testFixtures.js` calls the explainer after a failed UI or API test.
- UI failures send URL, title, and visible page text.
- API failures send the last request method/path, request body, response status, headers, and response preview.
- Normal passing tests do not call the LLM.

## Configuration

Set these values before running the sample:
OPENAI_API_KEY=<real key>
OPENAI_MODEL=gpt-5-mini
LLM_FAILURE_EXPLAINER_ENABLED=true

`.env.test` may contain `OPENAI_API_KEY=your_api_key_here` as a placeholder. The framework ignores that placeholder if a real `OPENAI_API_KEY` is already available in the shell environment.

## Run Sample
npm.cmd run test:llm-sample

The sample test intentionally fails against ReqRes by expecting a `500` response from a real `200` API call. Open the HTML report:

npm.cmd run test:report

In the failed test, expand the attachment named:
llm-failure-explanation

## Expected Sample Attachment Shape

With a real `OPENAI_API_KEY`, the attachment should contain an LLM-generated explanation similar to:

# LLM Failure Explanation

The test expected the ReqRes `/api/users/2` call to return HTTP 500, but the captured API exchange shows the endpoint returned HTTP 200 with a valid user payload. The failure is in the test expectation, not in the API response.

Suggested fix: change the expected status to 200 for the happy-path single-user test, or mock a 500 response if the scenario is intended to validate server-error handling.

In the current local run, `OPENAI_API_KEY` was still the placeholder value, so the Playwright report attachment was created with:

# LLM Failure Explanation

LLM Failure Explainer was not executed because OPENAI_API_KEY is missing or still set to the placeholder value.

## Verification

The LLM call is real and uses:

POST https://api.openai.com/v1/responses

The call is skipped only when:

- the test passed,
- `LLM_FAILURE_EXPLAINER_ENABLED=false`, or
- `OPENAI_API_KEY` is missing or still set to the placeholder value.
