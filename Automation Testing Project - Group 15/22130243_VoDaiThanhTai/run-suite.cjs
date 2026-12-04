'use strict';

/**
 * 22130243_VoDaiThanhTai - Unified Suite Runner (CommonJS)
 * Chạy toàn bộ 3 module (Installment, TradeIn, CheckoutForm) hoặc từng module lẻ,
 * thu thập console log, exit code, SHA-256 hashes và tổng hợp báo cáo HTML/JSON/MD.
 *
 * Usage:
 *   node run-suite.cjs                       # Chạy cả 3 modules (90 TC)
 *   node run-suite.cjs --module=installment  # Chỉ chạy Installment
 *   node run-suite.cjs --module=tradein      # Chỉ chạy TradeIn
 *   node run-suite.cjs --module=checkout     # Chỉ chạy CheckoutForm
 *   node run-suite.cjs --list                # Liệt kê modules & đường dẫn script
 *   node run-suite.cjs --summary-only        # Tổng hợp báo cáo từ JSON có sẵn (không mở trình duyệt)
 */

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');

const root = __dirname;

function resolveExisting(candidates) {
  for (const rel of candidates) {
    const abs = path.resolve(root, rel);
    if (fs.existsSync(abs)) return abs;
  }
  return path.resolve(root, candidates[0]);
}

const MODULES = [
  {
    key: 'installment',
    name: 'Payment Installment',
    scriptPath: resolveExisting(['Installment.js', 'Installment/Installment.js']),
    resultJson: resolveExisting([
      'installment-test-results/installment-results.json',
      '../../Test Report - Group 15/22130243_VoDaiThanhTai/Installment/installment-results.json',
    ]),
  },
  {
    key: 'tradein',
    name: 'Trade-in',
    scriptPath: resolveExisting(['TradeIn.js', 'TradeIn/TradeIn.js']),
    resultJson: resolveExisting([
      'tradein-test-results/tradein-results.json',
      '../../Test Report - Group 15/22130243_VoDaiThanhTai/TradeIn/tradein-results.json',
    ]),
  },
  {
    key: 'checkout',
    name: 'Checkout Form',
    scriptPath: resolveExisting(['CheckoutForm.js', 'Checkout Form/CheckoutForm.js']),
    resultJson: resolveExisting([
      'checkout-test-results/checkout-results.json',
      '../../Test Report - Group 15/22130243_VoDaiThanhTai/Checkout Form/checkout-results.json',
    ]),
  },
];

const args = process.argv.slice(2);
const listOnly = args.includes('--list');
const summaryOnly = args.includes('--summary-only');
const modArg = args.find((a) => a.startsWith('--module='));
const selectedKey = modArg ? modArg.split('=')[1].trim().toLowerCase() : null;

const selectedModules = selectedKey
  ? MODULES.filter((m) => m.key === selectedKey)
  : MODULES;

if (selectedModules.length === 0) {
  console.error(`Unknown --module=${selectedKey}. Valid options: installment, tradein, checkout`);
  process.exit(1);
}

if (listOnly) {
  console.log('=== 22130243_VoDaiThanhTai Suite Modules ===');
  for (const m of selectedModules) {
    console.log(`- [${m.key}] ${m.name}`);
    console.log(`  script: ${m.scriptPath} (exists=${fs.existsSync(m.scriptPath)})`);
    console.log(`  result: ${m.resultJson} (exists=${fs.existsSync(m.resultJson)})`);
  }
  process.exit(0);
}

const stamp = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})
  .format(new Date())
  .replace(/[^0-9]/g, '');

const runId = `suite-${stamp}-${process.pid}`;
const runDir = path.join(root, 'suite-runs', runId);
const logsDir = path.join(runDir, 'logs');
const reportDir = path.join(runDir, 'report');
fs.mkdirSync(logsDir, { recursive: true });
fs.mkdirSync(reportDir, { recursive: true });

fs.writeFileSync(
  path.join(logsDir, 'command.json'),
  JSON.stringify(
    {
      command: ['node', 'run-suite.cjs', ...args],
      runId,
      startedAt: new Date().toISOString(),
      node: process.version,
      modules: selectedModules.map((m) => m.key),
    },
    null,
    2
  )
);

const hashes = {};
for (const m of selectedModules) {
  if (fs.existsSync(m.scriptPath)) {
    hashes[path.basename(m.scriptPath)] = crypto
      .createHash('sha256')
      .update(fs.readFileSync(m.scriptPath))
      .digest('hex');
  }
}
fs.writeFileSync(path.join(logsDir, 'source-hashes.json'), JSON.stringify(hashes, null, 2));

const logStream = fs.createWriteStream(path.join(logsDir, 'console.log'));
function log(line) {
  process.stdout.write(line + '\n');
  logStream.write(line + '\n');
}

