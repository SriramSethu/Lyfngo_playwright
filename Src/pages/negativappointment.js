import { test } from "@playwright/test";
import { appointmentData } from "../Testdata/negativappointment.js";
import { setupApiLogger, finalizeApiLogs } from "../utils/apiCaller.js";

test("Login and Add Appointment", async ({ page }, testInfo) => {

  // Destructure test data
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

  await page
    .getByRole("textbox", { name: "Search by name / Mobile" })
    .fill(appointment.patientName);

  await page.getByText(appointment.patientName).click();

  await page.getByRole("combobox", { name: "Specialist name" }).click();
  await page.getByRole("option", { name: appointment.specialist }).click();

  await page.getByRole("button", { name: "Add Appointment" }).click();
  await page.getByRole("button", { name: "close" }).click();

  // 🔹 Wait for all API calls
  await page.waitForLoadState("networkidle");

  // 🔹 Save API logs
  await finalizeApiLogs(testInfo, logs);
});
