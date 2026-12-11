import { defineConfig } from '@playwright/test';

const browserChannel = process.env.PLAYWRIGHT_CHANNEL === 'msedge' ? 'msedge' : undefined;
const browserName = browserChannel === 'msedge' ? 'Microsoft Edge' : 'Playwright Chromium';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        environmentInfo: {
          Browser: browserName,
          Node: process.version,
          Platform: `${process.platform} ${process.arch}`,
        },
      },
    ],
  ],
  timeout: 30_000,
  expect: {
    timeout: 7_000,
  },
  use: {
    baseURL: 'https://testautomationpractice.blogspot.com',
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ...(browserChannel ? { channel: browserChannel } : {}),
  },
});
