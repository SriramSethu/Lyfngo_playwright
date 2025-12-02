import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../utils/apiLogger.js";

test('cancel', async ({ page }, testInfo) => {

  // Start API Logger
  const apiLogger = setupApiLogger(page, testInfo);

  await page.goto('https://flash.lyfngo.com/');

  // Login
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // Wait for dashboard to load completely
  await page.waitForLoadState('networkidle');

  // Click Calendar (Correct locator)
  await page.getByText('Calendar', { exact: true }).click();

  // Select appointment
  //await page.locator('a', { hasText: ':23 PMParthasarahiAnaerobics' }).click();
  await page.locator('a:has-text("Parthasarahi")').scrollIntoViewIfNeeded();
await page.locator('a:has-text("Parthasarahi")').click();


  // Cancel appointment
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('combobox', { name: 'Reason' }).click();
  await page.getByRole('option', { name: 'Want A Different Consultant' }).click();
  await page.getByText('Delete permanently').click();
  await page.getByRole('button', { name: 'Cancel appointment' }).click();

  // Save API logs
  await finalizeApiLogs(apiLogger, testInfo);
});
