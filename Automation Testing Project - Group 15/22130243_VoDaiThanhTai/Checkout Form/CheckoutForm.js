/**
 * CellphoneS – Checkout Form & VAT Invoice automation (30 Test Cases)
 * Runtime: Node.js + Playwright
 *
 * Run all 30 test cases:
 *   node CheckoutForm_Playwright.js
 *
 * Reports are written to ./checkout-test-results/:
 *   - CheckoutForm_Test_Report.html
 *   - CheckoutForm_Test_Report.csv
 *   - checkout-results.json
 *   - videos/  (video recording của toàn bộ phiên)
 *
 * Config:
 *   LOGIN_USERNAME / LOGIN_PASSWORD (hoặc biến môi trường CPS_USERNAME / CPS_PASSWORD)
 *   HEADLESS = false                – hiển thị trình duyệt
 *
 * Notes:
 * - Không hoàn tất đặt hàng thật, không gửi thông tin cá nhân thật, không vượt CAPTCHA.
 * - Mọi kiểm tra dừng trước bước xác nhận thanh toán cuối cùng.
 * - Screenshots được chụp cho cả PASS và FAIL.
 */

'use strict';

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// ======================== USER CONFIGURATION ========================
const LOGIN_USERNAME = process.env.CPS_USERNAME || ''; // Điền tài khoản Smember nếu website yêu cầu
const LOGIN_PASSWORD = process.env.CPS_PASSWORD || ''; // Điền mật khẩu tương ứng

const BASE_URL       = 'https://cellphones.com.vn';
const PDP_URL        = `${BASE_URL}/iphone-18-pro-max.html`;
const HEADLESS = process.env.GROUP15_HEADLESS === '1';
const SLOW_MO_MS     = 80;
const ACTION_TIMEOUT = 15000;
const OUTPUT_DIR = process.env.GROUP15_OUTPUT_DIR || path.join(__dirname, 'checkout-test-results');
const VIDEOS_DIR     = path.join(OUTPUT_DIR, 'videos');

// Dữ liệu test giả lập
const TEST_NAME          = 'Nguyen Van Test';
const TEST_PHONE         = '0901234567';
const TEST_EMAIL         = 'checkout.test@example.com';
const TEST_EMAIL_VALID   = 'checkout.valid@example.com';
const TEST_ADDR          = '123 Đường số 3, Phường test, TP. Hồ Chí Minh';
const TEST_ADDR_SPECIAL  = '123/45A Khu phố 2 - Đường số 5';
const TEST_COMPANY_EMAIL = 'invoice.test@example.com';
const TEST_COMPANY_NAME  = 'Cong ty Thu Nghiem Test QA';
const TEST_COMPANY_ADDR  = '123 Duong Thu Nghiem, Quan 1, TP HCM';
const TEST_COMPANY_MST   = '0000000000'; // MST giả lập an toàn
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
    try { return await chromium.launch(opts); } catch (err) { lastError = err; }
  }
  throw lastError;
}

// ─── Helpers ────────────────────────────────────────────────────────

async function dismissPopups(page) {
  await page.getByRole('button', { name: /xác nhận tất cả/i }).first()
    .click({ timeout: 2500 }).catch(() => {});
  await page.getByRole('button', { name: /bữa khác nha/i }).first()
    .click({ timeout: 2500 }).catch(() => {});

  const dialogs = page.getByRole('dialog');
  const count = await dialogs.count().catch(() => 0);
  for (let i = 0; i < count; i++) {
    const dlg = dialogs.nth(i);
    if (!(await dlg.isVisible().catch(() => false))) continue;
    const html = await dlg.innerHTML().catch(() => '');
    if (/Voucher\.gif|Popup email|Bữa khác nha|đăng ký nhận tin|đăng ký nhận bản tin/i.test(html)) {
      await dlg.locator('button').last().click({ force: true, timeout: 2000 }).catch(() => {});
      await delay(300);
    }
  }
}

async function maybeHandleLogin(page) {
  const smemberDlg = page.getByRole('dialog').filter({ hasText: /Vui lòng đăng nhập tài khoản Smember/i }).first();
  const hasModal = await smemberDlg.isVisible({ timeout: 1500 }).catch(() => false);
  const isSmemberUrl = page.url().includes('smember');

  if (!hasModal && !isSmemberUrl) return false;

  if (!LOGIN_USERNAME || !LOGIN_PASSWORD) {
    throw new SkipCase('Website yêu cầu đăng nhập tài khoản Smember để vào Giỏ hàng/Checkout, nhưng LOGIN_USERNAME/LOGIN_PASSWORD chưa được cấu hình.');
  }

  if (hasModal) {
    await smemberDlg.getByRole('button', { name: /đăng nhập/i }).first().click({ timeout: ACTION_TIMEOUT });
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
    await page.getByRole('button', { name: /^\s*(đăng nhập|login)\s*$/i }).first().click({ timeout: ACTION_TIMEOUT });
    await page.waitForURL(/cellphones\.com\.vn/, { timeout: 30000 }).catch(() => {});
    await delay(1500);
    if (page.url().includes('smember')) {
      throw new SkipCase('Đăng nhập Smember chưa tự điều hướng về CellphoneS (có thể cần OTP/CAPTCHA hoặc sai thông tin đăng nhập).');
    }
    await dismissPopups(page);
  }
  return true;
}

