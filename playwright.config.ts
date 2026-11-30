
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: false,

  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
    baseURL: 'https://playwrightlab.github.io',
    trace: 'on-first-retry',
    headless: false,
    viewport: null,

    launchOptions: {
      args: [
        '--start-maximized',
        '--force-device-scale-factor=0.75'
      ],
      slowMo: 1500,
    },
  },

  projects: [
    {
  name: 'chromium',
  use: {
    browserName: 'chromium',
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
      slowMo: 2000,
    },
  },
},

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
  },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
