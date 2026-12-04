const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const crypto = require("node:crypto");
const { spawn, spawnSync } = require("node:child_process");
const { root, members } = require("./manifest.cjs");
const { caseIds, status } = require("./ids.cjs");
const { writeReport } = require("./report.cjs");
const { readCurrentResults } = require("./current-results.cjs");
const args = process.argv.slice(2);
const value = (k) =>
  args.find((a) => a.startsWith(k + "="))?.slice(k.length + 1);
if (fs.existsSync(path.join(root, ".env")))
  for (const line of fs
    .readFileSync(path.join(root, ".env"), "utf8")
    .split(/\r?\n/)) {
    const m = line.match(/^([A-Z][A-Z0-9_]*)=(.*)$/);
    if (m && !process.env[m[1]])
      process.env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, "$2");
  }
const selected = members.filter(
  (m) => !value("--member") || m.id === value("--member"),
);
if (!selected.length) throw new Error("MSSV không có trong manifest.");
const cli = path.join(
  path.dirname(require.resolve("@playwright/test/package.json")),
  "cli.js",
);
const python =
  process.env.GROUP15_PYTHON ||
  path.join(
    root,
    ".venv",
    process.platform === "win32" ? "Scripts/python.exe" : "bin/python",
  );
const headless = args.includes("--headless");
const smoke = args.includes("--smoke");
const listing = args.includes("--list");
const stamp = new Date().toISOString().replace(/\D/g, "").slice(2, 14);
const id = `g${stamp}-${process.pid}`;
const reportDir = path.join(
  root,
  "Test Report - Group 15",
  "Integration",
  "runs",
  id,
);
const evidenceDir = path.join(
  root,
  "Envidence - Group15",
  "Integration",
  "runs",
  id,
);
const block = path.join(reportDir, "website-blocked.json");
const jobs = [];
for (const m of selected) {
  if (m.kind === "standalone")
    for (const [module, file, output] of [
      ["Installment", "Installment/Installment.js", "installment-results.json"],
      ["TradeIn", "TradeIn/TradeIn.js", "tradein-results.json"],
      [
        "Checkout Form",
        "Checkout Form/CheckoutForm.js",
        "checkout-results.json",
      ],
    ])
      jobs.push({ member: m, module, file: path.join(m.path, file), output });
  else
    jobs.push({
      member: m,
      module: m.kind === "python" ? "StoreLocator" : "Acceptance",
    });
}
const limitations = selected.flatMap((m) =>
  (m.limitations || []).map((x) => m.id + ": " + x),
);
limitations.push(
  "Khai báo automation và Test Case ID là hai thước đo riêng: Nhân có 71 khai báo ánh xạ 86 ID. Không coi mỗi ID trong một test gộp là một lần thực thi độc lập.",
  "Thiếu dữ liệu tài khoản/phiên đăng nhập được ghi Blocked hoặc Skipped kèm lý do, không tự chuyển Passed.",
  "Đây là kết quả chạy script, không xác nhận tự động mọi thất bại là defect website.",
);
const secrets = [
  "TEST_PHONE",
  "TEST_PASSWORD",
  "TEST_EMAIL",
  "CPS_USERNAME",
  "CPS_PASSWORD",
  "CELLPHONES_PHONE",
  "CELLPHONES_PASSWORD",
]
  .map((k) => process.env[k])
  .filter(Boolean);
const redact = (s) =>
  secrets.reduce((s, v) => s.split(v).join("[REDACTED]"), s);
