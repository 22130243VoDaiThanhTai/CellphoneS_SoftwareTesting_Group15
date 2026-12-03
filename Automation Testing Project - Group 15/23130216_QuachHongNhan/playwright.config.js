const path = require('node:path');
const { defineConfig } = require('@playwright/test');

process.env.GROUP15_RUN_ID ||= `final-${Date.now()}`;
const runId = process.env.GROUP15_RUN_ID;
if (!/^[A-Za-z0-9_-]+$/.test(runId)) throw new Error('Invalid run ID');

const reportRunDir = path.resolve(
  __dirname,
  '../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs',
  runId
);
const evidenceRunDir = path.resolve(
  __dirname,
  '../../Envidence - Group15/23130216_QuachHongNhan/Integration/runs',
  runId
);

process.env.GROUP15_EVIDENCE_DIR = evidenceRunDir;
process.env.GROUP15_BLOCK_FILE = path.join(reportRunDir, 'logs', 'website-blocked.json');

const listing = process.argv.includes('--list');

module.exports = defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.{js,cjs,mjs}',
  timeout: 45000,
  expect: { timeout: 8000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  outputDir: path.join(evidenceRunDir, 'artifacts'),
  reporter: listing
    ? [['list']]
    : [
        ['list'],
        ['html', { outputFolder: path.join(reportRunDir, 'report'), open: 'never' }],
        ['json', { outputFile: path.join(reportRunDir, 'results.json') }],
        [
          path.join(__dirname, 'support/summary-reporter.cjs'),
          { reportDir: path.join(reportRunDir, 'report'), runId },
        ],
      ],
  use: {
    baseURL: 'https://cellphones.com.vn',
    browserName: 'chromium',
    ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}),
    headless: process.env.PW_HEADLESS === '1',
    launchOptions: { slowMo: process.env.PW_HEADLESS === '1' ? 0 : 250 },
    viewport: { width: 1280, height: 800 },
    locale: 'vi-VN',
    actionTimeout: 20000,
    navigationTimeout: 30000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video:
      process.env.RECORD_DEMO === '1'
        ? { mode: 'on', size: { width: 1280, height: 800 } }
        : 'off',
  },
  projects: [
    { name: 'pc', testMatch: /Build PC\/.*\.spec\.(js|cjs|mjs)$/, timeout: 60000 },
    { name: 'sf', testMatch: /Sforum\/.*\.spec\.(js|cjs|mjs)$/, timeout: 45000 },
    { name: 'st', testMatch: /Store Locator\/.*\.spec\.(js|cjs|mjs)$/, timeout: 45000 },
  ],
});
