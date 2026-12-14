const { defineConfig } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
process.env.LAB_PASSWORD ||= randomUUID();
const baseURL = 'http://127.0.0.1:8765';

module.exports = defineConfig({
  testDir: '.',
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL, browserName: 'chromium',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH } },
  webServer: {
    command: 'python server.py',
    url: baseURL + '/admin/login/',
    reuseExistingServer: false,
    stderr: 'ignore'
  }
});