function runScript(mod) {
  return new Promise((resolve) => {
    log(`\n>>> [${mod.key.toUpperCase()}] Running: node "${mod.scriptPath}"`);
    const t0 = Date.now();
    const child = spawn(process.execPath, [mod.scriptPath], {
      cwd: path.dirname(mod.scriptPath),
      env: { ...process.env, GROUP15_RUN_ID: runId },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    child.stdout.on('data', (d) => {
      process.stdout.write(d);
      logStream.write(d);
    });
    child.stderr.on('data', (d) => {
      process.stderr.write(d);
      logStream.write(d);
    });
    child.on('error', (err) => {
      log(`[ERROR] ${mod.key}: ${err.message}`);
      resolve({ code: 1, durationMs: Date.now() - t0 });
    });
    child.on('close', (code) => {
      resolve({ code: code === null ? 1 : code, durationMs: Date.now() - t0 });
    });
  });
}

(async () => {
  log(`=== Suite Run: ${runId} (${summaryOnly ? 'SUMMARY-ONLY' : 'LIVE EXECUTION'}) ===`);
  const moduleSummaries = [];
  let overallExit = 0;

  for (const mod of selectedModules) {
    let execInfo = { code: 0, durationMs: 0 };
    if (!summaryOnly) {
      execInfo = await runScript(mod);
      if (execInfo.code !== 0) overallExit = 1;
    }

    let j = null;
    if (fs.existsSync(mod.resultJson)) {
      j = JSON.parse(fs.readFileSync(mod.resultJson, 'utf8'));
    }

    const total = j ? j.total || 0 : 0;
    const passed = j ? j.passed || 0 : 0;
    const failed = j ? j.failed || 0 : 0;
    const skipped = j ? j.skipped || 0 : 0;
    const durationMs = j && j.durationMs ? j.durationMs : execInfo.durationMs;
    if (failed > 0) overallExit = 1;

    moduleSummaries.push({
      key: mod.key,
      name: mod.name,
      script: path.basename(mod.scriptPath),
      exitCode: execInfo.code,
      runAt: j ? j.runAt : null,
      durationMs,
      total,
      passed,
      failed,
      skipped,
      nonPass: j ? (j.results || []).filter((r) => r.status !== 'PASS').map((r) => ({ id: r.id, status: r.status, reason: r.reason || '' })) : [],
    });
  }

  const totals = moduleSummaries.reduce(
    (acc, m) => {
      acc.total += m.total;
      acc.passed += m.passed;
      acc.failed += m.failed;
      acc.skipped += m.skipped;
      acc.durationMs += m.durationMs;
      return acc;
    },
    { total: 0, passed: 0, failed: 0, skipped: 0, durationMs: 0 }
  );

  const executed = totals.passed + totals.failed;
  const executionRate = totals.total ? ((executed / totals.total) * 100).toFixed(2) + '%' : '0.00%';
  const passRateExecuted = executed ? ((totals.passed / executed) * 100).toFixed(2) + '%' : '0.00%';

  const summary = {
    runId,
    generatedAt: new Date().toISOString(),
    mode: summaryOnly ? 'summary-only' : 'live',
    totals: { ...totals, executionRate, passRateExecuted },
    modules: moduleSummaries,
  };

  fs.writeFileSync(path.join(reportDir, 'execution-summary.json'), JSON.stringify(summary, null, 2));

  const md = [
    `# Execution Summary — ${runId}`,
    '',
    `- **Total:** ${totals.total} | **Passed:** ${totals.passed} | **Failed:** ${totals.failed} | **Skipped:** ${totals.skipped}`,
    `- **Execution Coverage:** ${executionRate} | **Success Rate (Executed):** ${passRateExecuted}`,
    `- **Total Duration:** ${(totals.durationMs / 1000).toFixed(1)}s`,
    '',
    '| Module | Script | Total | Pass | Fail | Skip | Duration (s) |',
    '|---|---|---:|---:|---:|---:|---:|',
    ...moduleSummaries.map((m) => `| ${m.name} | \`${m.script}\` | ${m.total} | ${m.passed} | ${m.failed} | ${m.skipped} | ${(m.durationMs / 1000).toFixed(1)} |`),
  ].join('\n');
  fs.writeFileSync(path.join(reportDir, 'execution-summary.md'), md, 'utf8');

  const rowsHtml = moduleSummaries.map((m) => `
    <tr>
      <td>${m.name}</td>
      <td><code>${m.script}</code></td>
      <td>${m.total}</td>
      <td style="color:#166534;font-weight:600">${m.passed}</td>
      <td style="color:#991b1b;font-weight:600">${m.failed}</td>
      <td style="color:#92400e;font-weight:600">${m.skipped}</td>
      <td>${(m.durationMs / 1000).toFixed(1)}s</td>
    </tr>`).join('');

  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Suite Report ${runId}</title>
<style>body{font-family:system-ui,sans-serif;margin:24px;color:#1f2937}table{border-collapse:collapse;width:100%;margin-top:16px}th,td{border:1px solid #d1d5db;padding:8px 12px;text-align:left}th{background:#f3f4f6}</style>
</head><body>
  <h1>22130243_VoDaiThanhTai — Unified Suite Report</h1>
  <p><b>Run ID:</b> ${runId} | <b>Total:</b> ${totals.total} | <b>Pass:</b> ${totals.passed} | <b>Fail:</b> ${totals.failed} | <b>Skip:</b> ${totals.skipped} | <b>Coverage:</b> ${executionRate}</p>
  <table><thead><tr><th>Module</th><th>Script</th><th>Total</th><th>Pass</th><th>Fail</th><th>Skip</th><th>Duration</th></tr></thead><tbody>${rowsHtml}</tbody></table>
</body></html>`;
  fs.writeFileSync(path.join(reportDir, 'index.html'), html, 'utf8');

  fs.writeFileSync(path.join(logsDir, 'exit.json'), JSON.stringify({ code: overallExit, endedAt: new Date().toISOString() }, null, 2));
  log(`\n=== DONE: Total=${totals.total}, Pass=${totals.passed}, Fail=${totals.failed}, Skip=${totals.skipped} ===`);
  log(`Report: ${path.join(reportDir, 'index.html')}`);
  logStream.end();
  process.exitCode = overallExit;
})();
