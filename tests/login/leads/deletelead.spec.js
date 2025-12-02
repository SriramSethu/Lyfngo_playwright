import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../../utils/apiLogger.js";

test('delete', async ({ page }, testInfo) => {

  const apiLogger = setupApiLogger(page);

  // Login
  await page.goto('https://flash.lyfngo.com/');
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // Navigate to Leads
  await page.getByRole('link', { name: 'icon Leads' }).click();

  // 🟢 WAIT for leads API to finish before selecting "raj"
  // await page.waitForResponse((res) =>
  //   res.url().includes("lead") && res.status() === 200
  // );

  // 🟢 WAIT for "raj" to appear
  // await page.waitForSelector("text=raj", { timeout: 20000 });

  // Click on lead "raj"

  await page.getByText("ravi", { exact: true }).click();

  // 🟢 WAIT for delete dialog button


  // Delete Lead
await page.getByRole('button', { name: 'Delete Leads Delete Leads' }).click();
  await page.getByRole('button', { name: 'Delete Leads', exact: true }).click();
  await page.getByRole('button', { name: 'Yes' }).click();


  // Save logs
  finalizeApiLogs(apiLogger, testInfo);
});

