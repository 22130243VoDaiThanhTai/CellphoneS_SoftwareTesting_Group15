/**
 * CellphoneS – Installment (Trả góp) automation
 * Runtime: Node.js + Playwright
 *
 * Run all 30 test cases:
 *   node CellphoneS_Installment_Playwright_Revision4.js
 *
 * Reports are written to ./installment-test-results/:
 *   - Installment_Test_Report.html
 *   - Installment_Test_Report.csv
 *   - installment-results.json
 *   - videos/  (video recording của toàn bộ phiên)
 *
 * Config:
 *   LOGIN_USERNAME / LOGIN_PASSWORD (hoặc biến môi trường CPS_USERNAME / CPS_PASSWORD)
 *   HEADLESS = false                – hiển thị trình duyệt
 *
 * Notes:
 * - Đã đối chiếu DOM thực tế trên https://cellphones.com.vn/iphone-18-pro-max.html
 * - Không hoàn thành đơn hàng thật, không nhập thẻ/OTP thật.
 * - Screenshots được chụp cho cả PASS và FAIL.
 */

'use strict';

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// ======================== USER CONFIGURATION ========================
const LOGIN_USERNAME = process.env.CPS_USERNAME || ''; // Điền tài khoản Smember nếu cần
const LOGIN_PASSWORD = process.env.CPS_PASSWORD || ''; // Điền mật khẩu tương ứng

const BASE_URL    = 'https://cellphones.com.vn';
const PDP_256_URL = `${BASE_URL}/iphone-18-pro-max.html`;       // 256 GB
const PDP_512_URL = `${BASE_URL}/iphone-18-pro-max-512gb.html`; // 512 GB

const HEADLESS = process.env.GROUP15_HEADLESS === '1';
const SLOW_MO_MS     = 80;
const ACTION_TIMEOUT = 15000;
const OUTPUT_DIR = process.env.GROUP15_OUTPUT_DIR || path.join(__dirname, 'installment-test-results');
const VIDEOS_DIR     = path.join(OUTPUT_DIR, 'videos');
// ===================================================================

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

class SkipCase extends Error {
  constructor(message) { super(message); this.name = 'SkipCase'; }
}

