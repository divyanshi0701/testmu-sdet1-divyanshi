# Task 3 Sample Output

## Sample Command

npm.cmd run test:llm-sample

## Purpose

The sample test intentionally fails by calling:

GET https://reqres.in/api/users/2

The endpoint returns `200`, while the test intentionally expects `500`. This produces a real Playwright failure and triggers the LLM Failure Explainer fixture.

## Actual Local Report Attachment

The current local environment does not contain a real `OPENAI_API_KEY`; `.env.test` still contains the placeholder. Because of that, the test report attachment was created with this content:

# LLM Failure Explanation

LLM Failure Explainer was not executed because OPENAI_API_KEY is missing or still set to the placeholder value.

This verifies that the failure lifecycle and report attachment work.

## Expected Attachment With Real OpenAI Key

With a real `OPENAI_API_KEY`, the same failing sample test sends the captured API exchange to:
POST https://api.openai.com/v1/responses

Expected response shape:

# LLM Failure Explanation

The test expected the ReqRes /api/users/2 call to return HTTP 500, but the captured API exchange shows the endpoint returned HTTP 200 with a valid user payload. The failure is in the test expectation, not in the API response.

Suggested fix: change the expected status to 200 for the happy-path single-user test, or mock a 500 response if the scenario is intended to validate server-error handling.

## Where It Appears

Open the Playwright HTML report and inspect the failed `TC-LLM-001` test. The attachment name is:
llm-failure-explanation
