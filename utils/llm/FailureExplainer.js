const { env } = require('../../config/env');

const MAX_CONTEXT_CHARS = 12_000;

function truncate(value, limit = MAX_CONTEXT_CHARS) {
  const text = String(value || '');
  return text.length > limit ? `${text.slice(0, limit)}\n...[truncated ${text.length - limit} chars]` : text;
}

function extractResponseText(payload) {
  if (payload.output_text) {
    return payload.output_text;
  }

  const parts = [];
  for (const item of payload.output || []) {
    for (const content of item.content || []) {
      if (content.type === 'output_text' && content.text) {
        parts.push(content.text);
      }
    }
  }
  return parts.join('\n').trim();
}

async function callOpenAiFailureExplainer({ title, projectName, errorSummary, state }) {
  if (!env.llmFailureExplainerEnabled) {
    return 'LLM Failure Explainer disabled by LLM_FAILURE_EXPLAINER_ENABLED=false.';
  }

  if (!env.openAiApiKey) {
    return 'LLM Failure Explainer was not executed because OPENAI_API_KEY is missing or still set to the placeholder value.';
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${env.openAiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: env.openAiModel,
        input: [
          {
            role: 'developer',
            content:
              'You are a senior SDET. Explain why the Playwright test likely failed and suggest one practical fix. Be concise, specific, and avoid speculation beyond the provided state.',
          },
          {
            role: 'user',
            content: truncate(
              JSON.stringify(
                {
                  test: title,
                  project: projectName,
                  errorSummary,
                  capturedState: state,
                },
                null,
                2,
              ),
            ),
          },
        ],
      }),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      return `LLM Failure Explainer API call failed with ${response.status}: ${truncate(JSON.stringify(payload), 2_000)}`;
    }

    return extractResponseText(payload) || 'LLM Failure Explainer returned an empty response.';
  } catch (error) {
    return `LLM Failure Explainer API call failed before completion: ${error.message}`;
  } finally {
    clearTimeout(timeout);
  }
}

async function attachFailureExplanation(testInfo, state) {
  if (testInfo.status === testInfo.expectedStatus) {
    return;
  }

  /** Why Option A (Failure Explainer)?
 I selected the Failure Explainer because it provides immediate value by reducing debugging time. Instead of manually analyzing screenshots,stack traces, or API responses, the LLM summarizes the failure,identifies the probable root cause, and suggests possible fixes. Compared to the other options, this feature integrates seamlessly into existing Playwright workflows without changing the test creation process, making it practical, reusable, and highly beneficial for CI/CD pipelines and day-to-day automation maintenance.
 */
  const explanation = await callOpenAiFailureExplainer({
    title: testInfo.title,
    projectName: testInfo.project.name,
    errorSummary: testInfo.errors.map((error) => error.message).join('\n\n'),
    state,
  });

  await testInfo.attach('llm-failure-explanation', {
    body: Buffer.from(`# LLM Failure Explanation\n\n${explanation}\n`, 'utf8'),
    contentType: 'text/markdown',
  });
}

module.exports = {
  attachFailureExplanation,
  truncate,
};
