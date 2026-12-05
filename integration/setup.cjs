const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { root } = require("./manifest.cjs");
function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: root, stdio: "inherit", shell: false });
  if (r.error) throw r.error;
  if (r.status !== 0) process.exit(r.status || 1);
}
const py =
  process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
run(py, [
  "-c",
  'import sys; assert sys.version_info >= (3,11), "Cần Python >=3.11"',
]);
if (!fs.existsSync(path.join(root, ".venv"))) run(py, ["-m", "venv", ".venv"]);
const vpy = path.join(
  root,
  ".venv",
  process.platform === "win32" ? "Scripts/python.exe" : "bin/python",
);
run(vpy, ["-m", "pip", "install", "-r", "requirements.txt"]);
run(process.execPath, [
  require.resolve("@playwright/test/cli"),
  "install",
  "chromium",
]);
run(vpy, ["-m", "playwright", "install", "chromium"]);
console.log(
  "Đã cài môi trường Node/Python và Chromium. Chạy npm run doctor, npm run test:list, npm test.",
);
