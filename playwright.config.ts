import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for Jira Filters automation
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  reporter: [
    ['html'],
    ['list']
  ],
  use: {
    baseURL: process.env.JIRA_BASE_URL || 'https://shafaque2026.atlassian.net',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 30000,
    navigationTimeout: 30000,
  },

  projects: [
    {
      // name: 'Chromium',
      // use: { ...devices['Desktop Chrome'] },
      // storageState: 'playwright/.auth/storageState.json',
    },
    // {
    //   name: 'Firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
