const { isPlaceholder, loadProjectEnv } = require('./loadEnv');

loadProjectEnv();

function cleanUrl(value, fallback) {
  return (value || fallback).trim().replace(/\/+$/, '');
}

const env = {
  uiBaseUrl: cleanUrl(process.env.UI_BASE_URL, 'https://opensource-demo.orangehrmlive.com'),
  apiBaseUrl: cleanUrl(process.env.API_BASE_URL, 'https://reqres.in'),
  reqresApiKey: process.env.REQRES_API_KEY || 'your_api_key_here',
  orangeUser: process.env.ORANGE_USER || 'Admin',
  orangePassword: process.env.ORANGE_PASSWORD || 'admin123',
  maxUiLoadMs: Number(process.env.MAX_UI_LOAD_MS || 30_000),
  maxApiResponseMs: Number(process.env.MAX_API_RESPONSE_MS || 2_500),
  openAiApiKey: isPlaceholder(process.env.OPENAI_API_KEY) ? '' : process.env.OPENAI_API_KEY,
  openAiModel: process.env.OPENAI_MODEL || 'gpt-5-mini',
  llmFailureExplainerEnabled: process.env.LLM_FAILURE_EXPLAINER_ENABLED !== 'false',
};

module.exports = { env };
