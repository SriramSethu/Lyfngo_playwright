import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../utils/apiLogger.js";



test('test', async ({ page }, testInfo) => {

  // Start API Logger
  const apiLogger = setupApiLogger(page, testInfo);

  await page.goto('https://flash.lyfngo.com/');
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  await page.getByRole('link', { name: 'icon Calendar' }).click();
  await page.getByLabel('Add Appointment').click();
  await page.getByRole('textbox', { name: 'Search by name / Mobile' }).fill('rah');
  await page.getByText('Rahul (PAT357)').click();
  await page.getByRole('combobox', { name: 'Specialist name' }).click();
  await page.getByRole('option', { name: 'Mr. Sundhar' }).click();
  await page.getByRole('button', { name: 'Add Appointment' }).click();
  await page.getByRole('button', { name: 'close' }).click();

  // Save API Logs
  await finalizeApiLogs(apiLogger, testInfo);
});
