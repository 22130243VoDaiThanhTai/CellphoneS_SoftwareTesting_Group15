const path = require("node:path");
const fs = require("node:fs");
const { defineConfig } = require("@playwright/test");
const dir = process.env.GROUP15_MEMBER_DIR;
if (!dir) throw new Error("Chạy cấu hình này qua npm test ở root.");
const report = process.env.GROUP15_REPORT_DIR;
const evidence = process.env.GROUP15_EVIDENCE_DIR;
const block = process.env.GROUP15_BLOCK_FILE;
const local = path.join(dir, "playwright.config.js");
const original = fs.existsSync(local)
  ? require(local)
  : { testMatch: "**/*.spec.js", timeout: 60000, projects: [{ name: "vinh" }] };
// Config cá nhân có thể đặt lại env khi require; khôi phục phạm vi lượt nhóm.
process.env.GROUP15_EVIDENCE_DIR = evidence;
process.env.GROUP15_BLOCK_FILE = block;
module.exports = defineConfig({
  ...original,
  testDir: dir,
  outputDir: path.join(evidence, "artifacts"),
  workers: 1,
  retries: 0,
  fullyParallel: false,
  reporter: [
    ["list"],
    [path.join(__dirname, "reporter.cjs")],
    ["html", { outputFolder: path.join(report, "html"), open: "never" }],
    ["json", { outputFile: path.join(report, "native.json") }],
  ],
  use: {
    ...original.use,
    browserName: "chromium",
    channel: process.env.PW_CHANNEL || undefined,
    headless: process.env.GROUP15_HEADLESS === "1",
    viewport: { width: 1280, height: 800 },
    locale: "vi-VN",
    actionTimeout: 20000,
    navigationTimeout: 30000,
    trace: "off",
    video: "off",
    screenshot: "only-on-failure",
  },
});
