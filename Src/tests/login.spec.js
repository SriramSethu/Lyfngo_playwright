import { test, expect } from "@playwright/test";
import LoginPage from "../pages/Loginpage/loginpage.js";
import { setupApiLogger, finalizeApiLogs } from "../utils/apiCaller.js";

test("Login Test with API Logging", async ({ page }, testInfo) => {

  // START LOGGER BEFORE ANY ACTION
  const logs = setupApiLogger(page);

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login("consult@putsbox.com", "Test@123");

  await expect(page).toHaveURL(/dashboard|home/i);

  // ✅ WAIT FOR ALL API CALLS
  await page.waitForLoadState('networkidle');

  // DEBUG (optional)
  console.log("Captured API count:", logs.length);

  // ATTACH LOGS
  finalizeApiLogs(testInfo, logs);
});