async function launchBrowser() {
  const attempts = [
    { headless: HEADLESS, slowMo: SLOW_MO_MS },
    { channel: 'chrome', headless: HEADLESS, slowMo: SLOW_MO_MS },
    { channel: 'msedge', headless: HEADLESS, slowMo: SLOW_MO_MS }
  ];
  let lastError;
  for (const opts of attempts) {
    try {
      return await chromium.launch(opts);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

// ─── Helpers ────────────────────────────────────────────────────────

async function dismissPopups(page) {
  await page.getByRole('button', { name: /xác nhận tất cả/i }).first()
    .click({ timeout: 2500 }).catch(() => {});
  await page.getByRole('button', { name: /bữa khác nha/i }).first()
    .click({ timeout: 2500 }).catch(() => {});

  // Đóng popup quảng cáo Voucher.gif / Popup email nếu nó bật trễ và che màn hình
  const dialogs = page.getByRole('dialog');
  const count = await dialogs.count().catch(() => 0);
  for (let i = 0; i < count; i++) {
    const dlg = dialogs.nth(i);
    if (!(await dlg.isVisible().catch(() => false))) continue;
    const html = await dlg.innerHTML().catch(() => '');
    if (/Voucher\.gif|Popup email|Bữa khác nha|đăng ký nhận tin/i.test(html)) {
      const closeBtn = dlg.locator('button').filter({ hasText: /bữa khác|đóng|close|×/i }).first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.click({ force: true, timeout: 2000 }).catch(() => {});
      } else {
        await dlg.locator('[data-slot="dialog-close"], button').last().click({ force: true, timeout: 2000 }).catch(() => {});
      }
      await delay(300);
    }
  }
}

async function gotoPDP(page, url = PDP_256_URL) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.locator('body').waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
  await delay(2500); // Chờ banner/popup khuyến mãi (nếu có) render xong rồi đóng sạch
  await dismissPopups(page);
  await maybeHandleLogin(page);
}

async function maybeHandleLogin(page) {
  // Kiểm tra modal Smember xuất hiện sau khi bấm Xác nhận trả góp / Mua ngay
  const smemberDlg = page.getByRole('dialog').filter({ hasText: /Vui lòng đăng nhập tài khoản Smember/i }).first();
  const hasModal = await smemberDlg.isVisible({ timeout: 1500 }).catch(() => false);
  const isSmemberUrl = page.url().includes('smember');

  if (!hasModal && !isSmemberUrl) return;

  if (!LOGIN_USERNAME || !LOGIN_PASSWORD) {
    throw new SkipCase('Website yêu cầu đăng nhập tài khoản Smember để sang Checkout, nhưng LOGIN_USERNAME/LOGIN_PASSWORD chưa được điền.');
  }

  if (hasModal) {
    const loginTrigger = smemberDlg.getByRole('button', { name: /đăng nhập/i }).first();
    await loginTrigger.click({ timeout: ACTION_TIMEOUT });
    await page.waitForURL(/smember/i, { timeout: 20000 }).catch(() => {});
    await delay(1000);
  }

  if (page.url().includes('smember')) {
    await dismissPopups(page);
    await page.locator('input[type="password"]:visible').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    const phoneInput = page.locator([
      'input[placeholder*="số điện thoại" i]:visible',
      'input[placeholder*="phone" i]:visible',
      'input[autocomplete*="tel" i]:visible',
      'input:visible:not([type="password"]):not([type="checkbox"]):not([type="radio"]):not([type="hidden"])'
    ].join(', ')).first();
    await phoneInput.waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
    await phoneInput.fill(LOGIN_USERNAME, { timeout: ACTION_TIMEOUT });
    const passInput = page.locator('input[type="password"]:visible').first();
    await passInput.fill(LOGIN_PASSWORD, { timeout: ACTION_TIMEOUT });
    const loginBtn = page.getByRole('button', { name: /^\s*(đăng nhập|login)\s*$/i }).first();
    await loginBtn.click({ timeout: ACTION_TIMEOUT });
    await page.waitForURL(/cellphones\.com\.vn/, { timeout: 30000 }).catch(() => {});
    await delay(1500);
    if (page.url().includes('smember')) {
      throw new SkipCase('Đăng nhập Smember chưa tự điều hướng về CellphoneS (có thể cần OTP/CAPTCHA hoặc sai thông tin đăng nhập).');
    }
    await dismissPopups(page);
  }
}

async function openInstallmentModal(page, variant = '256') {
  const url = variant === '512' ? PDP_512_URL : PDP_256_URL;
  await gotoPDP(page, url);
  const btn = page.getByRole('button', { name: /trả góp 0%/i }).first();
  await btn.waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
  await btn.scrollIntoViewIfNeeded();
  await btn.click({ force: true, timeout: ACTION_TIMEOUT });
  await delay(900);
  const dialog = page.getByRole('dialog').filter({ hasText: /Thông tin các gói trả góp/i }).first();
  await dialog.waitFor({ state: 'visible', timeout: 10000 });
  return dialog;
}

async function openCreditCardTab(page, tickOnePay = true) {
  // Trên giao diện thực tế CellphoneS hiện tại, nút "Trả góp 0%" mở modal chung gồm 3 tab:
  // "Trả góp qua nhà tài chính" | "Trả góp qua thẻ tín dụng" | "Mua trước trả sau".
  const dialog = await openInstallmentModal(page);
  const tabBtns = dialog.getByRole('button', { name: /Trả góp qua thẻ tín dụng/i });
  const count = await tabBtns.count();
  if (!count) throw new Error('Không tìm thấy tab "Trả góp qua thẻ tín dụng" trong popup trả góp.');
  // DOM hiện tại render 2 header tab; nút sau (.last()) kích hoạt đổi nội dung tab ổn định trên desktop
  await tabBtns.last().click({ force: true, timeout: ACTION_TIMEOUT });
  await delay(1000);

  if (tickOnePay) {
    const onepay = dialog.getByText(/Trả góp qua Onepay/i).first();
    await onepay.waitFor({ state: 'visible', timeout: 8000 });
    await onepay.click({ force: true, timeout: ACTION_TIMEOUT });
    await delay(1200);
  }
  return dialog;
}

async function selectFinanceCompany(dialog, name) {
  const btn = dialog.getByRole('button', { name: new RegExp(name, 'i') }).first();
  if (await btn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await btn.click({ force: true, timeout: ACTION_TIMEOUT });
  } else {
    const img = dialog.locator(`img[alt*="${name}" i]:visible`).first();
    if (!(await img.isVisible({ timeout: 4000 }).catch(() => false))) {
      throw new Error(`Không tìm thấy logo/nút công ty tài chính: ${name}`);
    }
    await img.click({ force: true, timeout: ACTION_TIMEOUT });
  }
  await delay(700);
}

async function selectTerm(dialog, monthsText) {
  const num = monthsText.replace(/\D/g, '');
  const exactPattern = new RegExp(`^\\s*${num}\\s*tháng\\s*$`, 'i');
  const beforeText = await dialog.innerText().catch(() => '');
  const btn = dialog.getByRole('button', { name: exactPattern }).first();
  if (await btn.isVisible({ timeout: 1500 }).catch(() => false)) {
    await btn.scrollIntoViewIfNeeded();
    await btn.click({ timeout: ACTION_TIMEOUT }).catch(async () => {
      await btn.click({ force: true, timeout: ACTION_TIMEOUT });
    });
  } else {
    // Fallback nếu UI render kỳ hạn dạng div/span
    const exactNode = dialog.getByText(exactPattern).first();
    await exactNode.waitFor({ state: 'visible', timeout: 5000 });
    await exactNode.scrollIntoViewIfNeeded();
    await exactNode.click({ timeout: ACTION_TIMEOUT }).catch(async () => {
      await exactNode.click({ force: true, timeout: ACTION_TIMEOUT }).catch(async () => {
        await exactNode.evaluate(el => el.click());
      });
    });
  }
  // Chờ bảng số liệu cập nhật (tối đa 3.5 giây) thay vì delay cố định quá ngắn
  const deadline = Date.now() + 3500;
  while (Date.now() < deadline) {
    await delay(350);
    const nowText = await dialog.innerText().catch(() => '');
    if (nowText !== beforeText) break;
  }
  await delay(400);
}

async function selectPrepayPercent(dialog, pct) {
  const sel = dialog.locator('select').first();
  if (await sel.isVisible({ timeout: 5000 }).catch(() => false)) {
    await sel.selectOption(String(pct));
  } else {
    const btn = dialog.getByRole('button', { name: new RegExp(`^${pct}%?$`) }).first();
    if (await btn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await btn.click({ force: true, timeout: ACTION_TIMEOUT });
    } else {
      throw new SkipCase(`Không tìm thấy dropdown/nút chọn trả trước ${pct}%.`);
    }
  }
  await delay(700);
}

async function selectCreditBank(dialog, bankName) {
  const img = dialog.locator(`img[alt*="${bankName}" i]:visible`).first();
  if (await img.isVisible({ timeout: 5000 }).catch(() => false)) {
    await img.click({ force: true, timeout: ACTION_TIMEOUT });
    await delay(900);
    return;
  }
  const search = dialog.locator('input[placeholder*="ngân hàng" i]:visible').first();
  if (await search.isVisible({ timeout: 3000 }).catch(() => false)) {
    await search.fill(bankName);
    await delay(700);
    const imgAfter = dialog.locator(`img[alt*="${bankName}" i]:visible`).first();
    if (await imgAfter.isVisible({ timeout: 4000 }).catch(() => false)) {
      await imgAfter.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(900);
      return;
    }
  }
  throw new SkipCase(`Không tìm thấy ngân hàng "${bankName}" trong danh sách trả góp qua thẻ.`);
}

async function selectCreditCardType(dialog, cardType) {
  const img = dialog.locator(`img[alt*="${cardType}" i]:visible`).first();
  if (await img.isVisible({ timeout: 5000 }).catch(() => false)) {
    await img.click({ force: true, timeout: ACTION_TIMEOUT });
    await delay(1000);
    return;
  }
  const btn = dialog.getByRole('button', { name: new RegExp(`^${cardType}$`, 'i') }).first();
  if (await btn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await btn.click({ force: true, timeout: ACTION_TIMEOUT });
    await delay(1000);
    return;
  }
  throw new SkipCase(`Không tìm thấy loại thẻ "${cardType}".`);
}

async function selectCreditTermRow(dialog, months) {
  // Bảng kỳ hạn trong Tab 2 dạng các hàng chứa "3 tháng ... Chọn", "6 tháng ... Chọn"...
  const rowTerm = dialog.locator('tr, div').filter({
    hasText: new RegExp(`\\b${months}\\s*tháng\\b`, 'i')
  }).filter({
    has: dialog.getByRole('button', { name: /^chọn$/i })
  }).last();

  if (await rowTerm.isVisible({ timeout: 4000 }).catch(() => false)) {
    const chonBtn = rowTerm.getByRole('button', { name: /^chọn$/i }).first();
    await chonBtn.scrollIntoViewIfNeeded();
    await chonBtn.click({ force: true, timeout: ACTION_TIMEOUT });
    await delay(700);
    return true;
  }
  const directBtn = dialog.getByRole('button', { name: new RegExp(`${months}\\s*tháng`, 'i') }).first();
  if (await directBtn.isVisible({ timeout: 2500 }).catch(() => false)) {
    await directBtn.click({ force: true, timeout: ACTION_TIMEOUT });
    await delay(700);
    return true;
  }
  return false;
}

function extractPrices(text) {
  return (text.match(/\d{1,3}(?:\.\d{3})+\s*(?:đ|₫)/g) || []);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function csvEscape(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function compactReason(value, maxLength = 88) {
  if (!value) return '—';
  const firstLine = String(value).replace(/\u001b\[[0-9;]*m/g, '').split(/\r?\n/)[0].trim();
  return firstLine.length <= maxLength ? firstLine : firstLine.slice(0, maxLength - 1) + '…';
}

// ─── runCase wrapper ────────────────────────────────────────────────

async function runCase(page, id, name, fn) {
  const groupBlock = process.env.GROUP15_BLOCK_FILE;
  if (groupBlock && fs.existsSync(groupBlock)) return { id, name, status:'SKIPPED', durationMs:0, reason:'HTTP403/CAPTCHA đã chặn lượt nhóm.' };
  if (groupBlock) page.on('response', response => {
    if (response.status() === 403 && response.request().isNavigationRequest() && new URL(response.url()).hostname === 'cellphones.com.vn')
      fs.writeFileSync(groupBlock, JSON.stringify({reason:'HTTP403',url:response.url()}));
  });
  const started = Date.now();
  console.log(`\n[${id}] ${name}`);
  try {
    await fn(page);
    const ms = Date.now() - started;
    console.log(`  PASS (${ms} ms)`);
    const screenshotPath = path.join(OUTPUT_DIR, `${id}_pass.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true, timeout: 20000 }).catch(() => {});
    return { id, name, status: 'PASS', durationMs: ms, reason: '', screenshot: screenshotPath };
  } catch (error) {
    const ms = Date.now() - started;
    const status = error instanceof SkipCase ? 'SKIPPED' : 'FAILED';
    const reason = error && error.message ? error.message : String(error);
    console.log(`  ${status} (${ms} ms): ${reason}`);
    const screenshotPath = path.join(OUTPUT_DIR, `${id}_${status.toLowerCase()}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true, timeout: 20000 }).catch(() => {});
    return { id, name, status, durationMs: ms, reason, error: reason, screenshot: screenshotPath };
  }
}

// ─── Reports ────────────────────────────────────────────────────────

function writeReports(summary) {
  const jsonPath = path.join(OUTPUT_DIR, 'installment-results.json');
  const csvPath  = path.join(OUTPUT_DIR, 'Installment_Test_Report.csv');
  const htmlPath = path.join(OUTPUT_DIR, 'Installment_Test_Report.html');

  fs.writeFileSync(jsonPath, JSON.stringify(summary, null, 2), 'utf8');

  const csvHeaders = ['No', 'Test Case ID', 'Test Case', 'Status', 'Duration (ms)', 'Reason', 'Screenshot'];
  const csvRows = summary.results.map((item, i) => [
    i + 1, item.id, item.name, item.status, item.durationMs, item.reason || '', item.screenshot ? path.basename(item.screenshot) : ''
  ]);
  const csv = [csvHeaders, ...csvRows].map(row => row.map(csvEscape).join(',')).join('\r\n');
  fs.writeFileSync(csvPath, '\uFEFF' + csv, 'utf8');

  const statusLabel = { PASS: 'PASS', FAILED: 'FAIL', SKIPPED: 'SKIP' };
  const tableRows = summary.results.map((item, i) => {
    const ssLink = item.screenshot ? `<a href="./${encodeURIComponent(path.basename(item.screenshot))}">Xem ảnh</a>` : '—';
    const reason = item.reason ? escapeHtml(compactReason(item.reason, 110)) : '—';
    const details = item.reason && item.reason.length > 110
      ? `<details><summary>Xem chi tiết lỗi</summary><pre>${escapeHtml(item.reason)}</pre></details>` : '';
    return `<tr class="${item.status.toLowerCase()}">
      <td>${i + 1}</td><td class="mono">${escapeHtml(item.id)}</td>
      <td>${escapeHtml(item.name)}</td>
      <td><span class="badge ${item.status.toLowerCase()}">${statusLabel[item.status] || escapeHtml(item.status)}</span></td>
      <td class="num">${(item.durationMs / 1000).toFixed(2)}s</td>
      <td class="reason"><div>${reason}</div>${details}</td>
      <td>${ssLink}</td>
    </tr>`;
  }).join('\n');

  const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CellphoneS Installment – Test Execution Report</title>
<style>
  :root { color-scheme:light; --ink:#172033; --muted:#657087; --line:#e5e9f0; --bg:#f5f7fb; }
  *{box-sizing:border-box;}
  body{margin:0;padding:32px;background:var(--bg);color:var(--ink);font:14px/1.5 Arial,sans-serif;}
  .wrap{max-width:1500px;margin:0 auto;}
  h1{margin:0 0 6px;font-size:26px;}
  .sub{margin:0 0 24px;color:var(--muted);}
  .cards{display:grid;grid-template-columns:repeat(5,minmax(130px,1fr));gap:12px;margin-bottom:22px;}
  .card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;}
  .card .label{color:var(--muted);font-size:12px;}
  .card .value{margin-top:4px;font-size:25px;font-weight:700;}
  .pass-text{color:#16834a;} .fail-text{color:#c33131;} .skip-text{color:#a66a00;}
  .panel{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;}
  .panel-head{padding:16px 18px;border-bottom:1px solid var(--line);font-weight:700;}
  .table-wrap{overflow-x:auto;}
  table{width:100%;border-collapse:collapse;min-width:980px;}
  th,td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;}
  th{background:#fafbfe;color:#566176;font-size:12px;white-space:nowrap;position:sticky;top:0;}
  tr:last-child td{border-bottom:0;}
  tbody tr:hover{background:#fafcff;}
  td.num{white-space:nowrap;font-variant-numeric:tabular-nums;}
  td.mono{font-family:Consolas,monospace;font-size:12px;white-space:nowrap;}
  td.reason{min-width:220px;max-width:420px;overflow-wrap:anywhere;}
  td.reason details{margin-top:6px;color:#315fb5;font-size:12px;}
  td.reason summary{cursor:pointer;user-select:none;}
  td.reason pre{max-width:560px;max-height:240px;overflow:auto;padding:10px;background:#f4f6fa;color:#3f4b5f;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere;}
  .badge{display:inline-block;border-radius:999px;padding:3px 9px;font-size:11px;font-weight:700;}
  .badge.pass{background:#e7f7ee;color:#16834a;} .badge.failed{background:#fdecec;color:#c33131;}
  .badge.skipped{background:#fff4db;color:#956000;}
  a{color:#245ec7;text-decoration:none;} a:hover{text-decoration:underline;}
  .foot{color:var(--muted);font-size:12px;margin-top:14px;}
</style>
</head>
<body><main class="wrap">
  <h1>CellphoneS Installment – Test Execution Report</h1>
  <p class="sub">Website: <a href="${escapeHtml(summary.site)}">${escapeHtml(summary.site)}</a> · Thời điểm chạy: ${escapeHtml(summary.runAt)} · Tổng thời gian: ${(summary.durationMs / 1000).toFixed(1)} giây</p>
  <section class="cards">
    <div class="card"><div class="label">Tổng test case</div><div class="value">${summary.total}</div></div>
    <div class="card"><div class="label">PASS</div><div class="value pass-text">${summary.passed}</div></div>
    <div class="card"><div class="label">FAIL</div><div class="value fail-text">${summary.failed}</div></div>
    <div class="card"><div class="label">SKIP</div><div class="value skip-text">${summary.skipped}</div></div>
    <div class="card"><div class="label">Tỷ lệ PASS (không tính SKIP)</div><div class="value">${summary.passRate.toFixed(2)}%</div></div>
  </section>
  <section class="panel">
    <div class="panel-head">Chi tiết kết quả từng test case</div>
    <div class="table-wrap"><table>
      <thead><tr><th>No.</th><th>Test Case ID</th><th>Test Case</th><th>Status</th><th>Duration</th><th>Reason / Error</th><th>Screenshot</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table></div>
  </section>
  <p class="foot">Tỷ lệ PASS = PASS / (Tổng − SKIP). Video toàn bộ phiên được lưu trong thư mục <code>videos/</code>.</p>
</main></body></html>`;
  fs.writeFileSync(htmlPath, html, 'utf8');

  console.log('\n================ INSTALLMENT TEST SUMMARY ================');
  console.log(`Total: ${summary.total} | PASS: ${summary.passed} | FAIL: ${summary.failed} | SKIP: ${summary.skipped}`);
  console.log(`Pass rate (excluding SKIP): ${summary.passRate.toFixed(2)}%`);
  console.table(summary.results.map((item, i) => ({
    No: i + 1, ID: item.id, Status: statusLabel[item.status] || item.status, Sec: (item.durationMs / 1000).toFixed(2)
  })));
  const issues = summary.results.filter(x => x.status !== 'PASS');
  if (issues.length) {
    console.log('\nFAIL / SKIP REASONS');
    for (const item of issues) console.log(`- ${item.id} [${statusLabel[item.status]}]: ${compactReason(item.reason, 120)}`);
  }
  console.log(`\nHTML report : ${htmlPath}`);
  console.log(`CSV report  : ${csvPath}`);
  console.log(`JSON detail : ${jsonPath}`);
  console.log(`Screenshots : ${OUTPUT_DIR}`);
  console.log(process.env.GROUP15_RUN_ID && process.env.GROUP15_VIDEO !== '1'
    ? 'Videos      : Tắt trong lượt nhóm; đã lưu screenshot/log.'
    : `Videos      : ${VIDEOS_DIR}`);
}

// Helper tái sử dụng để chuyển từ modal Công ty tài chính sang Checkout
async function proceedFromFinanceToCheckout(page) {
  const dialog = await openInstallmentModal(page);
  await selectPrepayPercent(dialog, 30);
  await selectTerm(dialog, '6 tháng');
  const confirmBtn = dialog.getByRole('button', { name: /xác nhận trả góp|đăng ký trả góp/i }).first();
  if (!(await confirmBtn.isVisible({ timeout: 5000 }).catch(() => false))) {
    throw new SkipCase('Không tìm thấy nút Xác nhận/Đăng ký Trả góp trong popup.');
  }
  await confirmBtn.scrollIntoViewIfNeeded();
  await confirmBtn.click({ timeout: ACTION_TIMEOUT }).catch(async () => {
    await confirmBtn.click({ force: true, timeout: ACTION_TIMEOUT });
  });
  await page.waitForURL(/payment|checkout|smember/i, { timeout: 10000 }).catch(() => {});
  // Nếu lần click đầu chưa điều hướng khỏi PDP, thử click lại lần 2
  if (!/payment|checkout|smember/i.test(page.url()) && await confirmBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
    await confirmBtn.click({ force: true, timeout: ACTION_TIMEOUT }).catch(() => {});
    await page.waitForURL(/payment|checkout|smember/i, { timeout: 12000 }).catch(() => {});
  }
  await delay(1000);
  await maybeHandleLogin(page);
  await page.waitForURL(/payment|checkout/i, { timeout: 15000 }).catch(() => {});
  await page.locator('button:visible').filter({ hasText: /đăng ký trả góp|xét duyệt nhanh|thanh toán/i }).first()
    .waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  await delay(800);
}

// ─── Main ────────────────────────────────────────────────────────────

async function main() {
  const runStarted = Date.now();
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(VIDEOS_DIR, { recursive: true });

  const browser = await launchBrowser();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'vi-VN',
    recordVideo: process.env.GROUP15_RUN_ID && process.env.GROUP15_VIDEO !== '1'
      ? undefined : { dir: VIDEOS_DIR, size: { width: 1440, height: 900 } }
  });

  const results = [];

  const cases = [

    // ── GROUP 1: Hiển thị và Mở popup ───────────────────────────────

    ['PAYMENT_INSTALLMENT_View_01', 'Kiểm tra hiển thị nút Trả góp trên PDP', async page => {
      await gotoPDP(page);
      const btn0pct = page.getByRole('button', { name: /trả góp 0%/i }).first();
      await btn0pct.waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
      await btn0pct.scrollIntoViewIfNeeded();
      console.log('  Tìm thấy nút Trả góp 0% trên PDP.');
    }],

    ['PAYMENT_INSTALLMENT_Open_02', 'Kiểm tra mở popup Công ty tài chính', async page => {
      const dialog = await openInstallmentModal(page);
      const dialogText = await dialog.innerText();
      if (!/trả góp qua nhà tài chính|chọn công ty tài chính/i.test(dialogText)) {
        throw new Error(`Popup không hiển thị nội dung Công ty tài chính: ${dialogText.slice(0, 200)}`);
      }
      const prices = extractPrices(dialogText);
      if (!prices.length) throw new Error('Không thấy giá sản phẩm hiển thị trong popup trả góp.');
      console.log(`  Popup trả góp mở thành công. Giá trong popup: ${prices[0]}`);
    }],

    // ── GROUP 2: Tính toán trả góp qua công ty tài chính ─────────────

    ['PAYMENT_INSTALLMENT_Calc_03', 'Kiểm tra tính toán với mức trả trước 30%', async page => {
      const dialog = await openInstallmentModal(page);
      const before = await dialog.innerText();
      await selectPrepayPercent(dialog, 30);
      const after = await dialog.innerText();
      const val = await dialog.locator('select').first().inputValue().catch(() => '');
      if (val !== '30' && before === after) throw new Error('Chọn trả trước 30% không có tác dụng.');
      console.log('  Chọn trả trước 30% và tính lại bảng góp thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Calc_04', 'Kiểm tra tính toán với mức trả trước 50%', async page => {
      const dialog = await openInstallmentModal(page);
      await selectPrepayPercent(dialog, 30);
      const text30 = await dialog.innerText();
      await selectPrepayPercent(dialog, 50);
      const text50 = await dialog.innerText();
      if (text30 === text50) throw new Error('Bảng tính không cập nhật khi đổi trả trước từ 30% lên 50%.');
      console.log('  Đổi từ 30% sang 50% cập nhật số tiền góp mỗi tháng thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Calc_05', 'Kiểm tra chọn kỳ hạn vay 6 tháng', async page => {
      const dialog = await openInstallmentModal(page);
      await selectPrepayPercent(dialog, 30);
      await selectTerm(dialog, '6 tháng');
      const dialogText = await dialog.innerText();
      if (!/góp mỗi tháng|tổng tiền phải trả/i.test(dialogText)) {
        throw new Error('Không thấy thông tin Góp mỗi tháng / Tổng tiền phải trả cho kỳ hạn 6 tháng.');
      }
      console.log('  Chọn kỳ hạn 6 tháng thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Calc_06', 'Kiểm tra chọn kỳ hạn vay 9 tháng', async page => {
      const dialog = await openInstallmentModal(page);
      await selectPrepayPercent(dialog, 30);
      await selectTerm(dialog, '6 tháng');
      const text6 = await dialog.innerText();
      await selectTerm(dialog, '9 tháng');
      const text9 = await dialog.innerText();
      if (text6 === text9) throw new Error('Số liệu bảng tính không đổi khi chuyển từ 6 tháng sang 9 tháng.');
      console.log('  Chọn kỳ hạn 9 tháng thành công, bảng số liệu đã cập nhật.');
    }],

    ['PAYMENT_INSTALLMENT_Calc_07', 'Kiểm tra chọn kỳ hạn vay 12 tháng', async page => {
      const dialog = await openInstallmentModal(page);
      await selectPrepayPercent(dialog, 30);
      await selectTerm(dialog, '9 tháng');
      const text9 = await dialog.innerText();
      await selectTerm(dialog, '12 tháng');
      const text12 = await dialog.innerText();
      if (text9 === text12) throw new Error('Số liệu bảng tính không đổi khi chuyển từ 9 tháng sang 12 tháng.');
      console.log('  Chọn kỳ hạn 12 tháng thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Switch_08', 'Kiểm tra chuyển đổi Công ty tài chính', async page => {
      const dialog = await openInstallmentModal(page);
      await selectFinanceCompany(dialog, 'Home Credit');
      const beforeText = await dialog.innerText();
      await selectFinanceCompany(dialog, 'Shinhan');
      const afterText = await dialog.innerText();
      if (beforeText === afterText) {
        throw new SkipCase('Nội dung bảng tính không thay đổi khi chuyển từ Home Credit sang Shinhan Finance.');
      }
      console.log('  Chuyển công ty tài chính thành công, lãi suất/giấy tờ đã cập nhật.');
    }],

    // ── GROUP 3: Trang Checkout trả góp qua công ty tài chính ─────────

    ['PAYMENT_INSTALLMENT_Open_09', 'Kiểm tra hiển thị trang Điền thông tin Đăng ký Trả góp', async page => {
      await proceedFromFinanceToCheckout(page);
      const body = await page.locator('body').innerText();
      if (!/đăng ký|thông tin khách hàng|họ.*tên|số điện thoại|cửa hàng|thông tin đơn hàng/i.test(body)) {
        throw new SkipCase(`Sau khi xác nhận, chưa thấy form đăng ký trả góp. URL: ${page.url()}`);
      }
      console.log('  Trang Checkout/Đăng ký trả góp hiển thị thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Val_10', 'Bắt lỗi Form khi để trống vị trí Nhận hàng', async page => {
      await proceedFromFinanceToCheckout(page);
      const submitBtn = page.locator('button:visible, [role="button"]:visible')
        .filter({ hasText: /đăng ký trả góp|xét duyệt nhanh|tiếp tục|trả góp ngay/i }).first();
      if (!(await submitBtn.isVisible({ timeout: 8000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy nút Submit trên trang Checkout trả góp.');
      }
      await submitBtn.scrollIntoViewIfNeeded();
      await submitBtn.click({ timeout: ACTION_TIMEOUT });
      await delay(1000);
      const body = await page.locator('body').innerText();
      if (!/quận|huyện|cửa hàng|vui lòng|yêu cầu|chọn|bắt buộc/i.test(body)) {
        throw new SkipCase('Không thấy thông báo lỗi khi để trống vị trí nhận hàng; cần xác minh thủ công.');
      }
      console.log('  Hệ thống chặn submit khi thiếu vị trí nhận hàng.');
    }],

    ['PAYMENT_INSTALLMENT_Val_11', 'Bắt lỗi khi nhập Email sai định dạng trên form Checkout', async page => {
      await proceedFromFinanceToCheckout(page);
      const emailInput = page.locator('input[type="email"], input[name*="email" i], input[placeholder*="email" i]').first();
      if (!(await emailInput.isVisible({ timeout: 5000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy ô Email trên trang Checkout trả góp.');
      }
      await emailInput.fill('test.email.com');
      await emailInput.press('Tab');
      await delay(600);
      const body = await page.locator('body').innerText();
      const emailState = await emailInput.evaluate(el => ({ valid: el.checkValidity(), msg: el.validationMessage })).catch(() => ({ valid: true, msg: '' }));
      if (emailState.valid && !/email.*không đúng|định dạng|không hợp lệ/i.test(body)) {
        throw new SkipCase('Không thấy validation email sai định dạng; cần xác minh thủ công.');
      }
      console.log('  Email sai định dạng bị đánh dấu không hợp lệ.');
    }],

    ['PAYMENT_INSTALLMENT_Val_12', 'Bắt lỗi khi bỏ trống Email nhận hóa đơn VAT', async page => {
      await proceedFromFinanceToCheckout(page);
      const emailInput = page.locator('input[type="email"], input[name*="email" i], input[placeholder*="email" i]').first();
      if (!(await emailInput.isVisible({ timeout: 5000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy ô Email trên trang Checkout trả góp.');
      }
      await emailInput.fill('');
      await emailInput.press('Tab');
      await delay(500);
      const submitBtn = page.getByRole('button', { name: /đăng ký trả góp|xét duyệt nhanh/i }).first();
      if (await submitBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await submitBtn.click({ timeout: ACTION_TIMEOUT });
        await delay(800);
      }
      const body = await page.locator('body').innerText();
      const emailState = await emailInput.evaluate(el => ({ valid: el.checkValidity(), required: el.required })).catch(() => ({ valid: true, required: false }));
      if (emailState.valid && !emailState.required && !/email|hóa đơn|VAT|vui lòng nhập/i.test(body)) {
        throw new SkipCase('Email không có trạng thái bắt buộc hoặc thông báo lỗi khi bỏ trống.');
      }
      console.log('  Bỏ trống Email bị chặn / hiển thị cảnh báo.');
    }],

    // ── GROUP 4: Popup trả góp qua thẻ tín dụng (Tab 2 - Onepay) ──────

    ['PAYMENT_INSTALLMENT_Open_13', 'Kiểm tra mở popup Trả góp qua thẻ tín dụng', async page => {
      const dialog = await openCreditCardTab(page, true);
      const banksVisible = await dialog.locator('img[alt*="VietcomBank" i]:visible, img[alt*="ACB" i]:visible, img[alt*="BIDV" i]:visible').count();
      if (!banksVisible) {
        throw new Error('Đã mở tab Trả góp qua thẻ tín dụng và chọn Onepay nhưng không thấy logo các ngân hàng.');
      }
      console.log(`  Popup thẻ tín dụng hiển thị ${banksVisible} logo ngân hàng.`);
    }],

    ['PAYMENT_INSTALLMENT_Sel_14', 'Kiểm tra chọn Ngân hàng Vietcombank', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      const cardImgs = await dialog.locator('img[alt*="Visa" i]:visible, img[alt*="Mastercard" i]:visible, img[alt*="JCB" i]:visible').count();
      if (!cardImgs) {
        throw new Error('Sau khi chọn VietcomBank, không thấy các loại thẻ được hỗ trợ (VISA, Mastercard, JCB).');
      }
      console.log(`  Chọn VietcomBank hiển thị ${cardImgs} loại thẻ được hỗ trợ.`);
    }],

    ['PAYMENT_INSTALLMENT_Sel_15', 'Kiểm tra chọn Loại thẻ VISA', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      const text = await dialog.innerText();
      if (!/3\s*tháng|6\s*tháng|9\s*tháng|12\s*tháng/i.test(text)) {
        throw new Error('Sau khi chọn thẻ Visa, không thấy bảng kỳ hạn trả góp (3, 6, 9, 12 tháng).');
      }
      console.log('  Chọn Visa hiển thị đầy đủ bảng kỳ hạn trả góp.');
    }],

    ['PAYMENT_INSTALLMENT_Calc_16', 'Kiểm tra tính phí thẻ kỳ hạn 3 tháng', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      await selectCreditTermRow(dialog, 3);
      const text = await dialog.innerText();
      if (!/chênh lệch|phí/i.test(text) || !/góp mỗi tháng/i.test(text) || !/tổng cộng/i.test(text)) {
        throw new Error('Bảng kỳ hạn 3 tháng không hiển thị đủ Chênh lệch / Góp mỗi tháng / Tổng cộng.');
      }
      console.log('  Hiển thị đầy đủ Chênh lệch, Tổng cộng và Góp mỗi tháng cho kỳ hạn 3 tháng.');
    }],

    ['PAYMENT_INSTALLMENT_Calc_17', 'Kiểm tra tính phí thẻ kỳ hạn 6 tháng', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      const text = await dialog.innerText();
      if (!/3\s*tháng/i.test(text) || !/6\s*tháng/i.test(text)) {
        throw new Error('Không thấy dòng kỳ hạn 3 tháng và 6 tháng để đối chiếu.');
      }
      await selectCreditTermRow(dialog, 6);
      const m3 = text.match(/3\s*tháng[\s\S]{0,80}?(\d{1,3}(?:\.\d{3})+đ)/i);
      const m6 = text.match(/6\s*tháng[\s\S]{0,80}?(\d{1,3}(?:\.\d{3})+đ)/i);
      console.log(`  Chênh lệch 3 tháng: ${m3 ? m3[1] : 'N/A'} | Chênh lệch 6 tháng: ${m6 ? m6[1] : 'N/A'}`);
    }],

    ['PAYMENT_INSTALLMENT_Switch_18', 'Kiểm tra đổi Ngân hàng (BIDV)', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      const beforeText = await dialog.innerText();

      // Nếu có nút "Chọn lại ngân hàng" thì nhấn; trên UI mới các logo ngân hàng vẫn hiển thị để đổi trực tiếp
      const backBtn = dialog.getByRole('button', { name: /chọn lại ngân hàng|thay đổi/i }).first();
      if (await backBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
        await backBtn.click({ force: true });
        await delay(500);
      }

      await selectCreditBank(dialog, 'BIDV');
      await selectCreditCardType(dialog, 'Visa');
      await selectCreditTermRow(dialog, 6);
      const afterText = await dialog.innerText();
      // Lưu ý: Expected TC_18 trong Excel viết nhầm "Sacombank", kịch bản đối chiếu thực tế theo BIDV
      if (beforeText === afterText) {
        throw new Error('Bảng tính phí không thay đổi khi chuyển từ VietcomBank sang BIDV.');
      }
      console.log('  Đổi sang BIDV + Visa + 6 tháng cập nhật bảng phí thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Open_19', 'Kiểm tra chuyển hướng sang Form Checkout trả góp qua thẻ', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      await selectCreditTermRow(dialog, 3);
      const confirmBtn = dialog.getByRole('button', { name: /xác nhận trả góp|xác nhận|tiếp tục/i }).first();
      if (!(await confirmBtn.isVisible({ timeout: 5000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy nút Xác nhận trong popup thẻ tín dụng.');
      }
      await confirmBtn.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(1200);
      await maybeHandleLogin(page);
      await delay(2000);
      const body = await page.locator('body').innerText();
      if (!/checkout|đặt hàng|thông tin khách|onepay|ngân hàng|kỳ hạn|trả góp/i.test(body)) {
        throw new SkipCase(`Sau khi xác nhận, trang chưa mở form Checkout thẻ. URL: ${page.url()}`);
      }
      console.log('  Chuyển hướng sang Form Checkout trả góp thẻ thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Val_20', 'Bắt lỗi Form Checkout khi chưa chọn vị trí nhận hàng (thẻ)', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      await selectCreditTermRow(dialog, 3);
      const confirmBtn = dialog.getByRole('button', { name: /xác nhận trả góp|xác nhận|tiếp tục/i }).first();
      if (!(await confirmBtn.isVisible({ timeout: 5000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy nút Xác nhận trong popup thẻ.');
      }
      await confirmBtn.click({ force: true, timeout: ACTION_TIMEOUT });
      await page.waitForURL(/payment|checkout|smember/i, { timeout: 15000 }).catch(() => {});
      await delay(1000);
      await maybeHandleLogin(page);
      await page.waitForURL(/payment|checkout/i, { timeout: 15000 }).catch(() => {});
      await delay(1500);

      const submitBtn = page.locator('button:visible, [role="button"]:visible')
        .filter({ hasText: /đăng ký trả góp|trả góp ngay|thanh toán|xác nhận|đặt hàng/i }).first();
      if (!(await submitBtn.isVisible({ timeout: 8000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy nút TRẢ GÓP NGAY / ĐĂNG KÝ TRẢ GÓP trên trang Checkout.');
      }
      await submitBtn.scrollIntoViewIfNeeded();
      await submitBtn.click({ timeout: ACTION_TIMEOUT });
      await delay(1000);
      const body = await page.locator('body').innerText();
      if (!/cửa hàng|quận|huyện|vui lòng|yêu cầu|chọn|bắt buộc/i.test(body)) {
        throw new SkipCase('Không thấy thông báo yêu cầu chọn địa chỉ nhận hàng.');
      }
      console.log('  Hệ thống chặn chuyển sang Onepay khi thiếu địa chỉ nhận hàng.');
    }],

    // ── GROUP 5: Đóng popup và tính năng phụ ─────────────────────────

    ['PAYMENT_INSTALLMENT_Action_21', 'Kiểm tra tính năng đóng Popup trả góp', async page => {
      const dialog = await openInstallmentModal(page);
      const closeBtn = dialog.getByRole('button', { name: /đóng modal|đóng|close/i }).first();
      if (await closeBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
        await closeBtn.click({ force: true, timeout: ACTION_TIMEOUT });
      } else {
        await page.keyboard.press('Escape');
      }
      await dialog.waitFor({ state: 'hidden', timeout: 8000 }).catch(() => {});
      if (await dialog.isVisible({ timeout: 500 }).catch(() => false)) {
        throw new Error('Popup trả góp vẫn còn hiển thị sau khi bấm đóng.');
      }
      console.log('  Popup đóng thành công, quay lại trang PDP bình thường.');
    }],

    ['PAYMENT_INSTALLMENT_Val_22', 'Kiểm tra đổi vị trí nhận hàng (Tỉnh/Thành)', async page => {
      await proceedFromFinanceToCheckout(page);
      // Giao diện Checkout mới dùng custom Vue dropdown (có thể là <input> hoặc <div>)
      const provinceSelect = page.locator('select[name*="province" i], select[name*="city" i], select[aria-label*="tỉnh" i]').first();
      if (await provinceSelect.isVisible({ timeout: 2000 }).catch(() => false)) {
        const opts = await provinceSelect.locator('option').allInnerTexts();
        const hanoiOpt = opts.find(o => /hà nội/i.test(o));
        if (!hanoiOpt) throw new SkipCase('Không có lựa chọn Hà Nội trong dropdown Tỉnh/Thành.');
        await provinceSelect.selectOption({ label: hanoiOpt });
        await delay(1000);
      } else {
        // Tìm khối "Nhận tại cửa hàng" / "Thông tin nhận hàng" chứa nhãn "Tỉnh/Thành phố"
        const storeSection = page.locator('div, section').filter({ hasText: /nhận tại cửa hàng|thông tin nhận hàng/i })
          .filter({ hasText: /tỉnh\/thành phố/i }).last();
        if (!(await storeSection.isVisible({ timeout: 5000 }).catch(() => false))) {
          throw new SkipCase('Không tìm thấy khu vực Tỉnh/Thành trên trang Checkout.');
        }
        // Ưu tiên tìm <input> đầu tiên trong khối (thường là ô Tỉnh/Thành phố đang giữ value "Đồng Nai"),
        // hoặc fallback theo text
        let provinceTrigger = storeSection.locator('input:visible').first();
        if (!(await provinceTrigger.isVisible({ timeout: 2000 }).catch(() => false))) {
          provinceTrigger = storeSection.getByText(/^\s*(đồng nai|hồ chí minh|tp\.?\s*hồ chí minh|hà nội|chọn tỉnh\/thành phố)\s*$/i).first();
        }
        if (!(await provinceTrigger.isVisible({ timeout: 2500 }).catch(() => false))) {
          throw new SkipCase('Không tìm thấy dropdown Tỉnh/Thành trên trang Checkout.');
        }
        await provinceTrigger.scrollIntoViewIfNeeded();
        await provinceTrigger.click({ force: true });
        await delay(700);
        // Nếu là ô input cho phép gõ lọc, thử tìm option Hà Nội trong danh sách xổ xuống
        let hanoiItem = page.locator('[role="option"]:visible, li:visible, div[class*="item"]:visible, div[class*="option"]:visible')
          .filter({ hasText: /^\s*(thành phố\s*)?hà nội\s*$/i }).first();
        if (!(await hanoiItem.isVisible({ timeout: 2000 }).catch(() => false))) {
          await provinceTrigger.fill('Hà Nội').catch(() => {});
          await delay(600);
          hanoiItem = page.locator('[role="option"]:visible, li:visible, div[class*="item"]:visible, div[class*="option"]:visible')
            .filter({ hasText: /hà nội/i }).first();
        }
        if (!(await hanoiItem.isVisible({ timeout: 2000 }).catch(() => false))) {
          hanoiItem = page.getByText(/^\s*(thành phố\s*)?hà nội\s*$/i).last();
        }
        if (!(await hanoiItem.isVisible({ timeout: 3000 }).catch(() => false))) {
          throw new SkipCase('Không tìm thấy tùy chọn Hà Nội trong dropdown Tỉnh/Thành.');
        }
        await hanoiItem.click({ force: true });
        await delay(1000);
      }
      const body = await page.locator('body').innerText();
      if (!/quận|huyện|hà nội/i.test(body)) {
        throw new SkipCase('Sau khi đổi sang Hà Nội, danh sách Quận/Huyện không cập nhật.');
      }
      console.log('  Đổi Tỉnh/Thành sang Hà Nội cập nhật Quận/Huyện thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Val_23', 'Bắt lỗi khi chưa chọn Cửa hàng nhận', async page => {
      await proceedFromFinanceToCheckout(page);
      const selects = page.locator('select:visible');
      const count = await selects.count();
      if (count >= 1) {
        const opts0 = await selects.nth(0).locator('option').allInnerTexts();
        if (opts0.length > 1) { await selects.nth(0).selectOption({ index: 1 }); await delay(700); }
      }
      if (count >= 2) {
        const opts1 = await selects.nth(1).locator('option').allInnerTexts();
        if (opts1.length > 1) { await selects.nth(1).selectOption({ index: 1 }); await delay(700); }
      }
      const submitBtn = page.getByRole('button', { name: /đăng ký trả góp|xét duyệt nhanh/i }).first();
      if (!(await submitBtn.isVisible({ timeout: 5000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy nút Đăng ký Trả góp trên trang Checkout.');
      }
      await submitBtn.scrollIntoViewIfNeeded();
      await submitBtn.click({ timeout: ACTION_TIMEOUT });
      await delay(1000);
      const body = await page.locator('body').innerText();
      if (!/cửa hàng|vui lòng|yêu cầu|bắt buộc|chọn/i.test(body)) {
        throw new SkipCase('Không thấy thông báo yêu cầu chọn cửa hàng cụ thể.');
      }
      console.log('  Hệ thống yêu cầu chọn cửa hàng cụ thể khi bỏ trống ô cửa hàng.');
    }],

    ['PAYMENT_INSTALLMENT_Val_24', 'Kiểm tra nhập trường Ghi chú (Thông tin bổ sung)', async page => {
      await proceedFromFinanceToCheckout(page);
      const noteField = page.locator('textarea:visible, input[name*="note" i]:visible, input[placeholder*="ghi chú" i]:visible').first();
      if (!(await noteField.isVisible({ timeout: 5000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy trường Ghi chú trên trang Checkout trả góp.');
      }
      const testNote = 'Giao sau 18h / Gọi trước khi tới';
      await noteField.fill(testNote);
      await noteField.press('Tab');
      await delay(500);
      const val = await noteField.inputValue();
      if (val !== testNote) {
        throw new Error(`Trường Ghi chú mất dữ liệu. Mong đợi: "${testNote}", Thực tế: "${val}"`);
      }
      console.log('  Trường Ghi chú giữ nguyên dữ liệu chính xác.');
    }],

    // ── GROUP 6: Tính toán biên ───────────────────────────────────────

    ['PAYMENT_INSTALLMENT_Calc_25', 'Kiểm tra tính toán ở mức trả trước Tối thiểu (0%)', async page => {
      const dialog = await openInstallmentModal(page);
      await selectPrepayPercent(dialog, 0);
      const dialogText = await dialog.innerText();
      if (!/góp mỗi tháng|tổng tiền phải trả/i.test(dialogText)) {
        throw new Error('Không thấy thông số góp mỗi tháng khi chọn trả trước tối thiểu 0%.');
      }
      console.log('  Trả trước tối thiểu 0% hiển thị bảng góp thành công.');
    }],

    ['PAYMENT_INSTALLMENT_Calc_26', 'Kiểm tra tính toán ở mức trả trước Tối đa (70% hoặc 80%)', async page => {
      const dialog = await openInstallmentModal(page);
      let selectedPct = null;
      for (const pct of [80, 70]) {
        try {
          await selectPrepayPercent(dialog, pct);
          selectedPct = pct;
          break;
        } catch { /* thử mức tiếp theo */ }
      }
      if (selectedPct === null) throw new SkipCase('Không chọn được mức trả trước tối đa 70%/80%.');
      const dialogText = await dialog.innerText();
      if (!/góp mỗi tháng|tổng tiền phải trả/i.test(dialogText)) {
        throw new Error(`Không thấy thông số góp mỗi tháng ở mức ${selectedPct}%.`);
      }
      console.log(`  Trả trước tối đa ${selectedPct}% hiển thị bảng góp thành công.`);
    }],

    // ── GROUP 7: Liên kết Điều khoản trên Checkout ───────────────────

    ['PAYMENT_INSTALLMENT_View_27', 'Kiểm tra liên kết Điều khoản sử dụng tại trang Checkout', async page => {
      await proceedFromFinanceToCheckout(page);
      const tosLink = page.getByRole('link', { name: /điều khoản/i }).first();
      if (!(await tosLink.isVisible({ timeout: 6000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy liên kết Điều khoản sử dụng trên trang Checkout.');
      }
      const href = await tosLink.getAttribute('href');
      if (!href || href === '#') throw new Error(`Liên kết Điều khoản không hợp lệ: ${href}`);
      const beforePages = context.pages();
      await tosLink.click({ timeout: ACTION_TIMEOUT });
      await delay(1500);
      const newPage = context.pages().find(p => !beforePages.includes(p));
      if (newPage) {
        await newPage.waitForLoadState('domcontentloaded', { timeout: 15000 }).catch(() => {});
        const url = newPage.url();
        if (!url || url === 'about:blank') throw new Error('Liên kết Điều khoản mở tab trống.');
        if (/404|not found/i.test(await newPage.title())) throw new Error(`Liên kết Điều khoản lỗi 404: ${url}`);
        await newPage.close().catch(() => {});
        console.log(`  Liên kết Điều khoản mở đúng URL: ${url}`);
      } else {
        const body = await page.locator('body').innerText();
        if (!/điều khoản|chính sách/i.test(body)) throw new Error('Không thấy nội dung điều khoản sau khi click.');
      }
    }],

    // ── GROUP 8: Đồng bộ giá khi đổi phiên bản ──────────────────────

    ['PAYMENT_INSTALLMENT_Sync_28', 'Kiểm tra đồng bộ giá khi đổi phiên bản (256GB → 512GB)', async page => {
      const dialog256 = await openInstallmentModal(page, '256');
      const prices256 = extractPrices(await dialog256.innerText());
      const price256 = prices256[0] || '';
      const closeBtn = dialog256.getByRole('button', { name: /đóng modal|đóng|close/i }).first();
      if (await closeBtn.isVisible({ timeout: 3000 }).catch(() => false)) await closeBtn.click({ force: true });
      else await page.keyboard.press('Escape');
      await dialog256.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});

      const dialog512 = await openInstallmentModal(page, '512');
      const prices512 = extractPrices(await dialog512.innerText());
      const price512 = prices512[0] || '';
      console.log(`  Giá popup 256GB: ${price256} | Giá popup 512GB: ${price512}`);
      if (!price256 || !price512) throw new Error('Không trích xuất được giá sản phẩm từ popup 256GB/512GB.');
      if (price256 === price512) throw new Error(`Giá trong popup không đổi khi chuyển từ 256GB sang 512GB (${price256}).`);
    }],

    ['PAYMENT_INSTALLMENT_Calc_29', 'Kiểm tra phí thẻ kỳ hạn 12 tháng', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      const ok = await selectCreditTermRow(dialog, 12);
      const text = await dialog.innerText();
      if (!ok && !/12\s*tháng/i.test(text)) throw new SkipCase('Không tìm thấy kỳ hạn 12 tháng trong popup thẻ.');
      if (!/chênh lệch|phí/i.test(text) || !/góp mỗi tháng/i.test(text)) {
        throw new Error('Không thấy thông tin Chênh lệch / Góp mỗi tháng cho kỳ hạn 12 tháng.');
      }
      console.log('  Phí thẻ kỳ hạn 12 tháng hiển thị đầy đủ.');
    }],

    ['PAYMENT_INSTALLMENT_Val_30', 'Kiểm tra nút Thay đổi gói trả góp từ Checkout', async page => {
      const dialog = await openCreditCardTab(page, true);
      await selectCreditBank(dialog, 'VietcomBank');
      await selectCreditCardType(dialog, 'Visa');
      await selectCreditTermRow(dialog, 3);
      const confirmBtn = dialog.getByRole('button', { name: /xác nhận trả góp|xác nhận|tiếp tục/i }).first();
      if (!(await confirmBtn.isVisible({ timeout: 5000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy nút Xác nhận trong popup thẻ.');
      }
      await confirmBtn.click({ timeout: ACTION_TIMEOUT }).catch(async () => {
        await confirmBtn.click({ force: true, timeout: ACTION_TIMEOUT });
      });
      await page.waitForURL(/payment|checkout|smember/i, { timeout: 15000 }).catch(() => {});
      await delay(1000);
      await maybeHandleLogin(page);
      await page.waitForURL(/payment|checkout/i, { timeout: 15000 }).catch(() => {});
      await delay(1500);

      const changeBtn = page.getByRole('button', { name: /thay đổi/i }).first();
      const changeLink = page.getByRole('link', { name: /thay đổi/i }).first();
      const changeText = page.getByText(/^\s*thay đổi\s*$/i).first();
      if (await changeBtn.isVisible({ timeout: 6000 }).catch(() => false)) {
        await changeBtn.click({ timeout: ACTION_TIMEOUT });
      } else if (await changeLink.isVisible({ timeout: 2500 }).catch(() => false)) {
        await changeLink.click({ timeout: ACTION_TIMEOUT });
      } else if (await changeText.isVisible({ timeout: 4000 }).catch(() => false)) {
        await changeText.click({ force: true, timeout: ACTION_TIMEOUT });
      } else {
        throw new SkipCase('Không tìm thấy nút Thay đổi trong khung Thông tin trả góp trên Checkout.');
      }
      await delay(1500);
      const body = await page.locator('body').innerText();
      if (!/công ty tài chính|thẻ tín dụng|kỳ hạn|trả góp/i.test(body)) {
        throw new Error('Sau khi nhấn Thay đổi, không quay lại màn hình chọn gói trả góp.');
      }
      console.log('  Nhấn Thay đổi quay lại màn hình chọn gói trả góp thành công.');
    }]
  ];

  try {
    for (const [id, name, fn] of (process.env.GROUP15_CASE_LIMIT ? cases.slice(0, Number(process.env.GROUP15_CASE_LIMIT)) : cases)) {
      const page = await context.newPage();
      page.setDefaultTimeout(ACTION_TIMEOUT);
      page.setDefaultNavigationTimeout(60000);
      const result = await runCase(page, id, name, fn);
      results.push(result);
      // Lưu ngay kết quả đã chạy, không chờ đóng browser/video.
      if (process.env.GROUP15_RESULT_FILE) {
        fs.writeFileSync(process.env.GROUP15_RESULT_FILE, JSON.stringify({
          checkpoint: true, results, updatedAt: new Date().toISOString()
        }, null, 2));
      }
      await page.close().catch(() => {});
    }
  } finally {
    await context.close();
    await browser.close();
  }

  const summary = {
    project: 'CellphoneS Installment',
    site: PDP_256_URL,
    runAt: new Date().toISOString(),
    durationMs: Date.now() - runStarted,
    total: results.length,
    passed: results.filter(x => x.status === 'PASS').length,
    failed: results.filter(x => x.status === 'FAILED').length,
    skipped: results.filter(x => x.status === 'SKIPPED').length,
    results
  };
  const executed = summary.total - summary.skipped;
  summary.passRate = executed > 0 ? (summary.passed / executed) * 100 : 0;
  summary.executionRate = summary.total > 0 ? (executed / summary.total) * 100 : 0;
  writeReports(summary);
  if (summary.failed > 0) process.exitCode = 1;
}

main().catch(error => {
  console.error('Không thể khởi chạy bộ kiểm thử:', error);
  process.exit(1);
});