function execute(command, argv, env, log, timeoutMs = 7200000) {
  return new Promise((resolve) => {
    fs.mkdirSync(path.dirname(log), { recursive: true });
    const stream = fs.createWriteStream(log);
    const start = Date.now();
    let timedOut = false;
    let settled = false;
    const child = spawn(command, argv, {
      cwd: root,
      env: { ...process.env, ...env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    const output = (d) => {
      const text = redact(d.toString());
      stream.write(text);
      if (!argv.includes("--list")) process.stdout.write(text);
    };
    child.stdout.on("data", output);
    child.stderr.on("data", output);
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
    }, timeoutMs);
    timer.unref();
    function finish(code, error) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      stream.end();
      resolve({ code, durationMs: Date.now() - start, error, timedOut });
    }
    child.on("error", (e) => finish(1, e.message));
    child.on("close", (code, signal) =>
      finish(code ?? 1, signal ? `Process signal ${signal}` : null),
    );
  });
}
function envFor(job, dir) {
  return {
    GROUP15_RUN_ID: id,
    GROUP15_MEMBER_DIR: job.member.path,
    GROUP15_REPORT_DIR: dir,
    GROUP15_EVIDENCE_DIR: path.join(
      evidenceDir,
      job.member.id,
      job.module.replaceAll(" ", "_"),
    ),
    GROUP15_RESULT_FILE: path.join(dir, "records.json"),
    GROUP15_BLOCK_FILE: block,
    GROUP15_HEADLESS: headless ? "1" : "0",
    GROUP15_SMOKE: smoke ? "1" : "0",
  };
}
function staticInventory(job) {
  if (job.member.kind === "python")
    return Array.from({ length: 31 }, (_, i) => ({
      title: `SL-${String(i + 1).padStart(2, "0")}`,
      caseIds: [`SL-${String(i + 1).padStart(2, "0")}`],
    }));
  const source = fs.readFileSync(job.file, "utf8");
  return [
    ...source.matchAll(
      /\[\s*['"]((?:PAYMENT_INSTALLMENT|TRADE_IN|CHECKOUT)_[A-Za-z]+_\d+)['"]\s*,/g,
    ),
  ].map((x) => ({ title: x[1], caseIds: [x[1]] }));
}
async function discover(job) {
  if (job.member.kind !== "playwright") return staticInventory(job);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "g15-list-"));
  const env = envFor(job, tmp);
  const result = await execute(
    process.execPath,
    [
      cli,
      "test",
      "--config",
      path.join(__dirname, "member.config.cjs"),
      "--list",
    ],
    env,
    path.join(tmp, "list.log"),
    90000,
  );
  const data = fs.existsSync(env.GROUP15_RESULT_FILE)
    ? JSON.parse(fs.readFileSync(env.GROUP15_RESULT_FILE))
    : null;
  if (result.code !== 0 || !data?.inventory?.length)
    throw new Error(
      `Không nhận diện được ${job.member.id}; xem ${path.join(tmp, "list.log")}`,
    );
  return data.inventory;
}
function normalizeNative(data, inventory) {
  const records = (data.records || []).map((r) => ({
    ...r,
    reason: redact(r.reason || ""),
    status: r.annotations?.some((a) => a.type === "blocked-precondition")
      ? "Blocked"
      : r.status,
  }));
  for (const t of inventory)
    if (!records.some((r) => r.key === t.key))
      records.push({
        ...t,
        status: "NotRun",
        durationMs: 0,
        reason:
          data.errors?.join("\n") ||
          data.moduleError ||
          "Runner chưa trả kết quả cho test này.",
      });
  return records;
}
async function main() {
  if (args.includes("--help")) {
    console.log(
      "npm test -- [--headless] [--member=MSSV] [--smoke]\nKiểm kê: npm run test:list\nMôi trường: npm run doctor\nBáo cáo mới nhất: npm run report",
    );
    return;
  }
  const invalid = args.filter(
    (a) =>
      !/^(--headless|--smoke|--list|--doctor|--report|--member=\d+)$/.test(a),
  );
  if (invalid.length)
    throw new Error(
      "Tham số không hỗ trợ: " +
        invalid.join(", ") +
        ". Dùng --help để xem bộ chạy nhóm.",
    );
  if (args.includes("--report")) {
    const base = path.join(
      root,
      "Test Report - Group 15",
      "Integration",
      "runs",
    );
    if (!fs.existsSync(base)) {
      console.log("Chưa có báo cáo. Chạy npm run test:smoke trước.");
      return;
    }
    const dirs = fs.readdirSync(base).sort();
    const last = dirs.at(-1);
    console.log(path.join(base, last, "index.html"));
    return;
  }
  if (args.includes("--doctor")) {
    const browserPath = require("playwright").chromium.executablePath();
    const pythonCheck = fs.existsSync(python)
      ? spawnSync(
          python,
          [
            "-c",
            "import sys; from playwright.sync_api import sync_playwright; print(sys.version.split()[0])",
          ],
          { encoding: "utf8" },
        )
      : null;
    let valid =
      Number(process.versions.node.split(".")[0]) >= 20 &&
      fs.existsSync(browserPath) &&
      pythonCheck?.status === 0;
    console.log(
      "Node:",
      process.version,
      "Python venv:",
      fs.existsSync(python) ? "có" : "CHƯA CÓ — chạy npm run setup",
    );
    console.log(
      "Chromium:",
      fs.existsSync(browserPath) ? "đã cài" : "CHƯA CÀI — chạy npm run setup",
    );
    console.log(
      "Python Playwright:",
      pythonCheck?.status === 0
        ? pythonCheck.stdout.trim()
        : "CHƯA SẴN SÀNG — chạy npm run setup",
    );
    for (const m of selected) {
      valid = valid && fs.existsSync(m.path);
      console.log(
        m.id,
        m.name,
        m.kind,
        "thư mục:",
        fs.existsSync(m.path),
        "TC tài liệu:",
        m.expected,
      );
    }
    limitations.forEach((x) => console.log("LƯU Ý:", x));
    if (!valid) process.exitCode = 1;
    return;
  }
  const inventory = [];
  for (const job of jobs) {
    job.inventory = await discover(job);
    inventory.push({
      member: job.member.id,
      module: job.module,
      declarations: job.inventory.length,
      caseIds: [...new Set(job.inventory.flatMap((t) => t.caseIds))].length,
    });
  }
  console.log("INVENTORY:", JSON.stringify(inventory, null, 2));
  if (listing) return;
  fs.mkdirSync(reportDir, { recursive: true });
  fs.mkdirSync(evidenceDir, { recursive: true });
  const hashes = {};
  for (const m of selected)
    for (const file of walk(m.path)) {
      if (
        /\.(?:js|cjs|mjs|py|json)$/.test(file) &&
        !file.includes("node_modules") &&
        !file.includes("/Evidence/")
      )
        hashes[path.relative(root, file)] = crypto
          .createHash("sha256")
          .update(fs.readFileSync(file))
          .digest("hex");
    }
  fs.writeFileSync(
    path.join(reportDir, "source-hashes.json"),
    JSON.stringify(hashes, null, 2),
  );
  fs.writeFileSync(
    path.join(reportDir, "command.json"),
    JSON.stringify(
      {
        argv: ["npm", "test", "--", ...args],
        commit: spawnSync("git", ["rev-parse", "HEAD"], {
          cwd: root,
          encoding: "utf8",
        }).stdout?.trim(),
        inventory,
      },
      null,
      2,
    ),
  );
  const run = {
    id,
    inventory,
    expectedCaseIds: selected.reduce((n, m) => n + m.expected, 0),
    mode: smoke ? "Smoke (không phải Full Suite)" : "Full suite orchestration",
    status: "Running",
    startedAt: new Date().toISOString(),
    startMs: Date.now(),
    reportDir,
    evidenceDir,
    limitations,
    modules: [],
  };
  writeReport(run);
  for (const job of jobs) {
    const dir = path.join(
      reportDir,
      job.member.id,
      job.module.replaceAll(" ", "_"),
    );
    fs.mkdirSync(dir, { recursive: true });
    const env = envFor(job, dir);
    fs.mkdirSync(env.GROUP15_EVIDENCE_DIR, { recursive: true });
    let planned = smoke ? job.inventory.slice(0, 1) : job.inventory;
    let result;
    let records = [];
    const log = path.join(dir, "console.log");
    if (fs.existsSync(block)) {
      fs.writeFileSync(log, "Không chạy module vì website đã trả403/CAPTCHA.");
      records = planned.map((t) => ({
        ...t,
        status: "Blocked",
        reason: "Website đã chặn lượt nhóm; không vượt chặn.",
      }));
      result = { code: 1 };
    } else if (job.member.kind === "python" && !fs.existsSync(python)) {
      fs.writeFileSync(log, "Chưa cài Python venv. Chạy npm run setup.");
      records = planned.map((t) => ({
        ...t,
        status: "Blocked",
        reason: "Chưa cài Python venv.",
      }));
      result = { code: 1 };
    } else if (job.member.kind === "playwright") {
      const extra = smoke
        ? ["--grep", planned[0].title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")]
        : [];
      result = await execute(
        process.execPath,
        [
          cli,
          "test",
          "--config",
          path.join(__dirname, "member.config.cjs"),
          ...extra,
        ],
        env,
        log,
      );
      const data = fs.existsSync(env.GROUP15_RESULT_FILE)
        ? JSON.parse(fs.readFileSync(env.GROUP15_RESULT_FILE))
        : {};
      records = normalizeNative(data, planned);
    } else if (job.member.kind === "standalone") {
      env.GROUP15_OUTPUT_DIR = env.GROUP15_EVIDENCE_DIR;
      env.GROUP15_CASE_LIMIT = smoke ? "1" : "";
      result = await execute(process.execPath, [job.file], env, log);
      const output = path.join(env.GROUP15_OUTPUT_DIR, job.output);
      const current = readCurrentResults(output, env.GROUP15_RESULT_FILE);
      const data = current.data;
      if (!current.complete) {
        result.code = result.code || 1;
        result.error =
          "Chưa hoàn tất xuất báo cáo gốc; chỉ giữ checkpoint của lượt hiện tại.";
      }
      result.resultSource = current.source;
      result.readErrors = current.errors;
      records = (data.results || []).map((r) => ({
        title: r.name,
        caseIds: [r.id],
        status:
          r.status === "SKIPPED" &&
          /LOGIN_USERNAME\/LOGIN_PASSWORD.*chưa.*cấu hình/.test(r.reason || "")
            ? "Blocked"
            : status(r.status),
        reason: redact(r.reason || ""),
        durationMs: r.durationMs,
        attachments: r.screenshot
          ? [{ name: "Screenshot", path: r.screenshot }]
          : [],
      }));
      for (const t of planned)
        if (!records.some((r) => r.caseIds.includes(t.caseIds[0])))
          records.push({
            ...t,
            status: "NotRun",
            reason:
              result.error || "Process không trả kết quả JSON mới cho case.",
          });
    } else {
      result = await execute(
        python,
        [path.join(__dirname, "python-adapter.py")],
        env,
        log,
      );
      const data = fs.existsSync(env.GROUP15_RESULT_FILE)
        ? JSON.parse(fs.readFileSync(env.GROUP15_RESULT_FILE))
        : {};
      records = (data.results || []).map((r) => ({
        title: r.name,
        caseIds: [r.id],
        status: status(r.status),
        reason: redact(r.reason || r.actual || ""),
        classification: "Cần rà script gốc (Actual/FAIL có nhánh cố định)",
        durationMs: r.durationMs,
        attachments: r.screenshot
          ? [{ name: "Screenshot", path: r.screenshot }]
          : [],
      }));
      for (const t of planned)
        if (!records.some((r) => r.caseIds.includes(t.caseIds[0])))
          records.push({
            ...t,
            status: "NotRun",
            reason: data.moduleError || result.error || "Chưa có kết quả mới.",
          });
    }
    for (const r of records)
      if (r.status === "Failed" && !r.classification)
        r.classification = /Timeout|timeout|timed out/i.test(r.reason)
          ? "Timeout: cần đối chiếu trang tải và selector"
          : "Assertion/script: cần đối chiếu Expected và evidence";
    run.modules.push({
      member: job.member.id,
      name: job.member.name,
      module: job.module,
      records,
      exit: result,
      log,
      html:
        job.member.kind === "standalone"
          ? path.join(
              env.GROUP15_EVIDENCE_DIR,
              {
                Installment: "Installment",
                TradeIn: "TradeIn",
                "Checkout Form": "CheckoutForm",
              }[job.module] + "_Test_Report.html",
            )
          : path.join(dir, "html", "index.html"),
    });
    writeReport(run);
    console.log(
      "GROUP CHECKPOINT",
      id,
      job.member.id,
      job.module,
      JSON.stringify(run.totals),
    );
  }
  run.status =
    selected.some((m) => m.limitations?.length) ||
    run.modules.some(
      (m) =>
        m.exit.code !== 0 ||
        m.records.some((r) =>
          ["Failed", "Blocked", "NotRun", "Interrupted"].includes(r.status),
        ),
    )
      ? "Completed with failures / limitations"
      : "Completed";
  writeReport(run);
  console.log("GROUP REPORT:", path.join(reportDir, "index.html"));
  process.exitCode = run.status === "Completed" ? 0 : 1;
}
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (
      ["node_modules", ".venv", "Evidence", "evidence", "suite-runs"].includes(
        e.name,
      )
    )
      return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
main().catch((e) => {
  console.error(e.stack);
  process.exitCode = 1;
});
