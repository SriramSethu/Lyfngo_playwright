import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../utils/apiLogger.js";

test('add blocker', async ({ page }, testInfo) => {

  const apiLogger = setupApiLogger(page);

  await page.goto('https://flash.lyfngo.com/');

  // Login
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // Navigate
  await page.getByRole('link', { name: 'icon Calendar' }).click();
  await page.getByRole('button', { name: 'Add Reminder' }).click();

  // Fill reminder form
  await page.getByRole('textbox', { name: 'Reminder title *' }).fill('rdrdtdtdtdtdtdt');

  await page.locator('.MuiGrid-root.MuiGrid-item.pb-16').click();
  await page.getByRole('button', { name: 'Dec 3,' }).click();
  await page.getByRole('button', { name: 'OK' }).click();

  await page.getByRole('button', { name: 'Save' }).click();

  // Save logs
  await finalizeApiLogs(apiLogger, testInfo);
});

