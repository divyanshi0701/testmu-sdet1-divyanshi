# AI Usage Log

## Codex / GPT-5 Coding Agent

- Task helped with: Interpreted the assignment requirements and generated the Playwright automation framework.
- Produced: Page Object Model files, fixtures, API client, schema validator, UI specs, API specs, LLM failure explainer integration, documentation, and submission notes.

## OpenAI Documentation Lookup

- Task helped with: Verified the current OpenAI Responses API integration shape for a real LLM API call.
- Produced: Implementation direction for `POST https://api.openai.com/v1/responses` with `model` and `input` fields in `utils/llm/FailureExplainer.js`.

## Playwright Test Runner

- Task helped with: Validated test discovery, API regression, UI regression, and Task 3 sample failure behavior.
- Produced: Playwright HTML/JSON reports, traces, test-results artifacts, and the `llm-failure-explanation` attachment for the intentional sample failure.

## LLM Failure Explainer Implementation

- Task helped with: Integrated an LLM into the actual test failure lifecycle rather than as a standalone chatbot.
- Produced: `utils/llm/FailureExplainer.js`, fixture wiring in `fixtures/testFixtures.js`, API exchange capture in `utils/api/ReqresClient.js`, and sample failure test `tests/llm/llm-failure-sample.spec.js`.

## Failure Artifact Review

- Task helped with: Reviewed `test-results` and Playwright JSON output to identify why tests failed.
- Produced: Fixes for ReqRes API key loading, OrangeHRM navigation retries, dashboard locator stability, forgot-password navigation handling, public-demo-aware assertions, and worker/timeouts for reliable public demo execution.

## Documentation Generation

- Task helped with: Prepared submission-ready documentation.
- Produced: `README.md`, `prompts.md`, `docs/automation-test-plan.md`, `docs/llm-failure-explainer.md`, `docs/llm-sample-output.md`, and this `ai-usage-log.md`.

## Notes

- The LLM integration code is real and makes an OpenAI API call when `OPENAI_API_KEY` is configured.
- The local environment used for verification had no real OpenAI key, so the sample attachment showed the missing-key message instead of an OpenAI-generated explanation.
- No mocked LLM response was used in the framework code.
