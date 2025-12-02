import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../../utils/apiLogger.js";

test('nv2', async ({ page }, testInfo) => {
  
  // Start API Logger
  const apiLogger = setupApiLogger(page);

  await page.goto('https://flash.lyfngo.com/');

  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  await page.getByRole('link', { name: 'icon Leads' }).click();
  await page.getByRole('button', { name: 'Add Lead' }).click();
  await page.getByRole('textbox', { name: 'Lead Name *' }).fill('raj');
  await page.getByRole('textbox', { name: 'Mobile number *' }).fill('23456');
  await page.getByRole('textbox', { name: 'Postcode' }).click();
  await page.getByRole('button', { name: 'Save' }).click();

  // Save API Logs
  finalizeApiLogs(apiLogger, testInfo);

});
