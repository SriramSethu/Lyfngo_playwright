import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../utils/apiLogger.js";

test('Reminder', async ({ page }, testInfo) => { // <-- add testInfo here
  // Start API logger
  const apiLogger = setupApiLogger(page);

  // Login
  await page.goto('https://flash.lyfngo.com/');
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // Navigate to calendar and add reminder
  await page.getByRole('link', { name: 'icon Calendar' }).click();
  await page.getByRole('button', { name: 'Add Reminder' }).click();
  await page.getByRole('textbox', { name: 'Reminder title *' }).fill('uyyyyr');
  await page.getByRole('button', { name: 'Save' }).click();

  // Save API logs
  await finalizeApiLogs(apiLogger, testInfo);
});
