const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true, // run tests in parallel
  retries: process.env.CI ? 2 : 0,

  expect: {
    timeout: 10_000, //I have increased it to 10 seconds to avoid flaky tests
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }], // -> playwright-report/
    ['allure-playwright'], // -> allure-results/
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: false,    //for My ease the headless is set to false, but for CI/CD it can be true as needed
    testIdAttribute: 'data-test', // SauceDemo uses data-test="..." on its elements
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  // Chrome only for now. To add more browsers later, uncomment the lines below.
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
