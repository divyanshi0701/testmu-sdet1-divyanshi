const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env.test'), override: true, quiet: true });

function cleanUrl(value, fallback) {
  return (value || fallback).trim().replace(/\/+$/, '');
}

const env = {
  uiBaseUrl: cleanUrl(process.env.UI_BASE_URL, 'https://opensource-demo.orangehrmlive.com'),
  apiBaseUrl: cleanUrl(process.env.API_BASE_URL, 'https://reqres.in'),
  reqresApiKey: process.env.REQRES_API_KEY || 'reqres-free-v1',
  orangeUser: process.env.ORANGE_USER || 'Admin',
  orangePassword: process.env.ORANGE_PASSWORD || 'admin123',
  maxUiLoadMs: Number(process.env.MAX_UI_LOAD_MS || 30_000),
  maxApiResponseMs: Number(process.env.MAX_API_RESPONSE_MS || 2_500),
};

module.exports = { env };
