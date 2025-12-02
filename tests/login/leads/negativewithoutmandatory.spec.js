import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../../utils/apiLogger.js";

test('negativewithoutmandatory', async ({ page }, testInfo) => {

  // Start API logger
  const apiLogger = setupApiLogger(page, testInfo);

  // ---------------------- LOGIN ----------------------
  await page.goto('https://flash.lyfngo.com/');
  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // ---------------------- NAVIGATE TO ADD LEAD ----------------------
  await page.getByRole('link', { name: 'icon Leads' }).click();
  await page.getByRole('button', { name: 'Add Lead' }).click();

  // ---------------------- FILL NON-MANDATORY FIELDS ONLY ----------------------
  await page.getByRole('textbox', { name: 'Email' }).fill('raj@gmail.com');

  await page.getByRole('combobox', { name: 'Language Preference' }).click();
  await page.getByRole('option', { name: 'English' }).click();

  await page.getByRole('textbox', { name: 'Business Name' }).fill('gym');

  await page.getByRole('combobox', { name: 'Country' }).click();
  await page.getByRole('option', { name: 'India' }).click();

  await page.getByRole('combobox', { name: 'State' }).click();
  await page.getByRole('option', { name: 'Tamil Nadu' }).click();

  await page.getByRole('textbox', { name: 'Address' }).fill('ravtst nagar madurai-18');

  await page.getByRole('combobox', { name: 'Lead Stage' }).click();
  await page.getByRole('option', { name: 'Active RNR' }).click();

  await page.getByRole('combobox', { name: 'Lead Status' }).click();
  await page.getByRole('option', { name: 'Trial' }).click();

  await page.getByRole('combobox', { name: 'Grade' }).click();
  await page.getByRole('option', { name: 'Q' }).click();

  await page.getByRole('combobox', { name: 'Account Status' }).click();
  await page.getByRole('option', { name: 'Live' }).click();

  await page.getByRole('combobox', { name: 'Business Type' }).click();
  await page.getByRole('option', { name: 'Gym' }).click();

  await page.getByRole('combobox', { name: 'Group name' }).click();
  await page.getByRole('option', { name: 'New Leads' }).click();

  // ---------------------- CLICK SAVE ----------------------
  await page.getByRole('button', { name: 'Save' }).click();

  // EXPECT VALIDATION ERROR FOR MANDATORY FIELDS
 // await expect(page.getByText("Lead Name is required")).toBeVisible();
 // await expect(page.getByText("Mobile Number is required")).toBeVisible();

  // ---------------------- SAVE API LOGS ----------------------
  await finalizeApiLogs(apiLogger, testInfo);
});
