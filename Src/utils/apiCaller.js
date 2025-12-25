export function setupApiLogger(page) {
  const logs = [];

  // Capture requests
  page.on('request', request => {
    logs.push({
      type: 'REQUEST',
      
      url: request.url(),
      method: request.method(),
      headers: request.headers()
    });
  });

  // Capture responses
  page.on('response', response => {
    logs.push({
      type: 'RESPONSE',
      url: response.url(),
      status: response.status(),
      headers: response.headers()
    });
  });

  return logs;
}

export async function finalizeApiLogs(testInfo, logs) {
  if (!testInfo || !Array.isArray(logs)) return;

  // Wait a short time for all network calls (optional)
  await new Promise(resolve => setTimeout(resolve, 1000));

  const jsonString = JSON.stringify(logs, null, 2);

  // Attach logs to Playwright report
  if (testInfo.attachments) {
    testInfo.attachments.push({
      name: 'API Logs',
      contentType: 'application/json',
      body: Buffer.from(jsonString)
    });
  }

  // Optional: also save to file
  const fs = require('fs');
  const path = require('path');
  const dir = path.resolve('test-results/api-logs');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, 'api-logs.json');
  fs.writeFileSync(filePath, jsonString, 'utf-8');
}





 