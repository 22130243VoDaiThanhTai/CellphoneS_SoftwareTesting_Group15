// Kiểm tra nhanh môi trường cài đặt, mã nguồn, báo cáo và minh chứng 12 defect (không cần mạng).
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');

const root = path.resolve(__dirname, '..');
const reportRoot = path.resolve(root, '../../Test Report - Group 15/23130216_QuachHongNhan');
const evidenceRoot = path.resolve(root, '../../Envidence - Group15/23130216_QuachHongNhan');

const checks = [];
function check(label, ok, detail) {
  checks.push({ label, ok, detail });
  const mark = ok ? 'OK  ' : 'FAIL';
  console.log(`[${mark}] ${label}: ${detail}`);
}

const nodeMajor = Number(process.versions.node.split('.')[0]);
check('Node.js runtime (>=20)', nodeMajor >= 20, `v${process.versions.node}`);

const pwPkgPath = path.join(root, 'node_modules/@playwright/test/package.json');
const pwVer = fs.existsSync(pwPkgPath) ? JSON.parse(fs.readFileSync(pwPkgPath, 'utf8')).version : 'missing';
check('@playwright/test installed', pwVer !== 'missing', pwVer);

let chromePath = '';
try {
  chromePath = chromium.executablePath();
} catch (err) {
  chromePath = '';
}
check('Playwright Chromium binary', Boolean(chromePath && fs.existsSync(chromePath)), chromePath || 'not installed');

const requiredProjectFiles = [
  'Build PC/BuildPC.spec.mjs',
  'Sforum/Sforum.spec.cjs',
  'Store Locator/StoreLocator.spec.cjs',
  'pages/build-pc.mjs',
  'support/fixtures.cjs',
  'support/site-guard.cjs',
  'support/summary-reporter.cjs',
  'test-data/data.json',
  'defects/reproduce-defect.cjs',
  'playwright.config.js',
  'run-suite.cjs',
  'package.json',
  'package-lock.json',
  'README.md',
];
const missingProject = requiredProjectFiles.filter(f => !fs.existsSync(path.join(root, f)));
check(
  'Automation project files',
  missingProject.length === 0,
  missingProject.length === 0 ? `${requiredProjectFiles.length}/${requiredProjectFiles.length} present` : `missing: ${missingProject.join(', ')}`
);

const requiredReports = [
  '23130216_QuachHongNhan_FunctionAnalysis.md',
  '23130216_QuachHongNhan_AutomationPlan.md',
  'TestExecutionReport.md',
  'DefectAnalysis.md',
  'Group15_23130216_QuachHongNhan.xlsx',
  '23130216_QuachHongNhan_Defects.xlsx',
  'Build PC/index.html',
  'Sforum/index.html',
  'Store Locator/index.html',
];
const missingReports = requiredReports.filter(f => !fs.existsSync(path.join(reportRoot, f)));
check(
  'Test reports & Excel workbooks',
  missingReports.length === 0,
  missingReports.length === 0 ? `${requiredReports.length}/${requiredReports.length} present` : `missing: ${missingReports.join(', ')}`
);

const defectDirs = [
  ...['001', '002', '003', '004'].map(n => `Build PC/defects/G15_23130216_PC_${n}`),
  ...['001', '002', '003', '004'].map(n => `Sforum/defects/G15_23130216_SF_${n}`),
  ...['001', '002', '003', '004'].map(n => `Store Locator/defects/G15_23130216_ST_${n}`),
];
const validDefects = defectDirs.filter(rel => {
  const p = path.join(evidenceRoot, rel);
  if (!fs.existsSync(p)) return false;
  const files = fs.readdirSync(p);
  return files.some(f => f.endsWith('.png')) && files.some(f => f.endsWith('.json'));
});
check(
  'Verified defect evidence (12/12 PNG + JSON)',
  validDefects.length === 12,
  `${validDefects.length}/12 defects have screenshot + observation JSON`
);

const failed = checks.filter(c => !c.ok);
console.log(`\nDoctor summary: ${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length > 0) process.exit(1);
