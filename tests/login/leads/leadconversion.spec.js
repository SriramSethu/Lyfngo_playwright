import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../utils/apiLogger";

test('leadcon', async ({ page }) => {
      // Start API Logger
      const apiLogger = setupApiLogger(page, testInfo);
  await page.goto('https://flash.lyfngo.com/');
  await page.getByRole('textbox', { name: 'Email id *' }).click();
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).click();
  await page.getByRole('textbox', { name: 'Enter Password *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('T');
  await page.getByRole('textbox', { name: 'Enter Password *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('link', { name: 'icon Leads' }).click();
  await page.getByText('ID L94').click();
  await page.getByTestId('ArrowDropDownIcon').click();
  //await page.getByRole('option', { name: 'Customer' }).click();
  await page.getByRole('option', { name: 'Customer' }).click();
    // Save API Logs
    await finalizeApiLogs(apiLogger, testInfo);
});