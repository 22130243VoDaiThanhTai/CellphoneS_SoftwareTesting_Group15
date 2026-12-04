// Chạy trọn bộ kiểm chứng Mục tiêu cuối cùng Assignment 10 trong 1 lệnh:
// 1) Doctor môi trường & tài liệu  2) Liệt kê đủ 71 test (86 TC ID)
// 3) Smoke live 3 module + tự tạo báo cáo HTML/JSON/screenshot  4) Tái hiện live defect DEF-PC-001
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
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

const smokeRunId = process.env.GROUP15_RUN_ID || `smoke-${stamp}-${process.pid}`;
const cliPath = path.join(root, 'node_modules/@playwright/test/cli.js');

function runStep(title, cmd, args, extraEnv = {}) {
  console.log(`\n==================== ${title} ====================`);
  const res = spawnSync(cmd, args, {
    cwd: root,
    env: { ...process.env, ...extraEnv },
    stdio: 'inherit',
  });
  if (res.status !== 0) {
    console.error(`\n[FAILED] ${title} exited with code ${res.status}`);
    process.exit(res.status || 1);
  }
}

runStep('1/4 DOCTOR — KIỂM TRA MÔI TRƯỜNG, CODE & MINH CHỨNG', process.execPath, [
  path.join(root, 'support/doctor.cjs'),
]);

runStep('2/4 TEST DISCOVERY — NHẬN DIỆN ĐỦ 71 TEST (86 TC ID)', process.execPath, [
  cliPath,
  'test',
  '--list',
]);

runStep(
  `3/4 LIVE SMOKE 3 MODULE + SINH BÁO CÁO (${smokeRunId})`,
  process.execPath,
  [path.join(root, 'run-suite.cjs'), '-g', 'PC-001|SF-001|SF-005|ST-001'],
  { GROUP15_RUN_ID: smokeRunId }
);

runStep('4/4 LIVE DEFECT PROOF — TÁI HIỆN DEF-PC-001 TRÊN CELLPHONES.COM.VN', process.execPath, [
  path.join(root, 'defects/reproduce-defect.cjs'),
]);

const reportDir = path.resolve(
  root,
  '../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs',
  smokeRunId
);
const evidenceDir = path.resolve(
  root,
  '../../Envidence - Group15/23130216_QuachHongNhan/Integration/runs',
  smokeRunId
);
const summaryJson = path.join(reportDir, 'report/execution-summary.json');
console.log('\n==================== FINAL VERIFICATION COMPLETE ====================');
console.log('Smoke Run ID   :', smokeRunId);
console.log('HTML Report    :', path.join(reportDir, 'report/index.html'));
console.log('Summary JSON   :', summaryJson);
console.log('Screenshots    :', path.join(evidenceDir, 'screenshots'));
if (fs.existsSync(summaryJson)) {
  const s = JSON.parse(fs.readFileSync(summaryJson, 'utf8'));
  console.log('Smoke Totals   :', JSON.stringify(s.totals || s));
}
