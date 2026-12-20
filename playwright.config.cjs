const { defineConfig } = require("@playwright/test");
const fs = require("node:fs");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
module.exports = defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.cjs",
  use: {
    baseURL: "http://127.0.0.1:4173",
    launchOptions: fs.existsSync(chrome) ? { executablePath: chrome } : {},
    browserName: "chromium"
  },
  webServer: { command: "npm run dev", url: "http://127.0.0.1:4173", reuseExistingServer: true }
});
