import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../utils/apiLogger.js";

test('Reschedule', async ({ page }, testInfo) => {

  // ✅ Correct: pass ONLY page to setupApiLogger
  const apiLogger = setupApiLogger(page);

  await page.goto('https://flash.lyfngo.com/');

  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  await page.getByRole('link', { name: 'icon Calendar' }).click();

  // ❗ FIX THIS: time changes every minute — use stable text
  await page.locator('a:has-text("Ram")').click();

  await page.getByRole('button', { name: 'Edit' }).click();

  await page.getByRole('combobox', { name: 'Select time* (UTC +08:00)' }).click();
  await page.getByRole('option', { name: '03:30 PM' }).click();

  await page.getByRole('button', { name: 'Update' }).click();

  // ✅ Correct: finalize API logs
  await finalizeApiLogs(apiLogger, testInfo);
});
