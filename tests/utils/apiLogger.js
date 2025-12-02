import fs from "fs";
import path from "path";

export function setupApiLogger(page) {
  const logs = [];

  // Function to check if URL is a real API
  const isAllowedApi = (url) => {
    // Ignore fonts, images, CSS, JS, icons
    if (url.match(/\.(png|jpg|jpeg|gif|svg|woff|woff2|ttf|eot|css|js)$/i)) return false;

    // Only allow API endpoints (adjust pattern to your API path)
    return url.includes("/api/"); 
  };

  const safeJson = (str) => {
    try {
      return JSON.parse(str);
    } catch {
      return str || "";
    }
  };

  // ---- REQUEST ----
  page.on("request", (req) => {
    if (!isAllowedApi(req.url())) return;

    logs.push({
      type: "request",
      url: req.url(),
      method: req.method(),
      payload: safeJson(req.postData()),
      timestamp: Date.now(),
    });
  });

  // ---- RESPONSE ----
  page.on("response", async (res) => {
    const req = res.request();

    if (!isAllowedApi(res.url())) return;

    let body;
    try {
      body = await res.json();
    } catch {
      try {
        body = await res.text();
      } catch {
        body = "Unable to read response";
      }
    }

    logs.push({
      type: "response",
      url: res.url(),
      method: req.method(), // POST / GET / PUT
      status: res.status(),
      body: body,
      timestamp: Date.now(),
    });
  });

  return logs;
}

// ---- Save logs to file ----
export function finalizeApiLogs(logs, testInfo) {
  const folder = path.join("report", "api-logs");
  if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });

  const fileName = testInfo.title.replace(/[^a-zA-Z0-9]/g, "_") + ".json";
  const filePath = path.join(folder, fileName);

  fs.writeFileSync(filePath, JSON.stringify(logs, null, 2));
  console.log("API logs saved to:", filePath);
}
