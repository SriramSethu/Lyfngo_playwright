import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../utils/apiLogger.js";

test('test', async ({ page }, testInfo) => {

  // Start API logger
  const apiLogger = setupApiLogger(page);

  await page.goto('https://flash.lyfngo.com/');
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Res445');
  await page.getByRole('button', { name: 'Submit' }).click();

  // Save API Report
  await finalizeApiLogs(apiLogger, testInfo);
});