import { test, expect } from '@playwright/test';
import { setupApiLogger, finalizeApiLogs } from "../../../utils/apiLogger.js";

test('addlead', async ({ page }, testInfo) => {

  // Start API logger
  const apiLogger = setupApiLogger(page);

  // ---------------- LOGIN ----------------
  await page.goto('https://flash.lyfngo.com/');

  await page.getByRole('textbox', { name: 'Email id *' }).fill('careowner@putsbox.com');
  await page.getByRole('textbox', { name: 'Enter Password *' }).fill('Test@123');
  await page.getByRole('button', { name: 'Submit' }).click();

  // ---------------- ADD LEAD ----------------
  await page.getByRole('link', { name: 'icon Leads' }).click();
  await page.getByRole('button', { name: 'Add Lead' }).click();

  await page.getByRole('textbox', { name: 'Lead Name *' }).fill('sriram');
  await page.getByRole('textbox', { name: 'Mobile number *' }).fill('2345678909');
  await page.getByRole('textbox', { name: 'Email' }).fill('sri@gmail.com');

  await page.getByRole('combobox', { name: 'Language Preference' }).click();
  await page.getByRole('option', { name: 'English' }).click();

  await page.getByRole('combobox', { name: 'Country' }).click();
  await page.getByRole('option', { name: 'India' }).click();

  await page.getByRole('textbox', { name: 'Address' }).fill('ram nagar madurai -18');

  await page.getByRole('combobox', { name: 'State' }).click();
  await page.getByRole('option', { name: 'Tamil Nadu' }).click();

  await page.getByRole('textbox', { name: 'Postcode' }).fill('625018');

  await page.getByRole('combobox', { name: 'Lead Status' }).click();
  await page.getByRole('option', { name: 'Enquiry' }).click();

  await page.getByRole('combobox', { name: 'Lead Stage' }).click();
  await page.getByRole('option', { name: 'Follow-up' }).click();

  await page.locator('div').filter({ hasText: /^Grade$/ }).click();
  await page.getByRole('option', { name: 'Q' }).click();

  await page.getByRole('combobox', { name: 'Account Status' }).click();
  await page.getByRole('option', { name: 'Live' }).click();

  await page.getByRole('combobox', { name: 'Business Type' }).click();
  await page.getByRole('option', { name: 'Gym' }).click();

  await page.getByRole('combobox', { name: 'Group name' }).click();
  await page.getByRole('option', { name: 'New Leads' }).click();

  await page.locator('#remarks').fill('hiiii');

  await page.getByRole('button', { name: 'Save' }).click();

  // ---------------- SAVE API LOGS ----------------
  await finalizeApiLogs(apiLogger, testInfo);
});
