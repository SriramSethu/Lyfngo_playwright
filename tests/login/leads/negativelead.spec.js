import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../../utils/apiLogger.js";

test('empty', async ({ page }, testInfo) => {

  const apiLogger = setupApiLogger(page);

  await page.goto('https://flash.lyfngo.com/');

  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  await page.getByRole('link', { name: 'icon Leads' }).click();
  await page.getByRole('button', { name: 'Add Lead' }).click();
  await page.getByRole('button', { name: 'Save' }).click();

  //Save captured API logs
  await finalizeApiLogs(apiLogger, testInfo);
});