// playwright.config.js
import { defineConfig } from '@playwright/test';
 
export default defineConfig({
   timeout: 180000,
  expect: { timeout: 15000 },
  reporter: [
    ['html'],
    ['allure-playwright']
  ],
  use: {
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  workers: 1,
});

