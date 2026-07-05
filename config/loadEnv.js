const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const PLACEHOLDER_VALUES = new Set(['', 'your_api_key_here', 'changeme', 'replace_me']);

function isPlaceholder(value) {
  return PLACEHOLDER_VALUES.has(String(value || '').trim().toLowerCase());
}

function loadProjectEnv(fileName = '.env.test') {
  const envPath = path.resolve(process.cwd(), fileName);
  if (!fs.existsSync(envPath)) {
    return;
  }

  const parsed = dotenv.parse(fs.readFileSync(envPath));

  for (const [key, value] of Object.entries(parsed)) {
    if (key === 'OPENAI_API_KEY' && isPlaceholder(value) && !isPlaceholder(process.env.OPENAI_API_KEY)) {
      continue;
    }
    process.env[key] = value;
  }
}

module.exports = {
  isPlaceholder,
  loadProjectEnv,
};