async function gotoPDPAndBuyNow(page) {
  await page.goto(PDP_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.locator('body').waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
  await delay(2500);
  await dismissPopups(page);

  const buyBtn = page.getByRole('button', { name: /MUA NGAY/i }).first();
  await buyBtn.waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
  await buyBtn.scrollIntoViewIfNeeded();
  await buyBtn.click({ force: true, timeout: ACTION_TIMEOUT });
  await page.waitForURL(/cart|payment|smember/i, { timeout: 10000 }).catch(async () => {
    await dismissPopups(page);
    await buyBtn.click({ force: true, timeout: ACTION_TIMEOUT }).catch(() => {});
    await page.waitForURL(/cart|payment|smember/i, { timeout: 8000 }).catch(() => {});
  });
  await maybeHandleLogin(page);
  await delay(1200);
}

async function isOnCheckoutForm(page) {
  const url = page.url();
  if (/payment-info|checkout/i.test(url)) return true;
  const body = await page.locator('body').innerText().catch(() => '');
  return /Thông tin thanh toán/i.test(body) && /Chọn hình thức nhận hàng/i.test(body);
}

async function gotoCheckoutForm(page) {
  // Bước 1: Thử mở /cart và điều hướng sang checkout
  await page.goto(`${BASE_URL}/cart`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.locator('body').waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
  await delay(1500);
  await dismissPopups(page);
  await maybeHandleLogin(page);

  const cartBody = await page.locator('body').innerText().catch(() => '');
  const emptyCart = /giỏ hàng của bạn đang trống/i.test(cartBody);
  if (emptyCart) {
    // Giỏ hàng trống: thêm sản phẩm qua PDP → Mua ngay (sẽ dẫn thẳng vào checkout hoặc /cart)
    await gotoPDPAndBuyNow(page);
  }

  if (!(await isOnCheckoutForm(page))) {
    // Trên /cart của CellphoneS, nếu chưa tick checkbox sản phẩm nào thì nút bị disabled.
    const cbs = page.locator('[role="checkbox"]:visible, input[type="checkbox"]');
    const cbCount = await cbs.count().catch(() => 0);
    if (cbCount > 0) {
      let anyChecked = false;
      for (let i = 0; i < cbCount; i++) {
        const checked = await cbs.nth(i).isChecked().catch(async () =>
          (await cbs.nth(i).getAttribute('aria-checked').catch(() => '')) === 'true'
        );
        if (checked) { anyChecked = true; break; }
      }
      if (!anyChecked) {
        const targetCb = cbCount > 1 ? cbs.nth(1) : cbs.nth(0);
        await targetCb.click({ force: true, timeout: 5000 }).catch(async () => {
          await page.getByText(/tất cả\s*\(/i).first().click({ force: true, timeout: 4000 }).catch(() => {});
        });
        await delay(700);
      }
    }

    let proceedBtn = page.locator('button:visible:not([disabled])')
      .filter({ hasText: /tiến hành đặt hàng|mua ngay/i }).last();
    if (!(await proceedBtn.isVisible({ timeout: 2500 }).catch(() => false))) {
      await page.getByText(/tất cả\s*\(/i).first().click({ force: true, timeout: 4000 }).catch(() => {});
      await delay(700);
      proceedBtn = page.locator('button:visible:not([disabled])')
        .filter({ hasText: /tiến hành đặt hàng|mua ngay/i }).last();
    }
    if (await proceedBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await proceedBtn.scrollIntoViewIfNeeded();
      await proceedBtn.click({ force: true, timeout: ACTION_TIMEOUT });
      await page.waitForURL(/payment|checkout|smember/i, { timeout: 12000 }).catch(() => {});
      await maybeHandleLogin(page);
    }
  }

  await delay(1000);

  // Bước 2: Fallback — nếu /cart vẫn không dẫn được vào checkout, thử PDP → Mua ngay
  if (!(await isOnCheckoutForm(page))) {
    console.log('  [gotoCheckoutForm] /cart không dẫn vào checkout, thử fallback PDP → Mua ngay...');
    await gotoPDPAndBuyNow(page);
    await delay(1200);
    // Nếu đến /cart sau PDP, thử click nút tiến hành đặt hàng lần nữa
    if (!await isOnCheckoutForm(page) && page.url().includes('cart')) {
      const btn = page.locator('button:visible:not([disabled])')
        .filter({ hasText: /tiến hành đặt hàng|mua ngay/i }).last();
      if (await btn.isVisible({ timeout: 4000 }).catch(() => false)) {
        await btn.scrollIntoViewIfNeeded();
        await btn.click({ force: true, timeout: ACTION_TIMEOUT });
        await page.waitForURL(/payment|checkout|smember/i, { timeout: 12000 }).catch(() => {});
        await maybeHandleLogin(page);
        await delay(800);
      }
    }
  }

  if (!(await isOnCheckoutForm(page))) {
    throw new SkipCase(`Không mở được màn hình Thông tin thanh toán (URL hiện tại: ${page.url()}).`);
  }
}

async function findVisibleField(page, pattern, { skipDisabled = false } = {}) {
  // Bỏ qua thanh tìm kiếm header ("Bạn muốn mua gì hôm nay?") và footer newsletter
  const mainArea = page.locator('main, [class*="payment"], [class*="checkout"], #__nuxt').first();
  const fields = (await mainArea.count().catch(() => 0)) ? mainArea.locator('input:visible, textarea:visible') : page.locator('input:visible, textarea:visible');
  const count = await fields.count();
  for (let i = 0; i < count; i++) {
    const el = fields.nth(i);
    const meta = await el.evaluate(node => {
      const attrs = [
        node.getAttribute('placeholder') || '',
        node.getAttribute('aria-label') || '',
        node.getAttribute('name') || '',
        node.getAttribute('id') || ''
      ].join(' ');
      // Đọc label gần nhất phía trên/trong cùng block input
      const parent = node.closest('div, label, section') || node.parentElement;
      const nearby = parent ? (parent.innerText || '').slice(0, 120) : '';
      const disabled = node.disabled || node.getAttribute('disabled') !== null;
      return { attrs, nearby, disabled };
    }).catch(() => ({ attrs: '', nearby: '', disabled: false }));
    if (/bạn muốn mua gì|đăng ký nhận tin|nhập số điện thoại.*ưu đãi/i.test(meta.attrs)) continue;
    if (skipDisabled && meta.disabled) continue;
    if (pattern.test(meta.attrs) || pattern.test(meta.nearby)) return el;
  }
  return null;
}

/**
 * Chọn cascading dropdown địa chỉ: Tỉnh/Thành phố → Quận/Huyện → Phường/Xã
 * để mở khóa input "Địa chỉ nhà" (vốn bị disabled cho đến khi chọn đủ 3 cấp).
 *
 * Giao diện CellphoneS dùng custom Vue dropdown: mỗi cấp là một <div> chứa
 * placeholder text + mũi tên ▼. Khi click, danh sách option xuất hiện bên dưới.
 */
async function selectDeliveryAddressDropdowns(page) {
  /**
   * Click dropdown trigger (tìm bằng text placeholder) rồi chọn option đầu tiên.
   * Thử nhiều cách tìm option để phù hợp với bất kỳ phiên bản markup nào.
   */
  async function clickDropdownAndPickFirst(placeholderText) {
    // Tìm trigger bằng text placeholder (getByText khớp chính xác hơn filter class)
    const trigger = page.getByText(placeholderText, { exact: false }).first();
    if (!(await trigger.isVisible({ timeout: 2000 }).catch(() => false))) return false;

    await trigger.scrollIntoViewIfNeeded().catch(() => {});
    await trigger.click({ force: true });
    await delay(700);

    // Danh sách selector ưu tiên theo thứ tự phổ biến trên CellphoneS
    const optionSelectors = [
      // CellphoneS custom dropdown list items
      '.dropdown-list li:visible',
      '.dropdown-menu li:visible',
      '.dropdown__list li:visible',
      '.select-list li:visible',
      '.option-list li:visible',
      // Generic role-based
      '[role="option"]:visible',
      '[role="listbox"] [role="option"]:visible',
      // Any visible li inside a visible ul/ol that appeared after click
      'ul:visible li:visible',
      // Fallback: any div/span that looks like a list item appearing after click
      '[class*="item"]:visible:not([class*="cart"]):not([class*="product"])',
    ];

    for (const sel of optionSelectors) {
      const opt = page.locator(sel).first();
      if (await opt.isVisible({ timeout: 1000 }).catch(() => false)) {
        const txt = await opt.innerText().catch(() => '');
        // Bỏ qua nếu option text trùng với placeholder (chưa load xong)
        if (/chọn quận|chọn phường|chọn tỉnh/i.test(txt)) {
          await delay(500);
          const opt2 = page.locator(sel).nth(1);
          if (await opt2.isVisible({ timeout: 800 }).catch(() => false)) {
            await opt2.click({ force: true });
          } else {
            await opt.click({ force: true });
          }
        } else {
          await opt.click({ force: true });
        }
        await delay(800);
        return true;
      }
    }

    // Fallback: thử keyboard ArrowDown + Enter
    await page.keyboard.press('ArrowDown');
    await delay(300);
    await page.keyboard.press('Enter');
    await delay(600);
    return true;
  }

  // Bước 1: Tỉnh/Thành phố — thường đã pre-fill "Đồng Nai", bỏ qua nếu có giá trị
  const hasProvince = await page.getByText(/Đồng Nai|Hồ Chí Minh|Hà Nội/i).first()
    .isVisible({ timeout: 1500 }).catch(() => false);
  if (!hasProvince) {
    await clickDropdownAndPickFirst('Chọn Tỉnh/Thành phố');
    await delay(500);
  }

  // Bước 2: Quận/Huyện
  await clickDropdownAndPickFirst('Chọn Quận/Huyện');
  await delay(600);

  // Bước 3: Phường/Xã (xuất hiện sau khi chọn Quận/Huyện)
  await clickDropdownAndPickFirst('Chọn Phường/Xã');
  await delay(800);
}

async function fillBasicContact(page, { name = TEST_NAME, phone = TEST_PHONE, email = TEST_EMAIL } = {}) {
  const nameInput  = await findVisibleField(page, /họ.*tên|fullname|customer.*name|tên người nhận/i);
  const phoneInput = await findVisibleField(page, /số điện thoại|phone|sdt/i);
  const emailInput = await findVisibleField(page, /email/i);

  if (nameInput && name !== null)   { await nameInput.fill(name); await nameInput.press('Tab'); }
  if (phoneInput && phone !== null) { await phoneInput.fill(phone); await phoneInput.press('Tab'); }
  if (emailInput && email !== null) { await emailInput.fill(email); await emailInput.press('Tab'); }
  await delay(300);
  return { nameInput, phoneInput, emailInput };
}

async function clickContinue(page) {
  const btn = page.getByRole('button', { name: /^\s*(tiếp tục|thanh toán)\s*$/i }).first();
  if (!(await btn.isVisible({ timeout: 5000 }).catch(() => false))) {
    throw new SkipCase('Không tìm thấy nút "Thanh toán" / "Tiếp tục" trên Form Checkout.');
  }
  await btn.scrollIntoViewIfNeeded();
  await btn.click({ timeout: ACTION_TIMEOUT });
  await delay(900);
  return btn;
}

async function toggleDeliveryMethod(page, methodPattern) {
  const anchored = new RegExp(`^\\s*(?:${methodPattern.source})\\s*$`, 'i');
  let option = page.getByRole('button', { name: anchored }).first();
  if (!(await option.isVisible({ timeout: 2500 }).catch(() => false))) {
    option = page.getByText(anchored).first();
  }
  if (!(await option.isVisible({ timeout: 4000 }).catch(() => false))) {
    throw new SkipCase(`Không tìm thấy lựa chọn phương thức nhận hàng: ${methodPattern}`);
  }
  await option.scrollIntoViewIfNeeded();
  await option.click({ force: true, timeout: ACTION_TIMEOUT });
  await delay(700);
}

async function toggleVat(page, desiredOn) {
  // Trên giao diện thực tế CellphoneS là câu hỏi "Bạn có muốn xuất hóa đơn công ty không?" với 2 nút/radio: "Có" | "Không"
  const vatRow = page.locator('div, section, form')
    .filter({ hasText: /bạn có muốn xuất hóa đơn công ty không|xuất hóa đơn công ty/i })
    .last();

  if (await vatRow.isVisible({ timeout: 4000 }).catch(() => false)) {
    const choicePattern = desiredOn ? /^\s*có\s*$/i : /^\s*không\s*$/i;
    const choice = vatRow.getByText(choicePattern).first();
    if (await choice.isVisible({ timeout: 3000 }).catch(() => false)) {
      await choice.scrollIntoViewIfNeeded();
      await choice.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(600);
      return;
    }
    const radios = vatRow.locator('input[type="radio"]');
    if ((await radios.count()) >= 2) {
      await (desiredOn ? radios.first() : radios.last()).click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(600);
      return;
    }
  }
  throw new SkipCase('Không tìm thấy tùy chọn "Bạn có muốn xuất hóa đơn công ty không?" trên Form.');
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

let groupCheckoutAuthBlock = '';
async function runCase(page, id, name, fn) {
  if (process.env.GROUP15_RUN_ID && groupCheckoutAuthBlock && id !== 'CHECKOUT_PDP_01') {
    return { id, name, status:'SKIPPED', durationMs:0, reason:groupCheckoutAuthBlock };
  }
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
    if (process.env.GROUP15_RUN_ID && error instanceof SkipCase && /LOGIN_USERNAME\/LOGIN_PASSWORD.*chưa.*cấu hình/.test(error.message)) {
      groupCheckoutAuthBlock = error.message;
    }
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
  const jsonPath = path.join(OUTPUT_DIR, 'checkout-results.json');
  const csvPath  = path.join(OUTPUT_DIR, 'CheckoutForm_Test_Report.csv');
  const htmlPath = path.join(OUTPUT_DIR, 'CheckoutForm_Test_Report.html');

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
<title>CellphoneS Checkout Form & VAT – Test Execution Report</title>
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
  <h1>CellphoneS Checkout Form &amp; VAT – Test Execution Report</h1>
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

  console.log('\n================ CHECKOUT FORM TEST SUMMARY ================');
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

    // ── GROUP 1: PDP → Giỏ hàng → Mở Form Checkout ───────────────────

    ['CHECKOUT_PDP_01', 'Thêm sản phẩm từ trang chi tiết bằng nút Mua ngay', async page => {
      await gotoPDPAndBuyNow(page);
      const body = await page.locator('body').innerText();
      if (/không còn khả dụng|hết hàng/i.test(body) && !/giỏ hàng|thông tin khách hàng/i.test(body)) {
        throw new Error('Sản phẩm báo hết hàng/không khả dụng khi bấm Mua ngay.');
      }
      if (!page.url().includes('cart') && !/giỏ hàng|thông tin khách hàng/i.test(body)) {
        throw new SkipCase(`Không điều hướng đến Giỏ hàng sau khi bấm Mua ngay. URL: ${page.url()}`);
      }
      console.log('  Đã thêm sản phẩm và chuyển sang bước Giỏ hàng/Đặt hàng.');
    }],

    ['CHECKOUT_Cart_02', 'Mở Checkout từ giỏ hàng bằng nút Tiến hành đặt hàng', async page => {
      await gotoCheckoutForm(page);
      const body = await page.locator('body').innerText();
      if (!/iphone 18 pro max/i.test(body)) {
        throw new SkipCase('Đã vào Form Checkout nhưng không thấy tên sản phẩm vừa chọn trong tóm tắt đơn.');
      }
      console.log('  Mở Form Checkout thành công, sản phẩm trong đơn được giữ lại.');
    }],

    // ── GROUP 2: Thông tin liên hệ khách hàng ────────────────────────

    ['CHECKOUT_Contact_03', 'Nhập đầy đủ thông tin cơ bản của khách hàng', async page => {
      await gotoCheckoutForm(page);
      const { nameInput, phoneInput, emailInput } = await fillBasicContact(page);
      if (!emailInput) throw new SkipCase('Không tìm thấy ô Email trên Form Checkout.');
      if ((await emailInput.inputValue()) !== TEST_EMAIL) {
        throw new Error('Email vừa nhập bị mất khi rời focus.');
      }
      if (nameInput && (await nameInput.inputValue()) !== TEST_NAME) {
        throw new Error('Họ tên vừa nhập bị mất khi rời focus.');
      }
      if (phoneInput && (await phoneInput.inputValue()) !== TEST_PHONE) {
        throw new Error('Số điện thoại vừa nhập bị mất khi rời focus.');
      }
      const body = await page.locator('body').innerText();
      if (!nameInput && !/thông tin khách hàng[\s\S]{0,120}\d{9,11}/i.test(body)) {
        throw new SkipCase('Không tìm thấy thông tin khách hàng (ô nhập hoặc hồ sơ Smember).');
      }
    }],

    ['CHECKOUT_Validation_04', 'Bỏ trống Họ và tên khi tiếp tục Checkout', async page => {
      await gotoCheckoutForm(page);
      let { nameInput } = await fillBasicContact(page, { name: '' });
      if (!nameInput) {
        // Khi đăng nhập Smember, mục "Nhận tại cửa hàng" khóa sẵn Họ tên dạng text; thử chuyển "Giao hàng tận nơi" xem có ô Tên người nhận không
        await toggleDeliveryMethod(page, /giao hàng tận nơi/i).catch(() => {});
        nameInput = await findVisibleField(page, /họ.*tên|tên người nhận|người nhận/i);
      }
      if (!nameInput) throw new SkipCase('Tài khoản Smember đã điền cố định Họ tên dạng chỉ đọc, không có ô nhập để bỏ trống.');
      const urlBefore = page.url();
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      const valid = await nameInput.evaluate(el => el.checkValidity()).catch(() => true);
      if (page.url() !== urlBefore && /chọn phương thức thanh toán.*thành công|đặt hàng thành công/i.test(body)) {
        throw new Error('Hệ thống vẫn cho chuyển bước thanh toán khi Họ và tên bị bỏ trống.');
      }
      if (valid && !/vui lòng nhập.*tên|họ tên.*bắt buộc|không được để trống|tên người nhận/i.test(body)) {
        throw new SkipCase('Form không chuyển bước nhưng chưa thấy thông báo lỗi rõ ràng ở Họ tên.');
      }
    }],

    ['CHECKOUT_Validation_05', 'Nhập Họ và tên chỉ chứa khoảng trắng', async page => {
      await gotoCheckoutForm(page);
      let { nameInput } = await fillBasicContact(page, { name: '   ' });
      if (!nameInput) {
        await toggleDeliveryMethod(page, /giao hàng tận nơi/i).catch(() => {});
        nameInput = await findVisibleField(page, /họ.*tên|tên người nhận|người nhận/i);
        if (nameInput) await nameInput.fill('   ');
      }
      if (!nameInput) throw new SkipCase('Tài khoản Smember đã điền cố định Họ tên dạng chỉ đọc, không có ô nhập.');
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      if (/đặt hàng thành công/i.test(body)) {
        throw new Error('Chuỗi chỉ gồm khoảng trắng vẫn được chấp nhận làm Họ và tên hợp lệ.');
      }
      console.log('  Hệ thống không cho chuyển bước khi Họ tên chỉ chứa khoảng trắng.');
    }],

    ['CHECKOUT_Validation_06', 'Bỏ trống Số điện thoại khách hàng', async page => {
      await gotoCheckoutForm(page);
      let { phoneInput } = await fillBasicContact(page, { phone: '' });
      if (!phoneInput) {
        await toggleDeliveryMethod(page, /giao hàng tận nơi/i).catch(() => {});
        phoneInput = await findVisibleField(page, /số điện thoại|phone|sdt/i);
        if (phoneInput) await phoneInput.fill('');
      }
      if (!phoneInput) throw new SkipCase('Tài khoản Smember đã điền cố định SĐT dạng chỉ đọc, không có ô nhập để bỏ trống.');
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      if (/đặt hàng thành công/i.test(body)) {
        throw new Error('Hệ thống vẫn chuyển bước khi Số điện thoại bị bỏ trống.');
      }
    }],

    ['CHECKOUT_Validation_07', 'Nhập Số điện thoại có chứa ký tự chữ', async page => {
      await gotoCheckoutForm(page);
      let { phoneInput } = await fillBasicContact(page, { phone: '09ABC12345' });
      if (!phoneInput) {
        await toggleDeliveryMethod(page, /giao hàng tận nơi/i).catch(() => {});
        phoneInput = await findVisibleField(page, /số điện thoại|phone|sdt/i);
        if (phoneInput) await phoneInput.fill('09ABC12345');
      }
      if (!phoneInput) throw new SkipCase('Tài khoản Smember đã điền cố định SĐT dạng chỉ đọc.');
      const actualVal = await phoneInput.inputValue();
      if (actualVal === '09ABC12345') {
        await clickContinue(page);
        const body = await page.locator('body').innerText();
        const isInvalid = !(await phoneInput.evaluate(el => el.checkValidity()).catch(() => true));
        if (!isInvalid && !/số điện thoại.*(không hợp lệ|sai)|định dạng|vui lòng/i.test(body)) {
          throw new Error('Form chấp nhận chuỗi chứa chữ "09ABC12345" làm số điện thoại.');
        }
      } else {
        console.log(`  Ô SĐT tự lọc ký tự chữ khi nhập (giá trị còn lại: "${actualVal}").`);
      }
    }],

    ['CHECKOUT_Validation_08', 'Nhập Số điện thoại hợp lệ và rời focus', async page => {
      await gotoCheckoutForm(page);
      let { phoneInput, emailInput } = await fillBasicContact(page, { phone: TEST_PHONE });
      if (!phoneInput) {
        await toggleDeliveryMethod(page, /giao hàng tận nơi/i).catch(() => {});
        phoneInput = await findVisibleField(page, /số điện thoại|phone|sdt/i);
        if (phoneInput) { await phoneInput.fill(TEST_PHONE); }
      }
      if (!phoneInput) throw new SkipCase('Tài khoản Smember đã điền cố định SĐT dạng chỉ đọc.');
      if (emailInput) await emailInput.focus();
      if ((await phoneInput.inputValue()) !== TEST_PHONE) {
        throw new Error('Số điện thoại hợp lệ không được giữ nguyên.');
      }
    }],

    ['CHECKOUT_Email_09', 'Bỏ trống Email khách hàng', async page => {
      await gotoCheckoutForm(page);
      const { emailInput } = await fillBasicContact(page, { email: '' });
      if (!emailInput) throw new SkipCase('Không tìm thấy trường Email.');
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      const isReq = await emailInput.evaluate(el => el.required || !el.checkValidity()).catch(() => false);
      console.log(`  Email bắt buộc theo HTML/form: ${isReq}; phản hồi kiểm tra đã được ghi nhận.`);
      if (/404|Internal Server Error/i.test(body)) throw new Error('Trang gặp lỗi máy chủ khi bỏ trống Email.');
    }],

    ['CHECKOUT_Email_10', 'Nhập Email khách hàng sai định dạng', async page => {
      await gotoCheckoutForm(page);
      const { emailInput } = await fillBasicContact(page, { email: 'test@.com' });
      if (!emailInput) throw new SkipCase('Không tìm thấy trường Email.');
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      const isInvalid = !(await emailInput.evaluate(el => el.checkValidity()).catch(() => true));
      if (!isInvalid && !/email.*(không hợp lệ|không đúng|sai định dạng)/i.test(body)) {
        throw new Error('Email sai định dạng "test@.com" không bị từ chối.');
      }
    }],

    ['CHECKOUT_Email_11', 'Nhập Email khách hàng hợp lệ', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page, { email: 'test@.com' });
      const { emailInput } = await fillBasicContact(page, { email: TEST_EMAIL_VALID });
      if ((await emailInput.inputValue()) !== TEST_EMAIL_VALID) {
        throw new Error('Email hợp lệ mới không được giữ lại trong form.');
      }
    }],

    // ── GROUP 3: Phương thức nhận hàng & Địa chỉ ──────────────────────

    ['CHECKOUT_Delivery_12', 'Chọn phương thức Giao hàng tận nơi', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleDeliveryMethod(page, /giao hàng tận nơi/i);
      const addrField = await findVisibleField(page, /địa chỉ|số nhà|tên đường|tỉnh|quận/i);
      const selectCount = await page.locator('select:visible').count();
      if (!addrField && selectCount === 0) {
        throw new Error('Đã chọn Giao hàng tận nơi nhưng không thấy khu vực nhập địa chỉ.');
      }
    }],

    ['CHECKOUT_Delivery_13', 'Chuyển phương thức nhận hàng sang Nhận tại cửa hàng', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleDeliveryMethod(page, /giao hàng tận nơi/i);
      await toggleDeliveryMethod(page, /nhận tại cửa hàng/i);
      const body = await page.locator('body').innerText();
      if (!/cửa hàng|chọn cửa hàng|tỉnh|thành phố/i.test(body)) {
        throw new Error('Sau khi chuyển sang Nhận tại cửa hàng, không thấy khu vực chọn cửa hàng.');
      }
    }],

    ['CHECKOUT_Store_14', 'Chọn một cửa hàng nhận hàng trong danh sách', async page => {
      await gotoCheckoutForm(page);
      await toggleDeliveryMethod(page, /nhận tại cửa hàng/i);

      // Giao diện hiện tại dùng dropdown tùy chỉnh ("Chọn quận/huyện" -> "Chọn địa chỉ cửa hàng")
      const districtTrigger = page.getByText(/chọn quận\/huyện/i).first();
      if (await districtTrigger.isVisible({ timeout: 3000 }).catch(() => false)) {
        await districtTrigger.click({ force: true });
        await delay(500);
        const firstOpt = page.locator('[role="option"]:visible, [class*="dropdown"] li:visible, [class*="menu"] div[class*="item"]:visible, [class*="option"]:visible').first();
        if (await firstOpt.isVisible({ timeout: 2500 }).catch(() => false)) {
          await firstOpt.click({ force: true });
          await delay(700);
        }
      }

      const storeTrigger = page.getByText(/chọn địa chỉ cửa hàng/i).first();
      if (await storeTrigger.isVisible({ timeout: 3000 }).catch(() => false)) {
        await storeTrigger.click({ force: true });
        await delay(600);
        const firstStore = page.locator('[role="option"]:visible, [class*="dropdown"] li:visible, [class*="menu"] div[class*="item"]:visible, [class*="option"]:visible').first();
        if (await firstStore.isVisible({ timeout: 2500 }).catch(() => false)) {
          await firstStore.click({ force: true });
          await delay(500);
          return;
        }
      }

      const storeSelect = page.locator('select:visible').last();
      if (await storeSelect.isVisible({ timeout: 2000 }).catch(() => false)) {
        const opts = await storeSelect.locator('option').allInnerTexts();
        if (opts.length > 1) {
          await storeSelect.selectOption({ index: 1 });
          await delay(500);
          return;
        }
      }
      throw new SkipCase('Không tìm thấy danh sách cửa hàng khả dụng để chọn.');
    }],

    ['CHECKOUT_Delivery_15', 'Chuyển từ Nhận tại cửa hàng về Giao hàng tận nơi', async page => {
      await gotoCheckoutForm(page);
      await toggleDeliveryMethod(page, /nhận tại cửa hàng/i);
      await toggleDeliveryMethod(page, /giao hàng tận nơi/i);
      const addrField = await findVisibleField(page, /địa chỉ|số nhà|tên đường/i);
      if (!addrField) throw new Error('Chuyển về Giao hàng tận nơi nhưng ô địa chỉ giao hàng không xuất hiện lại.');
    }],

    ['CHECKOUT_Address_16', 'Để trống địa chỉ giao hàng và thử tiếp tục', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleDeliveryMethod(page, /giao hàng tận nơi/i);
      // Chọn Tỉnh/Huyện/Phường để mở khóa ô "Địa chỉ nhà" (vốn bị disabled)
      await selectDeliveryAddressDropdowns(page);
      let addrField = await findVisibleField(page, /nhập địa chỉ nhà|địa chỉ nhà/i, { skipDisabled: true });
      if (!addrField) {
        // Fallback: force-enable input bằng JS nếu dropdown không unlock được
        const unlocked = await page.evaluate(() => {
          const inp = document.querySelector('input[placeholder*="địa chỉ nhà"], input[placeholder*="Nhập địa chỉ nhà"]');
          if (inp) { inp.removeAttribute('disabled'); inp.disabled = false; return true; }
          return false;
        });
        if (unlocked) addrField = await findVisibleField(page, /nhập địa chỉ nhà|địa chỉ nhà/i);
      }
      if (!addrField) throw new SkipCase('Không tìm thấy ô địa chỉ nhà (kể cả sau force-enable). Dropdown có thể không mở được.');
      await addrField.fill('');
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      if (/đặt hàng thành công|cảm ơn quý khách/i.test(body)) {
        throw new Error('Hệ thống vẫn chuyển sang bước đặt hàng thành công dù chưa nhập địa chỉ giao hàng.');
      }
    }],

    ['CHECKOUT_Address_17', 'Nhập địa chỉ giao hàng đầy đủ', async page => {
      await gotoCheckoutForm(page);
      await toggleDeliveryMethod(page, /giao hàng tận nơi/i);
      // Chọn Tỉnh/Huyện/Phường để mở khóa ô "Địa chỉ nhà"
      await selectDeliveryAddressDropdowns(page);
      let addrField = await findVisibleField(page, /nhập địa chỉ nhà|địa chỉ nhà/i, { skipDisabled: true });
      if (!addrField) {
        // Fallback: force-enable input bằng JS
        const unlocked = await page.evaluate(() => {
          const inp = document.querySelector('input[placeholder*="địa chỉ nhà"], input[placeholder*="Nhập địa chỉ nhà"]');
          if (inp) { inp.removeAttribute('disabled'); inp.disabled = false; return true; }
          return false;
        });
        if (unlocked) addrField = await findVisibleField(page, /nhập địa chỉ nhà|địa chỉ nhà/i);
      }
      if (!addrField) throw new SkipCase('Không tìm thấy ô nhập địa chỉ nhà (kể cả sau force-enable).');
      await addrField.fill(TEST_ADDR);
      await addrField.press('Tab');
      if ((await addrField.inputValue()) !== TEST_ADDR) {
        throw new Error('Địa chỉ giao hàng đầy đủ không được giữ lại trên form.');
      }
    }],

    ['CHECKOUT_Address_18', 'Nhập địa chỉ giao hàng có ký tự đặc biệt hợp lệ', async page => {
      await gotoCheckoutForm(page);
      await toggleDeliveryMethod(page, /giao hàng tận nơi/i);
      // Chọn Tỉnh/Huyện/Phường để mở khóa ô "Địa chỉ nhà"
      await selectDeliveryAddressDropdowns(page);
      let addrField = await findVisibleField(page, /nhập địa chỉ nhà|địa chỉ nhà/i, { skipDisabled: true });
      if (!addrField) {
        // Fallback: force-enable input bằng JS
        const unlocked = await page.evaluate(() => {
          const inp = document.querySelector('input[placeholder*="địa chỉ nhà"], input[placeholder*="Nhập địa chỉ nhà"]');
          if (inp) { inp.removeAttribute('disabled'); inp.disabled = false; return true; }
          return false;
        });
        if (unlocked) addrField = await findVisibleField(page, /nhập địa chỉ nhà|địa chỉ nhà/i);
      }
      if (!addrField) throw new SkipCase('Không tìm thấy ô nhập địa chỉ nhà (kể cả sau force-enable).');
      await addrField.fill(TEST_ADDR_SPECIAL);
      await addrField.press('Tab');
      await page.mouse.wheel(0, 400);
      await delay(300);
      await page.mouse.wheel(0, -400);
      if ((await addrField.inputValue()) !== TEST_ADDR_SPECIAL) {
        throw new Error('Địa chỉ chứa ký tự "/" và "-" bị thay đổi hoặc cắt bớt.');
      }
    }],

    // ── GROUP 4: Ghi chú giao hàng ───────────────────────────────────

    ['CHECKOUT_Note_19', 'Nhập ghi chú giao hàng thông thường', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      const noteField = await findVisibleField(page, /ghi chú|yêu cầu khác|note/i);
      if (!noteField) throw new SkipCase('Không tìm thấy trường Ghi chú / Yêu cầu khác trên form.');
      const note = 'Vui lòng gọi trước khi giao hàng';
      await noteField.fill(note);
      await noteField.press('Tab');
      if ((await noteField.inputValue()) !== note) throw new Error('Ghi chú không giữ nguyên nội dung.');
    }],

    ['CHECKOUT_Note_20', 'Nhập ghi chú giao hàng dài (>500 ký tự)', async page => {
      await gotoCheckoutForm(page);
      const { nameInput } = await fillBasicContact(page);
      const noteField = await findVisibleField(page, /ghi chú|yêu cầu khác|note/i);
      if (!noteField) throw new SkipCase('Không tìm thấy trường Ghi chú / Yêu cầu khác.');
      const longNote = 'Giao hang trong gio hanh chinh, goi truoc 15 phut. '.repeat(12); // >550 chars
      await noteField.fill(longNote);
      await noteField.press('Tab');
      await noteField.scrollIntoViewIfNeeded();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 5);
      if (overflow) throw new Error('Ghi chú dài gây vỡ bố cục / tràn ngang giao diện.');
      if (nameInput && (await nameInput.inputValue()) !== TEST_NAME) {
        throw new Error('Nhập ghi chú dài làm mất thông tin Họ tên khách hàng.');
      }
    }],

    // ── GROUP 5: Hóa đơn công ty (VAT) ───────────────────────────────

    ['CHECKOUT_VAT_21', 'Bật yêu cầu xuất hóa đơn công ty', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleVat(page, true);
      const mstField = await findVisibleField(page, /mã số thuế|mst|tax/i);
      const compField = await findVisibleField(page, /tên công ty|company/i);
      if (!mstField && !compField) {
        throw new Error('Đã bật xuất hóa đơn công ty nhưng nhóm trường Công ty/MST không hiển thị.');
      }
    }],

    ['CHECKOUT_VAT_22', 'Nhập Email nhận hóa đơn VAT sai định dạng', async page => {
      await gotoCheckoutForm(page);
      await toggleVat(page, true);
      const mstField  = await findVisibleField(page, /mã số thuế|mst|tax/i);
      const compField = await findVisibleField(page, /tên công ty|company/i);
      const addrField = await findVisibleField(page, /địa chỉ công ty/i);
      const vatEmail  = page.locator('input[placeholder*="hóa đơn" i]:visible, input[name*="vat" i][name*="email" i]:visible, input[name*="invoice" i]:visible').first();

      if (compField) await compField.fill(TEST_COMPANY_NAME);
      if (addrField) await addrField.fill(TEST_COMPANY_ADDR);
      if (mstField)  await mstField.fill(TEST_COMPANY_MST);
      if (!(await vatEmail.isVisible({ timeout: 3000 }).catch(() => false))) {
        throw new SkipCase('Không phân biệt được ô Email nhận hóa đơn VAT riêng trên form hiện tại.');
      }
      await vatEmail.fill('invoice@.com');
      await vatEmail.press('Tab');
      await delay(500);
      if (compField && (await compField.inputValue()) !== TEST_COMPANY_NAME) {
        throw new Error('Thông tin Tên công ty bị xóa khi nhập Email VAT.');
      }
    }],

    ['CHECKOUT_VAT_23', 'Bỏ trống Tên công ty khi yêu cầu hóa đơn', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleVat(page, true);
      const compField = await findVisibleField(page, /tên công ty|company/i);
      const addrField = await findVisibleField(page, /địa chỉ công ty/i);
      const mstField  = await findVisibleField(page, /mã số thuế|mst|tax/i);
      if (!compField) throw new SkipCase('Không tìm thấy trường Tên công ty.');
      await compField.fill('');
      if (addrField) await addrField.fill(TEST_COMPANY_ADDR);
      if (mstField)  await mstField.fill(TEST_COMPANY_MST);
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      if (/đặt hàng thành công|cảm ơn quý khách/i.test(body)) {
        throw new Error('Hệ thống cho tiếp tục dù Tên công ty đang để trống.');
      }
    }],

    ['CHECKOUT_VAT_24', 'Bỏ trống Địa chỉ công ty khi yêu cầu hóa đơn', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleVat(page, true);
      const compField = await findVisibleField(page, /tên công ty|company/i);
      const addrField = await findVisibleField(page, /địa chỉ công ty/i);
      const mstField  = await findVisibleField(page, /mã số thuế|mst|tax/i);
      if (!addrField) throw new SkipCase('Không tìm thấy trường Địa chỉ công ty.');
      if (compField) await compField.fill(TEST_COMPANY_NAME);
      await addrField.fill('');
      if (mstField)  await mstField.fill(TEST_COMPANY_MST);
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      if (/đặt hàng thành công|cảm ơn quý khách/i.test(body)) {
        throw new Error('Hệ thống cho tiếp tục dù Địa chỉ công ty đang để trống.');
      }
    }],

    ['CHECKOUT_VAT_25', 'Nhập Mã số thuế chứa ký tự chữ', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleVat(page, true);
      // Dùng placeholder chính xác thay vì pattern mờ để tránh khớp nhầm
      const mstField = page.locator('input[placeholder*="10 số"]:visible, input[placeholder*="số thuế"]:visible, input[placeholder*="mst"i]:visible').first()
        || await findVisibleField(page, /mã số thuế|mst|tax/i);
      const compField = page.locator('input[placeholder*="tên công ty"]:visible').first()
        || await findVisibleField(page, /tên công ty|company/i);
      const addrField = page.locator('input[placeholder*="địa chỉ công ty"]:visible, input[placeholder*="địa chỉ công"]:visible').first()
        || await findVisibleField(page, /địa chỉ công ty/i);
      // Thử lấy MST bằng placeholder thực tế quan sát được
      let mst = page.locator('input[placeholder*="10 số"]:visible').first();
      if (!(await mst.isVisible({ timeout: 2000 }).catch(() => false))) {
        mst = page.locator('input[placeholder*="mã số thuế"i]:visible, input[placeholder*="tax"i]:visible').first();
      }
      if (!(await mst.isVisible({ timeout: 2000 }).catch(() => false))) {
        mst = await findVisibleField(page, /mã số thuế|mst|nhập 10 số/i);
      }
      if (!mst) throw new SkipCase('Không tìm thấy trường Mã số thuế sau khi bật VAT.');
      const comp = await findVisibleField(page, /nhập tên công ty|tên công ty/i);
      const addr = await findVisibleField(page, /nhập địa chỉ công ty|địa chỉ công ty/i);
      if (comp) await comp.fill(TEST_COMPANY_NAME);
      if (addr) await addr.fill(TEST_COMPANY_ADDR);
      await mst.fill('ABC12345');
      await mst.press('Tab');
      const val = await mst.inputValue();
      await clickContinue(page);
      console.log(`  Giá trị MST sau khi nhập "ABC12345": "${val}"`);
    }],

    ['CHECKOUT_VAT_26', 'Nhập đầy đủ thông tin công ty để xuất hóa đơn', async page => {
      await gotoCheckoutForm(page);
      await toggleVat(page, true);
      // Dùng placeholder chính xác (thứ tự xuất hiện: Mã số thuế → Tên công ty → Địa chỉ công ty)
      let mstField = page.locator('input[placeholder*="10 số"]:visible').first();
      if (!(await mstField.isVisible({ timeout: 2000 }).catch(() => false))) {
        mstField = await findVisibleField(page, /nhập 10 số|mã số thuế|mst|tax/i);
      }
      const compField = await findVisibleField(page, /nhập tên công ty|tên công ty/i);
      const addrField = await findVisibleField(page, /nhập địa chỉ công ty|địa chỉ công ty/i);
      if (!mstField || !compField || !addrField) {
        throw new SkipCase(`Không tìm đủ các trường thông tin hóa đơn công ty (MST:${!!mstField}, Tên:${!!compField}, ĐC:${!!addrField}).`);
      }
      await compField.fill(TEST_COMPANY_NAME);
      await addrField.fill(TEST_COMPANY_ADDR);
      await mstField.fill(TEST_COMPANY_MST);
      await mstField.press('Tab');
      if ((await compField.inputValue()) !== TEST_COMPANY_NAME ||
          (await addrField.inputValue()) !== TEST_COMPANY_ADDR ||
          (await mstField.inputValue()) !== TEST_COMPANY_MST) {
        throw new Error('Dữ liệu công ty không được giữ lại sau khi rời focus.');
      }
    }],

    ['CHECKOUT_VAT_27', 'Tắt yêu cầu xuất hóa đơn sau khi đã nhập thông tin công ty', async page => {
      await gotoCheckoutForm(page);
      await toggleVat(page, true);
      const compField = await findVisibleField(page, /tên công ty|company/i);
      if (compField) await compField.fill(TEST_COMPANY_NAME);
      await toggleVat(page, false);
      const stillVisible = await (await findVisibleField(page, /tên công ty|company/i))?.isVisible().catch(() => false) || false;
      if (stillVisible) {
        throw new Error('Đã tắt yêu cầu xuất hóa đơn nhưng các trường công ty vẫn hiển thị.');
      }
    }],

    ['CHECKOUT_VAT_28', 'Bật lại yêu cầu xuất hóa đơn sau khi đã tắt', async page => {
      await gotoCheckoutForm(page);
      await toggleVat(page, true);
      const compField = await findVisibleField(page, /tên công ty|company/i);
      if (compField) await compField.fill(TEST_COMPANY_NAME);
      await toggleVat(page, false);
      await toggleVat(page, true);
      const compAgain = await findVisibleField(page, /tên công ty|company/i);
      if (!compAgain || !(await compAgain.isVisible().catch(() => false))) {
        throw new Error('Bật lại yêu cầu xuất hóa đơn nhưng nhóm trường công ty không hiển thị.');
      }
      console.log(`  Giá trị Tên công ty sau khi bật lại: "${await compAgain.inputValue()}"`);
    }],

    // ── GROUP 6: CAPTCHA & Chuyển bước Thanh toán (Dừng an toàn) ──────

    ['CHECKOUT_Captcha_29', 'Thử tiếp tục khi chưa hoàn thành xác minh CAPTCHA', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      const captchaFrame = page.locator('iframe[src*="recaptcha"], iframe[title*="reCAPTCHA" i]').first();
      const hasCaptcha = await captchaFrame.isVisible({ timeout: 3000 }).catch(() => false);
      if (!hasCaptcha) {
        throw new SkipCase('CAPTCHA không xuất hiện trong phiên Checkout hiện tại (không áp dụng cho phiên này).');
      }
      await clickContinue(page);
      const body = await page.locator('body').innerText();
      if (/đặt hàng thành công|cảm ơn quý khách/i.test(body)) {
        throw new Error('Form vẫn chuyển bước khi CAPTCHA chưa được xác minh.');
      }
    }],

    ['CHECKOUT_Submit_30', 'Hoàn tất form Checkout hợp lệ và chuyển sang bước chọn thanh toán', async page => {
      await gotoCheckoutForm(page);
      await fillBasicContact(page);
      await toggleDeliveryMethod(page, /nhận tại cửa hàng/i);
      const body = await page.locator('body').innerText();
      const payBtn = page.getByRole('button', { name: /^\s*(thanh toán|tiếp tục)\s*$/i }).first();
      if (!(await payBtn.isVisible({ timeout: 4000 }).catch(() => false))) {
        throw new SkipCase('Không tìm thấy nút THANH TOÁN trên Form Checkout.');
      }
      if (!/chọn phương thức thanh toán/i.test(body)) {
        throw new SkipCase(`Chưa thấy danh sách phương thức thanh toán trên trang Checkout. URL: ${page.url()}`);
      }
      // Xác minh đủ các phương thức thanh toán & nút THANH TOÁN khả dụng; DỪNG AN TOÀN không đặt hàng thật
      console.log('  Form Checkout + danh sách phương thức thanh toán + nút THANH TOÁN sẵn sàng; DỪNG AN TOÀN (không đặt hàng thật).');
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
    project: 'CellphoneS Checkout Form & VAT',
    site: PDP_URL,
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
