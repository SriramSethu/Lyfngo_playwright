import { test, expect } from "@playwright/test";
import { appointmentData } from "../Testdata/negativappointment.js";
import { setupApiLogger, finalizeApiLogs } from "../utils/apiCaller.js";

test("Login and Add Appointment - No CDK", async ({ page }, testInfo) => {

  const { login, appointment } = appointmentData;

  // 🔹 Start API logging
  const logs = setupApiLogger(page);

  // 🔹 Login
  await page.goto(login.url);

  await page.locator("input[placeholder*='Email'], input[type='email']")
    .first()
    .fill(login.email);

  await page.locator("input[placeholder*='Password'], input[type='password']")
    .first()
    .fill(login.password);

  await page.locator("button:has-text('Submit')").click();

  await page.waitForTimeout(3000);

  // 🔹 Add Appointment
  await page.locator("button:has-text('Add Appointment')")
    .first()
    .click({ force: true });

  await page.waitForTimeout(2000);

  // 🔹 Search by name / mobile (TYPE ONLY)
  const searchBox = page.locator("input[placeholder*='Search']");

  await searchBox.waitFor({ state: "visible", timeout: 15000 });
  await searchBox.fill("");          // clear
  await searchBox.click();
  await searchBox.type(appointment.patientName, { delay: 120 });

  // 🔹 Specialist (TYPE ONLY – NO DROPDOWN CLICK)
  const specialistInput = page.locator(
    "input[placeholder*='Specialist'], input[aria-label*='Specialist']"
  );

  await specialistInput.waitFor({ state: "visible", timeout: 15000 });
  await specialistInput.fill("");
  await specialistInput.type(appointment.specialist, { delay: 120 });

  // 🔹 Final Add Appointment
  await page.locator("button:has-text('Add Appointment')")
    .last()
    .click({ force: true });

  await page.waitForTimeout(3000);

  // 🔹 Save API logs
  await finalizeApiLogs(testInfo, logs);
});

