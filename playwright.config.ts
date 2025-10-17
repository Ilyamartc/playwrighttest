import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

if (!process.env.BASE_API_URL || !process.env.API_KEY) {
  throw new Error('Missing BASE_API_URL or API_KEY in .env file');
}

dotenv.config();

export default defineConfig({
  testDir: './tests/api',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'results.json' }],
  ],
  use: {
    baseURL: process.env.BASE_API_URL,
    extraHTTPHeaders: {
      'Authorization': `Bearer ${process.env.API_KEY}`,
    },
    actionTimeout: 10000,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'api',
      use: {
        headless: true,
        browserName: undefined,
      },
    },
  ],
});