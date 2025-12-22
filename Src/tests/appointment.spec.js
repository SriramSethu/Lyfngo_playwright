import { test } from "@playwright/test";
import { appointmentData } from "../Testdata/appointment.js";
import { setupApiLogger, finalizeApiLogs } from "../utils/apiCaller.js";

test("Add Appointment with API Capture", async ({ page }, testInfo) => {
  const { login, appointment } = appointmentData;

  // 🔹 Start API logging
  const logs = setupApiLogger(page);

  // 🔹 Login
  await page.goto("https://flash.lyf.yoga/");
  await page.getByRole("textbox", { name: "Email id *" }).fill(login.email);
  await page.getByRole("textbox", { name: "Enter Password *" }).fill(login.password);
  await page.getByRole("button", { name: "Submit" }).click();

  // 🔹 Add Appointment
  await page.getByRole("button", { name: "Add Appointment" }).click();
  await page.getByRole("textbox", { name: "Search by name / Mobile" }).fill(appointment.searchText);
  await page.getByText(appointment.hospitalName).nth(2).click();
  await page.getByRole("combobox", { name: "Select service *" }).click();
  await page.getByRole("option", { name: appointment.service }).click();
  await page.getByRole("combobox", { name: "Select time* (UTC +05:30)" }).click();
  await page.getByRole("option", { name: appointment.time }).click();
  await page.getByRole("combobox", { name: "Specialist name" }).click();
  await page.getByRole("option", { name: appointment.specialist }).click();
  await page.getByRole("button", { name: "Add Appointment" }).click();

  // 🔹 Wait for network idle to capture all API calls
  await page.waitForLoadState("networkidle");

  // 🔹 Stop API logging & save logs
  await finalizeApiLogs(testInfo, logs);
});
