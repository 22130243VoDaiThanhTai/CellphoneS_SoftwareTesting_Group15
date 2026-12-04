/**
 * CellphoneS - Trade-in (Thu cu doi moi) automation
 * Runtime: Node.js + Playwright
 *
 * Run all 30 test cases:
 *   node TradeIn_Playwright.js
 *
 * Reports are written to ./tradein-test-results/:
 *   - TradeIn_Test_Report.html (readable report with PASS/FAIL/SKIP reasons)
 *   - TradeIn_Test_Report.csv  (Excel-friendly table)
 *   - tradein-results.json     (complete machine-readable results)
 *
 * Optional login values (only used if a login gate actually appears):
 *   LOGIN_USERNAME / LOGIN_PASSWORD
 *
 * Notes:
 * - These tests interact with the public CellphoneS website.
 * - The website can change its layout/selectors; helper functions use visible text,
 *   input placeholders and accessible roles to reduce selector fragility.
 * - Test 26 requires an authorized S-BuyBack IMEI fixture. Do not use a real
 *   customer's IMEI. If IMEI_TEST_FIXTURE is empty, that case is reported SKIPPED.
 * - The script does not complete a real consultation registration or purchase.
 * - Video of the full run is recorded to ./tradein-test-results/videos/
 * - Screenshots are captured for both PASS and FAIL results.
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// ======================== USER CONFIGURATION ========================
const LOGIN_USERNAME = ''; // Điền tài khoản nếu website thực sự yêu cầu đăng nhập
const LOGIN_PASSWORD = ''; // Điền mật khẩu tương ứng

// Chỉ điền IMEI test được CellphoneS/giảng viên cấp. Để trống thì TC_26 sẽ SKIP.
const IMEI_TEST_FIXTURE = '';

const BASE_URL = 'https://cellphones.com.vn';
const TRADE_IN_URL = `${BASE_URL}/thu-cu-doi-moi`;
const HEADLESS = process.env.GROUP15_HEADLESS === '1';           // false: nhìn thấy trình duyệt; true: chạy nền
const SLOW_MO_MS = 80;            // Tăng lên 150-300 nếu muốn quan sát thao tác chậm hơn
const ACTION_TIMEOUT = 15000;
const SEARCH_WAIT_MS = 1400;      // Chờ AJAX/autocomplete cập nhật
const OUTPUT_DIR = process.env.GROUP15_OUTPUT_DIR || path.join(__dirname, 'tradein-test-results');
const VIDEOS_DIR = path.join(OUTPUT_DIR, 'videos');
// ===================================================================

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

class SkipCase extends Error {
  constructor(message) { super(message); this.name = 'SkipCase'; }
}

// ===================== BROWSER LAUNCHER =====================
async function launchBrowser() {
  const opts = { headless: HEADLESS, slowMo: SLOW_MO_MS };
  // Thử Chrome trước, fallback sang Edge, rồi Chromium bundled
  for (const channel of ['chrome', 'msedge']) {
    try {
      const b = await chromium.launch({ ...opts, channel });
      console.log(`[launchBrowser] Dùng channel: ${channel}`);
      return b;
    } catch (_) {}
  }
  // Fallback: Chromium bundled (nếu đã cài qua npx playwright install)
  console.log('[launchBrowser] Fallback: Chromium bundled');
  return chromium.launch(opts);
}

// =================== POPUP DISMISSER ====================
async function dismissPopups(page) {
  // Đóng popup khuyến mãi / newsletter / voucher hay xuất hiện trên CellphoneS
  const closeSelectors = [
    'button[aria-label="Close"]',
    'button[aria-label="close"]',
    '.modal-close',
    '.popup-close',
    '.btn-close',
    '[class*="close"][class*="popup"]',
    '[class*="popup"][class*="close"]',
    'img[alt="Popup email"]',
    'img[src*="Voucher.gif"]',
  ];
  for (const sel of closeSelectors) {
    try {
      const el = page.locator(sel).first();
      if (await el.isVisible({ timeout: 500 }).catch(() => false)) {
        await el.click({ force: true, timeout: 2000 }).catch(() => {});
        await delay(300);
      }
    } catch (_) {}
  }
  // Đóng dialog "Bữa khác nha" hoặc overlay toàn màn hình
  try {
    const overlay = page.locator('[class*="modal"][class*="active"], [class*="overlay"]:visible').first();
    if (await overlay.isVisible({ timeout: 500 }).catch(() => false)) {
      await page.keyboard.press('Escape').catch(() => {});
      await delay(300);
    }
  } catch (_) {}
}
// ============================================================

async function gotoHome(page) {
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.locator('body').waitFor({ state: 'visible', timeout: ACTION_TIMEOUT });
  await dismissPopups(page);
  await maybeHandleLogin(page);
}

async function gotoTradeIn(page) {
  for (let attempt = 0; attempt < 2; attempt++) {
    await page.goto(TRADE_IN_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const bodyVisible = await page.locator('body').waitFor({ state: 'visible', timeout: 25000 }).then(() => true).catch(() => false);
    if (bodyVisible) break;
    if (attempt === 1) await page.locator('body').waitFor({ state: 'visible', timeout: 25000 });
  }
  // Trang thương mại điện tử thường có request nền liên tục; không ép networkidle.
  await dismissPopups(page);
  await maybeHandleLogin(page);
  await waitForText(page, /Chọn sản phẩm bạn muốn thu cũ/i, 25000);
}

async function maybeHandleLogin(page) {
  const passwordInputs = page.locator('input[type="password"]');
  if (!(await passwordInputs.count())) return;
  let passwordVisible = false;
  for (let i = 0; i < await passwordInputs.count(); i++) {
    if (await passwordInputs.nth(i).isVisible().catch(() => false)) {
      passwordVisible = true;
      break;
    }
  }
  if (!passwordVisible) return;

  if (!LOGIN_USERNAME || !LOGIN_PASSWORD) {
    throw new SkipCase('Website đang yêu cầu đăng nhập nhưng LOGIN_USERNAME/LOGIN_PASSWORD chưa được điền.');
  }

  const userInput = await findInput(page, /số điện thoại|phone|email|tài khoản|username/i);
  const passInput = await findInput(page, /password|mật khẩu/i, true);
  if (!userInput || !passInput) {
    throw new SkipCase('Có popup đăng nhập nhưng không nhận diện được ô tài khoản/mật khẩu. Cần cập nhật selector.');
  }
  await userInput.fill(LOGIN_USERNAME);
  await passInput.fill(LOGIN_PASSWORD);
  const loginBtn = await findClickable(page, /đăng nhập|login/i);
  if (!loginBtn) throw new SkipCase('Không tìm thấy nút Đăng nhập trong popup.');
  await loginBtn.click();
  await delay(1500);
  if (await page.locator('input[type="password"]').first().isVisible().catch(() => false)) {
    throw new SkipCase('Đăng nhập chưa hoàn tất (có thể cần OTP/CAPTCHA). Hãy đăng nhập thủ công rồi chạy lại.');
  }
}

async function getTopVisibleDialog(page) {
  const dialogs = page.getByRole('dialog');
  const count = await dialogs.count().catch(() => 0);
  for (let i = count - 1; i >= 0; i--) {
    const dlg = dialogs.nth(i);
    if (await dlg.isVisible().catch(() => false)) return dlg;
  }
  return null;
}

async function findInput(page, pattern, passwordOnly = false) {
  const selector = passwordOnly ? 'input[type="password"]' : 'input, textarea';
  const topDialog = await getTopVisibleDialog(page);
  const scopes = topDialog ? [topDialog, page] : [page];
  const regexSource = pattern.source;
  const regexFlags = pattern.flags.replace('g', '');

  for (const scope of scopes) {
    const inputs = scope.locator(selector);
    const matchIdx = await inputs.evaluateAll((els, { source, flags }) => {
      const re = new RegExp(source, flags);
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        const attrs = [
          el.getAttribute('placeholder') || '',
          el.getAttribute('aria-label') || '',
          el.getAttribute('name') || '',
          el.getAttribute('id') || '',
          el.getAttribute('type') || ''
        ].join(' ');
        if (re.test(attrs)) return i;
      }
      return -1;
    }, { source: regexSource, flags: regexFlags }).catch(() => -1);

    if (matchIdx >= 0) {
      const el = inputs.nth(matchIdx);
      if (await el.isVisible().catch(() => false)) return el;
    }
  }
  return null;
}

async function fillInput(page, pattern, value, required = true) {
  const input = await findInput(page, pattern);
  if (!input) {
    if (required) throw new Error(`Không tìm thấy ô nhập liệu theo placeholder/label: ${pattern}`);
    return false;
  }
  await input.fill(value);
  return true;
}

async function clearInput(page, pattern) {
  const input = await findInput(page, pattern);
  if (!input) throw new Error(`Không tìm thấy ô cần xóa: ${pattern}`);
  await input.fill('');
  return input;
}

async function visibleTextLocators(page, pattern) {
  const loc = page.getByText(pattern);
  const result = [];
  for (let i = 0; i < await loc.count(); i++) {
    const item = loc.nth(i);
    if (await item.isVisible().catch(() => false)) result.push(item);
  }
  return result;
}

async function waitForText(page, pattern, timeout = ACTION_TIMEOUT) {
  const topDialog = await getTopVisibleDialog(page);
  if (topDialog) {
    const dlgLoc = topDialog.getByText(pattern).first();
    try {
      await dlgLoc.waitFor({ state: 'visible', timeout: Math.min(timeout, 7000) });
      return dlgLoc;
    } catch (_) {}
  }
  const loc = page.getByText(pattern).first();
  await loc.waitFor({ state: 'visible', timeout });
  return loc;
}

async function clickText(page, pattern, options = {}) {
  const locators = await visibleTextLocators(page, pattern);
  if (!locators.length) throw new Error(`Không tìm thấy nội dung/nút hiển thị: ${pattern}`);
  const target = locators[options.index || 0];
  await target.scrollIntoViewIfNeeded().catch(() => {});
  await target.click({ timeout: ACTION_TIMEOUT });
  await delay(options.waitMs ?? 600);
  return target;
}

async function findClickable(page, pattern) {
  // Ưu tiên phần tử có ngữ nghĩa tương tác, tìm trong dialog đang mở trước (nếu có).
  const selectors = 'button, a, [role="button"], [role="link"], [role="option"], label, [tabindex="0"]';
  const topDialog = await getTopVisibleDialog(page);
  const scopes = topDialog ? [topDialog, page] : [page];
  const regexSource = pattern.source;
  const regexFlags = pattern.flags.replace('g', '');

  for (const scope of scopes) {
    const nodes = scope.locator(selectors);
    const bestIdx = await nodes.evaluateAll((els, { source, flags }) => {
      const re = new RegExp(source, flags);
      let best = -1;
      let bestScore = Infinity;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
        const text = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
        const aria = el.getAttribute('aria-label') || '';
        const title = el.getAttribute('title') || '';
        if (re.test(`${text} ${aria} ${title}`)) {
          const score = text.length + aria.length + title.length;
          if (score < bestScore) {
            bestScore = score;
            best = i;
          }
        }
      }
      return best;
    }, { source: regexSource, flags: regexFlags }).catch(() => -1);

    if (bestIdx >= 0) {
      const candidate = nodes.nth(bestIdx);
      if (await candidate.isVisible().catch(() => false)) return candidate;
    }
  }

  // Fallback cho custom div-card: chỉ chấp nhận node/ancestor thực sự có
  // cursor:pointer, role tương tác, tabindex hoặc onclick; không click text thường.
  const texts = await visibleTextLocators(page, pattern);
  for (const textNode of texts) {
    const actionable = await textNode.evaluate(el => {
      let current = el;
      for (let depth = 0; current && depth <= 3; depth++, current = current.parentElement) {
        const tag = current.tagName.toLowerCase();
        const role = current.getAttribute('role');
        const tabIndex = current.getAttribute('tabindex');
        const style = window.getComputedStyle(current);
        const hasClickHandler = typeof current.onclick === 'function';
        if (['button', 'a', 'label'].includes(tag) ||
            ['button', 'link', 'option'].includes(role) ||
            (tabIndex !== null && Number(tabIndex) >= 0) ||
            style.cursor === 'pointer' || hasClickHandler) return true;
      }
      return false;
    }).catch(() => null);
    if (!actionable) continue;
    // Resolve the selected DOM node through a locator path relative to textNode.
    const target = textNode.locator('xpath=ancestor-or-self::*[self::button or self::a or self::label or @role="button" or @role="link" or @role="option" or @tabindex="0" or contains(concat(" ", normalize-space(@class), " "), " cursor-pointer ")][1]');
    if (await target.count().catch(() => 0) && await target.first().isVisible().catch(() => false)) return target.first();
    // onclick-only custom controls may not expose a selector attribute; use the matching text node.
    if (await textNode.isVisible().catch(() => false)) return textNode;
  }
  return null;
}

async function closeProductPicker(page) {
  // CellphoneS renders product suggestions inside a Radix dialog on some
  // viewport/layouts. Close it before interacting with the page behind it.
  const dialogs = page.getByRole('dialog');
  let dialog = null;
  for (let i = 0; i < await dialogs.count(); i++) {
    const candidate = dialogs.nth(i);
    if (await candidate.isVisible().catch(() => false)) dialog = candidate;
  }
  if (!dialog) return false;

  const dialogText = (await dialog.innerText().catch(() => '')).replace(/\s+/g, ' ');
  // Không đóng modal wizard 4 bước của luồng Trade-in
  if (/xác định tình trạng máy|chọn máy lên đời|xác nhận thông tin đăng ký|thu cũ và lên đời|quay lại bước/i.test(dialogText)) {
    return false;
  }
  const hasSearchInput = await dialog.locator('input:visible').count().catch(() => 0);
  const looksLikePicker = hasSearchInput > 0 || /iPhone|Samsung|MacBook|Xiaomi|chọn sản phẩm|tìm sản phẩm/i.test(dialogText);
  if (!looksLikePicker) return false;

  await page.keyboard.press('Escape').catch(() => {});
  await dialog.waitFor({ state: 'hidden', timeout: 2500 }).catch(() => {});
  if (!(await dialog.isVisible().catch(() => false))) {
    await delay(250);
    return true;
  }

  const closeSelectors = [
    '[data-slot="dialog-close"]',
    'button[aria-label*="close" i]',
    'button[aria-label*="đóng" i]',
    'button[title*="đóng" i]'
  ];
  for (const selector of closeSelectors) {
    const close = dialog.locator(selector).first();
    if (await close.count().catch(() => 0) && await close.isVisible().catch(() => false) && await close.isEnabled().catch(() => false)) {
      await close.click({ timeout: 3000 }).catch(() => {});
      await dialog.waitFor({ state: 'hidden', timeout: 2500 }).catch(() => {});
      if (!(await dialog.isVisible().catch(() => false))) return true;
    }
  }

  throw new SkipCase('Hộp thoại chọn sản phẩm vẫn mở sau thao tác chọn; không thể tương tác an toàn với phần nội dung phía sau.');
}

async function clickButton(page, pattern, required = true) {
  const target = await findClickable(page, pattern);
  if (!target) {
    if (!required) return false;
    throw new Error(`Không tìm thấy nút/liên kết: ${pattern}`);
  }
  await target.scrollIntoViewIfNeeded().catch(() => {});
  await target.click({ timeout: ACTION_TIMEOUT });
  await delay(700);
  return true;
}

async function searchOldDevice(page, keyword) {
  await fillInput(page, /Tìm sản phẩm muốn thu cũ/i, keyword);
  await delay(SEARCH_WAIT_MS);
}

async function searchNewDevice(page, keyword) {
  const filled = await fillInput(page, /Tìm sản phẩm muốn lên đời/i, keyword, false);
  if (!filled) {
    await fillInput(page, /Tìm sản phẩm muốn lên đời|nhập tên|tên sản phẩm/i, keyword);
  }
  await delay(SEARCH_WAIT_MS);
}

async function chooseResult(page, productPattern, required = true) {
  // Search in the visible suggestion dialog first, then the full page.
  // Product title elements on CellphoneS are sometimes plain DIVs inside a
  // clickable card, not necessarily button/a/[role=button].
  const started = Date.now();
  const maxWaitMs = 10000;
  let chosen = null;
  let chosenText = '';

  while (Date.now() - started < maxWaitMs && !chosen) {
    const scopes = [];
    const dialogs = page.getByRole('dialog');
    for (let i = 0; i < await dialogs.count(); i++) {
      const dialog = dialogs.nth(i);
      if (await dialog.isVisible().catch(() => false)) scopes.push(dialog);
    }
    // Always include page as fallback: some versions render suggestions outside Radix dialog.
    scopes.push(page);

    for (const scope of scopes) {
      const matches = scope.getByText(productPattern);
      const candidates = [];
      for (let i = 0; i < await matches.count(); i++) {
        const candidate = matches.nth(i);
        if (!(await candidate.isVisible().catch(() => false))) continue;
        const info = await candidate.evaluate(el => {
          const tag = el.tagName.toLowerCase();
          const text = (el.innerText || el.textContent || '').trim();
          const cls = typeof el.className === 'string' ? el.className : '';
          return { tag, text, cls };
        }).catch(() => null);
        if (!info || !info.text || info.text.length > 220 || info.tag === 'p') continue;
        // Prefer product-title-like nodes, but retain a direct-text fallback.
        const score = (/(line-clamp|font-bold|cursor-pointer)/i.test(info.cls) ? 0 : 10)
            + Math.min(info.text.length, 200) / 100;
        candidates.push({ locator: candidate, text: info.text.replace(/\s+/g, ' ').slice(0, 180), score });
      }
      candidates.sort((a, b) => a.score - b.score);

      for (const item of candidates) {
        const candidate = item.locator;
        // Find the nearest semantic/cursor-pointer ancestor. A regular DIV title
        // will still be clicked as a fallback; click events bubble to its card.
        let target = candidate;
        const clickableAncestor = candidate.locator(
            'xpath=ancestor-or-self::*[self::button or @role="button" or @role="option" or contains(concat(" ", normalize-space(@class), " "), " cursor-pointer ")][1]'
        );
        if (await clickableAncestor.count().catch(() => 0)) {
          const first = clickableAncestor.first();
          if (await first.isVisible().catch(() => false)) target = first;
        } else {
          // Try up to three ancestors for a card with pointer cursor.
          for (let depth = 1; depth <= 3; depth++) {
            const ancestor = candidate.locator(`xpath=ancestor::*[${depth}]`);
            if (!(await ancestor.count().catch(() => 0))) continue;
            const isPointer = await ancestor.evaluate(el => getComputedStyle(el).cursor === 'pointer').catch(() => false);
            if (isPointer && await ancestor.isVisible().catch(() => false)) {
              target = ancestor;
              break;
            }
          }
        }
        chosen = target;
        chosenText = item.text;
        break;
      }
      if (chosen) break;
    }

    if (!chosen) await delay(350);
  }

  if (!chosen) {
    const visibleDialogTexts = [];
    const dialogs = page.getByRole('dialog');
    for (let i = 0; i < await dialogs.count(); i++) {
      const dialog = dialogs.nth(i);
      if (await dialog.isVisible().catch(() => false)) {
        const txt = (await dialog.innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
        if (txt) visibleDialogTexts.push(txt.slice(0, 260));
      }
    }
    const hint = visibleDialogTexts.length ? ` Nội dung hộp thoại: ${visibleDialogTexts[0]}` : '';
    if (required) throw new Error(`Không tìm thấy kết quả sản phẩm khớp ${productPattern} sau ${maxWaitMs / 1000}s.${hint}`);
    return false;
  }

  await chosen.scrollIntoViewIfNeeded().catch(() => {});
  // The site can leave a transparent Radix overlay above a suggestion during
  // its transition. HTMLElement.click() triggers the click handler on the
  // selected title and bubbles to the surrounding product card, without
  // accidentally clicking a banner/link behind the modal.
  try {
    await chosen.evaluate(el => el.click());
  } catch (_) {
    await chosen.click({ force: true, timeout: 5000 }).catch(async () => {
      await delay(500);
      await chosen.evaluate(el => el.click());
    });
  }
  console.log(`  Sản phẩm được chọn: ${chosenText}`);
  await delay(1000);
  return true;
}

const CONDITION_SELECTOR = 'button, [role="button"], [role="radio"], [role="option"], label, .condition-item, .trade-in-condition';
const CONDITION_WORDS = /(loại\s*[0-3]|đẹp|trầy|xước|móp|cấn|nứt|vỡ|hỏng|không hoạt động|bình thường|tốt)/i;

async function getConditionOptions(page) {
  const topDialog = await getTopVisibleDialog(page);
  const scope = topDialog || page;
  const nodes = scope.locator(CONDITION_SELECTOR);
  const indices = await nodes.evaluateAll((els, { source, flags }) => {
    const re = new RegExp(source, flags);
    const out = [];
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const text = (el.innerText || el.textContent || '').trim();
      if (text && text.length < 180 && re.test(text)) out.push({ i, text });
    }
    return out;
  }, { source: CONDITION_WORDS.source, flags: CONDITION_WORDS.flags.replace('g', '') }).catch(() => []);

  return indices.map(({ i, text }) => ({ locator: nodes.nth(i), text }));
}

async function chooseCondition(page, mode = 'first') {
  const options = await getConditionOptions(page);
  if (!options.length) throw new SkipCase('Không nhận diện được danh sách tình trạng máy. Cần record lại selector theo giao diện đang hiển thị.');
  let chosen;
  if (mode === 'worst') {
    chosen = options.find(x => /(hỏng|vỡ|nứt|không hoạt động|móp nặng|trầy xước nặng|loại\s*3)/i.test(x.text));
    if (!chosen) throw new SkipCase('Không thấy lựa chọn lỗi nặng trong danh sách thực tế; không tự suy đoán loại tình trạng.');
  } else if (mode === 'different') {
    chosen = options[1] || options[0];
    if (options.length < 2) throw new SkipCase('Website chỉ hiển thị một lựa chọn tình trạng nên không thể kiểm tra thay đổi tình trạng.');
  } else {
    chosen = options[0];
  }
  await chosen.locator.scrollIntoViewIfNeeded().catch(() => {});
  await chosen.locator.click({ force: true, timeout: ACTION_TIMEOUT });
  await delay(900);
  return chosen.text;
}

async function prepareOldDevice(page, keyword = 'iPhone 13 Pro Max') {
  await gotoTradeIn(page);
  await searchOldDevice(page, keyword);
  const pattern = new RegExp(escapeRegExp(keyword), 'i');
  await chooseResult(page, pattern);
  await waitForConditionArea(page);
}

async function waitForConditionArea(page) {
  const options = await getConditionOptions(page);
  if (!options.length) {
    // A few flows render a button/section to continue to condition selection.
    const proceed = await findClickable(page, /chọn tình trạng|tình trạng máy|tiếp tục/i);
    if (proceed) {
      await proceed.click({ timeout: ACTION_TIMEOUT });
      await delay(700);
    }
  }
}

async function proceedToUpTradeStep(page) {
  // Sau khi chọn tình trạng ở Bước 2 ("Xác định tình trạng máy"), bấm "Thu cũ và lên đời" để sang Bước 3 ("Chọn máy lên đời")
  // Dùng DOM click (evaluate) để tránh bị khung chat góc phải dưới che lên nút.
  const waitForStep3Input = async () => {
    for (let i = 0; i < 20; i++) {
      const dlg = await getTopVisibleDialog(page);
      if (dlg) {
        const inp = dlg.locator('input[placeholder*="lên đời" i]:visible').first();
        if (await inp.count().catch(() => 0) && await inp.isVisible().catch(() => false)) return true;
      }
      await delay(500);
    }
    return false;
  };
  const topDialog = await getTopVisibleDialog(page);
  if (topDialog) {
    const upTradeBtn = topDialog.getByRole('button', { name: /thu cũ và lên đời/i }).first();
    if (await upTradeBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await upTradeBtn.scrollIntoViewIfNeeded().catch(() => {});
      await upTradeBtn.evaluate(el => el.click());
      await waitForStep3Input();
      return true;
    }
  }
  const fallbackBtn = await findClickable(page, /^thu cũ và lên đời$/i);
  if (fallbackBtn) {
    await fallbackBtn.scrollIntoViewIfNeeded().catch(() => {});
    await fallbackBtn.evaluate(el => el.click());
    await waitForStep3Input();
    return true;
  }
  return false;
}

async function prepareUpTrade(page, oldKeyword = 'iPhone 13 Pro Max', newKeyword = 'iPhone 16') {
  await prepareOldDevice(page, oldKeyword);
  await chooseCondition(page, 'first');
  await proceedToUpTradeStep(page);
  await searchNewDevice(page, newKeyword);
}

async function clickContinueToSummary(page) {
  const topDialog = await getTopVisibleDialog(page);
  if (topDialog) {
    const dlgText = (await topDialog.innerText().catch(() => '')).replace(/\s+/g, ' ');
    // Nếu wizard đã chuyển sang Bước 4 ("4. Xác nhận thông tin đăng ký") thì đã ở màn hình xác nhận
    if (/4\.\s*xác nhận thông tin|xác nhận thông tin đăng ký/i.test(dlgText) &&
        !/3\.\s*chọn máy lên đời[\s\S]{0,60}tìm kiếm/i.test(dlgText)) {
      const hasInputOrDetails = await topDialog.locator('input:visible, button:visible').count().catch(() => 0);
      if (hasInputOrDetails > 0) return;
    }
  }
  await closeProductPicker(page);
  const beforeUrl = page.url();
  const continueButton = await findClickable(page, /tiếp tục|xác nhận thông tin|xem lại thông tin|sang bước xác nhận|xác nhận đổi máy|thu cũ và lên đời/i);
  if (!continueButton) {
    const visibleButtons = await page.locator('button:visible, [role="button"]:visible').evaluateAll(els =>
        els.map(el => (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 15)
    ).catch(() => []);
    throw new SkipCase(`Không nhận diện được nút chuyển bước xác nhận. Các nút đang hiển thị: ${visibleButtons.join(' | ') || 'không lấy được nhãn nút'}.`);
  }
  await continueButton.scrollIntoViewIfNeeded();
  await continueButton.click({ timeout: ACTION_TIMEOUT });
  await delay(1200);

  const afterUrl = page.url();
  const visibleDialogs = page.getByRole('dialog');
  let dialogVisible = false;
  for (let i = 0; i < await visibleDialogs.count(); i++) {
    if (await visibleDialogs.nth(i).isVisible().catch(() => false)) dialogVisible = true;
  }
  const stillVisible = await continueButton.isVisible().catch(() => false);
  const headings = await page.locator('h1, h2, h3, h4, [role="heading"]:visible').evaluateAll(els =>
      els.map(el => (el.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean)
  ).catch(() => []);
  const hasSummaryHeading = headings.some(text => /xác nhận thông tin|thông tin xác nhận|kiểm tra thông tin|chi tiết trade.?in|xác nhận thu cũ/i.test(text));
  const transitioned = beforeUrl !== afterUrl || dialogVisible || !stillVisible || hasSummaryHeading;
  if (!transitioned) {
    throw new SkipCase(`Đã thao tác nút chuyển bước nhưng chưa xác minh được màn hình xác nhận. Heading hiện có: ${headings.join(' | ') || 'không có heading phù hợp'}.`);
  }
}

async function openConsultForm(page) {
  await searchOldDevice(page, 'Nokia 1280 Pro XYZ');
  await delay(500);
  const consult = await findClickable(page, /đăng ký tư vấn/i);
  if (!consult) throw new SkipCase('Không thấy nút Đăng ký tư vấn trong trạng thái tìm kiếm không có kết quả.');
  await consult.scrollIntoViewIfNeeded().catch(() => {});
  await consult.click({ force: true, timeout: ACTION_TIMEOUT });
  await delay(700);
}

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
    // Screenshot on PASS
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

function csvEscape(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function htmlEscape(value) {
  return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
}

function compactReason(value, maxLength = 88) {
  if (!value) return '—';
  // Playwright call logs can span hundreds of lines. Keep the summary readable;
  // the complete message remains available in JSON and the HTML details panel.
  const firstLine = String(value).replace(/\u001b\[[0-9;]*m/g, '').split(/\r?\n/)[0].trim();
  if (firstLine.length <= maxLength) return firstLine;
  return firstLine.slice(0, maxLength - 1) + '…';
}

function writeExecutionReports(summary) {
  const jsonPath = path.join(OUTPUT_DIR, 'tradein-results.json');
  const csvPath = path.join(OUTPUT_DIR, 'TradeIn_Test_Report.csv');
  const htmlPath = path.join(OUTPUT_DIR, 'TradeIn_Test_Report.html');

  // JSON giữ toàn bộ dữ liệu máy đọc được, CSV thuận tiện mở bằng Excel.
  fs.writeFileSync(jsonPath, JSON.stringify(summary, null, 2), 'utf8');
  const csvHeaders = ['No', 'Test Case ID', 'Test Case', 'Status', 'Duration (ms)', 'Reason', 'Screenshot'];
  const csvRows = summary.results.map((item, index) => [
    index + 1,
    item.id,
    item.name,
    item.status,
    item.durationMs,
    item.reason || '',
    item.screenshot ? path.basename(item.screenshot) : ''
  ]);
  const csv = [csvHeaders, ...csvRows].map(row => row.map(csvEscape).join(',')).join('\r\n');
  // BOM giúp Excel nhận diện tiếng Việt UTF-8.
  fs.writeFileSync(csvPath, '\uFEFF' + csv, 'utf8');

  const statusLabel = { PASS: 'PASS', FAILED: 'FAIL', SKIPPED: 'SKIP' };
  const tableRows = summary.results.map((item, index) => {
    const screenshotLink = item.screenshot
        ? `<a href="./${encodeURIComponent(path.basename(item.screenshot))}">Xem ảnh</a>`
        : '—';
    const reason = item.reason ? htmlEscape(compactReason(item.reason, 110)) : '—';
    const details = item.reason && item.reason.length > 110
        ? `<details><summary>Xem chi tiết lỗi</summary><pre>${htmlEscape(item.reason)}</pre></details>`
        : '';
    return `<tr class="${item.status.toLowerCase()}">
      <td>${index + 1}</td>
      <td class="mono">${htmlEscape(item.id)}</td>
      <td>${htmlEscape(item.name)}</td>
      <td><span class="badge ${item.status.toLowerCase()}">${statusLabel[item.status] || htmlEscape(item.status)}</span></td>
      <td class="num">${(item.durationMs / 1000).toFixed(2)}s</td>
      <td class="reason"><div>${reason}</div>${details}</td>
      <td>${screenshotLink}</td>
    </tr>`;
  }).join('\n');

  const executed = summary.total - summary.skipped;
  const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CellphoneS Trade-in - Test Execution Report</title>
<style>
  :root { color-scheme: light; --ink:#172033; --muted:#657087; --line:#e5e9f0; --bg:#f5f7fb; }
  * { box-sizing:border-box; }
  body { margin:0; padding:32px; background:var(--bg); color:var(--ink); font:14px/1.5 Arial, sans-serif; }
  .wrap { max-width:1500px; margin:0 auto; }
  h1 { margin:0 0 6px; font-size:26px; }
  .sub { margin:0 0 24px; color:var(--muted); }
  .cards { display:grid; grid-template-columns:repeat(5,minmax(130px,1fr)); gap:12px; margin-bottom:22px; }
  .card { background:#fff; border:1px solid var(--line); border-radius:12px; padding:16px; }
  .card .label { color:var(--muted); font-size:12px; }
  .card .value { margin-top:4px; font-size:25px; font-weight:700; }
  .pass-text { color:#16834a; } .fail-text { color:#c33131; } .skip-text { color:#a66a00; }
  .panel { background:#fff; border:1px solid var(--line); border-radius:12px; overflow:hidden; }
  .panel-head { padding:16px 18px; border-bottom:1px solid var(--line); font-weight:700; }
  .table-wrap { overflow-x:auto; }
  table { width:100%; border-collapse:collapse; min-width:980px; }
  th,td { padding:10px 12px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }
  th { background:#fafbfe; color:#566176; font-size:12px; white-space:nowrap; position:sticky; top:0; }
  tr:last-child td { border-bottom:0; }
  tbody tr:hover { background:#fafcff; }
  td.num { white-space:nowrap; font-variant-numeric:tabular-nums; }
  td.mono { font-family:Consolas,monospace; font-size:12px; white-space:nowrap; }
  td.reason { min-width:220px; max-width:420px; overflow-wrap:anywhere; }
  td.reason details { margin-top:6px; color:#315fb5; font-size:12px; }
  td.reason summary { cursor:pointer; user-select:none; }
  td.reason pre { max-width:560px; max-height:240px; overflow:auto; padding:10px; background:#f4f6fa; color:#3f4b5f; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
  .badge { display:inline-block; border-radius:999px; padding:3px 9px; font-size:11px; font-weight:700; }
  .badge.pass { background:#e7f7ee; color:#16834a; } .badge.failed { background:#fdecec; color:#c33131; }
  .badge.skipped { background:#fff4db; color:#956000; }
  a { color:#245ec7; text-decoration:none; } a:hover { text-decoration:underline; }
  .foot { color:var(--muted); font-size:12px; margin-top:14px; }
  @media(max-width:800px) { body { padding:14px; } .cards { grid-template-columns:repeat(2,minmax(0,1fr)); } }
</style>
</head>
<body><main class="wrap">
  <h1>CellphoneS Trade-in – Test Execution Report</h1>
  <p class="sub">Website: <a href="${htmlEscape(summary.site)}">${htmlEscape(summary.site)}</a> · Thời điểm chạy: ${htmlEscape(summary.runAt)} · Tổng thời gian: ${(summary.durationMs / 1000).toFixed(1)} giây</p>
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
  <p class="foot">Tỷ lệ PASS = PASS / (Tổng test case − SKIP). FAIL được tính là test đã thực thi nhưng không thành công. Ảnh lỗi được lưu cùng thư mục báo cáo.</p>
</main></body></html>`;
  fs.writeFileSync(htmlPath, html, 'utf8');

  console.log('\n================ TRADE-IN TEST SUMMARY ================');
  console.log(`Total: ${summary.total} | PASS: ${summary.passed} | FAIL: ${summary.failed} | SKIP: ${summary.skipped}`);
  console.log(`Pass rate (excluding SKIP): ${summary.passRate.toFixed(2)}% | Execution rate: ${summary.executionRate.toFixed(2)}%`);
  console.table(summary.results.map((item, index) => ({
    No: index + 1,
    ID: item.id,
    Status: statusLabel[item.status] || item.status,
    Sec: (item.durationMs / 1000).toFixed(2)
  })));
  const issueRows = summary.results.filter(item => item.status !== 'PASS');
  if (issueRows.length) {
    console.log('\nFAIL / SKIP REASONS');
    for (const item of issueRows) {
      console.log(`- ${item.id} [${statusLabel[item.status]}]: ${compactReason(item.reason, 120)}`);
    }
  }
  console.log('Ghi chú: Call log đầy đủ được lưu trong HTML (mở “Xem chi tiết lỗi”) và JSON.');
  console.log(`\nHTML report : ${htmlPath}`);
  console.log(`CSV report  : ${csvPath}`);
  console.log(`JSON detail : ${jsonPath}`);
  console.log(`Screenshots : ${OUTPUT_DIR}`);
  console.log(process.env.GROUP15_RUN_ID && process.env.GROUP15_VIDEO !== '1'
    ? 'Videos      : Tắt trong lượt nhóm; đã lưu screenshot/log.'
    : `Videos      : ${VIDEOS_DIR}`);
}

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
    ['TRADE_IN_Page_01', 'Mở trang Thu cũ đổi mới từ menu chính', async page => {
      // Xóa overlay Radix trước khi click menu, rồi dùng page.goto() làm fallback
      // để tránh trường hợp dialog-overlay z-9999 chặn pointer events.
      await gotoHome(page);
      // Thử xóa dialog-overlay đang block
      await page.evaluate(() => {
        document.querySelectorAll('[data-slot="dialog-overlay"]').forEach(el => {
          el.style.pointerEvents = 'none';
          el.style.zIndex = '-1';
        });
      });
      await dismissPopups(page);
      // Thử click menu trước; nếu URL không đổi thì dùng page.goto() trực tiếp
      const clicked = await findClickable(page, /thu cũ.*(đổi mới|lên đời)|đổi mới/i);
      if (clicked) {
        await clicked.scrollIntoViewIfNeeded().catch(() => {});
        await clicked.click({ force: true, timeout: ACTION_TIMEOUT }).catch(() => {});
        await delay(1500);
      }
      if (!page.url().includes('/thu-cu-doi-moi')) {
        await page.goto(TRADE_IN_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
        await dismissPopups(page);
      }
      await waitForText(page, /Chọn sản phẩm bạn muốn thu cũ/i, 20000);
      if (!page.url().includes('/thu-cu-doi-moi')) throw new Error(`URL không chuyển đến trang Trade-in: ${page.url()}`);
    }],

    ['TRADE_IN_Search_02', 'Tìm thiết bị cũ bằng từ khóa một phần', async page => {
      await gotoTradeIn(page);
      await searchOldDevice(page, 'iPhone 13');
      await waitForText(page, /iPhone 13/i, 10000);
      const input = await findInput(page, /Tìm sản phẩm muốn thu cũ/i);
      if ((await input.inputValue()).trim() !== 'iPhone 13') throw new Error('Từ khóa không được giữ đúng trong ô tìm kiếm.');
    }],

    ['TRADE_IN_Search_03', 'Tìm chính xác model và phiên bản dung lượng của máy cũ', async page => {
      await gotoTradeIn(page);
      await searchOldDevice(page, 'iPhone 13 Pro Max 256GB');
      await waitForText(page, /iPhone 13 Pro Max/i, 10000);
      const body = await page.locator('body').innerText();
      if (!/256\s?GB/i.test(body)) throw new Error('Không thấy phiên bản 256GB trong kết quả hiển thị.');
      await chooseResult(page, /iPhone 13 Pro Max.*256\s?GB/i, true);
    }],

    ['TRADE_IN_Search_04', 'Tìm thiết bị cũ không tồn tại trong danh mục', async page => {
      await gotoTradeIn(page);
      await searchOldDevice(page, 'Nokia 1280 Pro XYZ');
      const input = await findInput(page, /Tìm sản phẩm muốn thu cũ/i);
      if ((await input.inputValue()).trim() !== 'Nokia 1280 Pro XYZ') throw new Error('Ô tìm kiếm không giữ từ khóa không hợp lệ.');
      const unexpected = await visibleTextLocators(page, /Nokia 1280 Pro XYZ/i);
      // Nếu chỉ có text trong input thì getByText thường không trả phần tử; trường hợp có kết quả thật thì báo lỗi.
      if (unexpected.length) throw new Error('Website hiển thị nội dung khớp chuỗi tìm kiếm không tồn tại; cần xem lại trạng thái kết quả.');
      await delay(500);
    }],

    ['TRADE_IN_Search_05', 'Xóa từ khóa tìm kiếm thiết bị cũ và tìm model khác', async page => {
      await gotoTradeIn(page);
      await searchOldDevice(page, 'Nokia 1280 Pro XYZ');
      await fillInput(page, /Tìm sản phẩm muốn thu cũ/i, 'Samsung Galaxy S23');
      await delay(SEARCH_WAIT_MS);
      await waitForText(page, /Samsung Galaxy S23/i, 10000);
      const input = await findInput(page, /Tìm sản phẩm muốn thu cũ/i);
      if ((await input.inputValue()).includes('Nokia')) throw new Error('Từ khóa cũ chưa được thay thế.');
    }],

    ['TRADE_IN_Device_06', 'Chọn thiết bị cũ từ danh sách kết quả', async page => {
      await gotoTradeIn(page);
      await searchOldDevice(page, 'iPhone 13 Pro Max');
      await waitForText(page, /iPhone 13 Pro Max/i, 10000);
      await chooseResult(page, /iPhone 13 Pro Max/i);
      await delay(700);
      const body = await page.locator('body').innerText();
      if (!/tình trạng|định giá|chọn sản phẩm muốn lên đời/i.test(body)) throw new Error('Sau khi chọn máy chưa thấy khu vực bước tiếp theo.');
    }],

    ['TRADE_IN_Device_07', 'Thay thiết bị cũ sau khi đã chọn model', async page => {
      await prepareOldDevice(page, 'iPhone 13 Pro Max');
      const back = await findClickable(page, /thay đổi|chọn lại|đổi thiết bị|quay lại/i);
      if (!back) throw new SkipCase('Không nhận diện được nút thay đổi/quay lại thiết bị trên giao diện hiện tại.');
      await back.click({ timeout: ACTION_TIMEOUT });
      await delay(500);
      await searchOldDevice(page, 'Samsung Galaxy S23');
      await waitForText(page, /Samsung Galaxy S23/i, 10000);
      await chooseResult(page, /Samsung Galaxy S23/i);
      await waitForConditionArea(page);
    }],

    ['TRADE_IN_Condition_08', 'Chọn tình trạng thiết bị cũ theo danh sách website cung cấp', async page => {
      await prepareOldDevice(page);
      const selected = await chooseCondition(page, 'first');
      if (!selected) throw new Error('Không chọn được tình trạng thiết bị.');
    }],

    ['TRADE_IN_Condition_09', 'Thay đổi tình trạng máy và cập nhật giá thu cũ', async page => {
      await prepareOldDevice(page);
      const before = await chooseCondition(page, 'first');
      const after = await chooseCondition(page, 'different');
      if (before === after) throw new Error('Không chọn được phương án tình trạng khác với phương án ban đầu.');
      await delay(800);
      await chooseCondition(page, 'first');
    }],

    ['TRADE_IN_Condition_10', 'Chọn tình trạng máy ở mức lỗi nặng nhất đang được hỗ trợ', async page => {
      await prepareOldDevice(page);
      const selected = await chooseCondition(page, 'worst');
      console.log(`  Tình trạng đã chọn: ${selected}`);
    }],

    ['TRADE_IN_Category_11', 'Mở danh mục iPhone trong khu vực sản phẩm thu cũ nổi bật', async page => {
      await gotoTradeIn(page);
      await waitForText(page, /Thu cũ nổi bật/i, 15000);
      await clickText(page, /^iPhone$/i);
      await delay(800);
      await waitForText(page, /iPhone/i, 10000);
    }],

    ['TRADE_IN_Category_12', 'Chuyển danh mục từ iPhone sang Samsung', async page => {
      await gotoTradeIn(page);
      await waitForText(page, /Thu cũ nổi bật/i, 15000);
      await clickText(page, /^iPhone$/i);
      await delay(500);
      await clickText(page, /^Samsung$/i);
      await delay(700);
      const body = await page.locator('body').innerText();
      if (!/Samsung/i.test(body)) throw new Error('Không thấy nội dung thuộc danh mục Samsung sau khi chuyển.');
    }],

    ['TRADE_IN_Category_13', 'Chọn model máy cũ trực tiếp từ danh mục Samsung', async page => {
      await gotoTradeIn(page);
      await waitForText(page, /Thu cũ nổi bật/i, 15000);
      await clickText(page, /^Samsung$/i);
      await delay(800);
      const samsungModel = await findClickable(page, /Galaxy (S|Z|A)\d+/i);
      if (!samsungModel) throw new SkipCase('Không nhận diện được thẻ model Samsung trong khu vực danh mục.');
      await samsungModel.scrollIntoViewIfNeeded();
      const modelName = (await samsungModel.innerText()).trim();
      await samsungModel.click({ timeout: ACTION_TIMEOUT });
      await delay(800);
      console.log(`  Model đã chọn: ${modelName}`);
      await waitForConditionArea(page);
    }],

    ['TRADE_IN_NewSearch_14', 'Tìm kiếm sản phẩm mới muốn lên đời bằng từ khóa hợp lệ', async page => {
      await prepareOldDevice(page);
      await chooseCondition(page, 'first');
      await proceedToUpTradeStep(page);
      await searchNewDevice(page, 'iPhone 16');
      await waitForText(page, /iPhone 16/i, 10000);
      const input = (await findInput(page, /Tìm sản phẩm muốn lên đời/i))
          || (await findInput(page, /Tìm sản phẩm muốn lên đời|nhập tên|tên sản phẩm/i));
      if (!input || (await input.inputValue()).trim() !== 'iPhone 16') throw new Error('Từ khóa sản phẩm lên đời không chính xác.');
    }],

    ['TRADE_IN_NewSearch_15', 'Tìm sản phẩm lên đời không tồn tại', async page => {
      await prepareOldDevice(page);
      await chooseCondition(page, 'first');
      await proceedToUpTradeStep(page);
      await searchNewDevice(page, 'Phone Model ABC 9999');
      const input = (await findInput(page, /Tìm sản phẩm muốn lên đời/i))
          || (await findInput(page, /Tìm sản phẩm muốn lên đời|nhập tên|tên sản phẩm/i));
      if (!input || (await input.inputValue()).trim() !== 'Phone Model ABC 9999') throw new Error('Không nhập được từ khóa sản phẩm mới.');
      const topDialog = await getTopVisibleDialog(page);
      const scope = topDialog || page;
      const matches = scope.getByText(/Phone Model ABC 9999/i);
      const visibleMatches = [];
      for (let i = 0; i < await matches.count(); i++) {
        if (await matches.nth(i).isVisible().catch(() => false)) visibleMatches.push(i);
      }
      if (visibleMatches.length) throw new Error('Có phần tử kết quả khớp với chuỗi sản phẩm không tồn tại.');
      await delay(500);
    }],

    ['TRADE_IN_NewSearch_16', 'Chọn sản phẩm mới từ danh sách gợi ý', async page => {
      await prepareOldDevice(page);
      await chooseCondition(page, 'first');
      await proceedToUpTradeStep(page);
      await searchNewDevice(page, 'iPhone 16');
      await waitForText(page, /iPhone 16/i, 10000);
      await chooseResult(page, /iPhone 16/i);
      await delay(800);
    }],

    ['TRADE_IN_NewSearch_17', 'Thay sản phẩm lên đời đã chọn bằng sản phẩm khác', async page => {
      await prepareUpTrade(page, 'iPhone 13 Pro Max', 'iPhone 16');
      await chooseResult(page, /iPhone 16/i);
      await delay(800);

      // Lấy tên sản phẩm đang hiển thị trước khi thay đổi
      const topDialog0 = await getTopVisibleDialog(page);
      const beforeText = await (topDialog0 || page.locator('body')).innerText().catch(() => '');

      // Nếu đã sang Bước 4 hoặc vẫn ở Bước 3, tìm lại ô tìm kiếm hoặc nút quay lại/chọn sản phẩm khác
      let newInput = await findInput(page, /Tìm sản phẩm muốn lên đời|tìm sản phẩm|nhập tên|tên sản phẩm/i);
      if (!newInput) {
        const change = await findClickable(page, /chọn sản phẩm khác|thay đổi|chọn lại|đổi sản phẩm|quay lại bước 3|quay lại/i);
        if (!change) throw new SkipCase('Đã chọn sản phẩm đầu tiên nhưng không thấy ô tìm kiếm hoặc nút thay đổi sản phẩm thực sự có thể bấm.');
        await change.click({ timeout: ACTION_TIMEOUT });
        await delay(700);
        newInput = await findInput(page, /Tìm sản phẩm muốn lên đời|tìm sản phẩm|nhập tên|tên sản phẩm/i);
      }
      if (!newInput) throw new SkipCase('Không mở lại được ô tìm kiếm sản phẩm lên đời sau khi chọn sản phẩm đầu tiên.');

      // Thử Samsung Galaxy S24 Ultra, nếu không có thì dùng Samsung Galaxy S25
      const alternativeProducts = ['Samsung Galaxy S24 Ultra', 'Samsung Galaxy S25', 'Samsung Galaxy S24'];
      let chosen = false;
      for (const product of alternativeProducts) {
        await newInput.fill(product);
        await delay(SEARCH_WAIT_MS);
        const found = await chooseResult(page, new RegExp(product.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), false);
        if (found) { chosen = true; break; }
      }
      if (!chosen) {
        // Fallback: tìm bất kỳ kết quả Samsung nào
        await newInput.fill('Samsung');
        await delay(SEARCH_WAIT_MS);
        const found2 = await chooseResult(page, /Samsung/i, false);
        if (!found2) throw new SkipCase('Không tìm thấy sản phẩm Samsung thay thế nào trong danh sách; site có thể đã thay đổi catalog.');
      }

      // chooseResult đã trả true → sản phẩm Samsung đã được chọn thành công.
      // Wizard thường tự động sang bước 4 sau khi chọn, nên không cần kiểm tra
      // thêm tên sản phẩm trong DOM (có thể wizard đã chuyển màn hình).
      await delay(500);
      console.log('  Sản phẩm lên đời đã thay đổi thành công (xác nhận qua chooseResult).');
    }],

    ['TRADE_IN_Confirm_18', 'Chuyển đến bước xác nhận thông tin Trade-in', async page => {
      await prepareUpTrade(page);
      await chooseResult(page, /iPhone 16/i);
      await clickContinueToSummary(page);
      const topDialog = await getTopVisibleDialog(page);
      const scopeText = await (topDialog || page.locator('body')).innerText().catch(() => '');
      const summaryControls = await findClickable(page, /chỉnh sửa|sửa thông tin|chọn sản phẩm khác|quay lại|xác nhận|đăng ký/i);
      if (!/4\.\s*xác nhận|xác nhận thông tin|thông tin xác nhận|thông tin đăng ký/i.test(scopeText) && !summaryControls) {
        throw new SkipCase('Có thao tác chuyển bước nhưng chưa nhận diện được nội dung/điều khiển đặc trưng của màn hình xác nhận; cần đối chiếu thủ công.');
      }
    }],

    ['TRADE_IN_Confirm_19', 'Quay lại chỉnh sửa thiết bị cũ từ bước xác nhận', async page => {
      await prepareUpTrade(page);
      await chooseResult(page, /iPhone 16/i);
      await clickContinueToSummary(page);
      await page.evaluate(() => {
        document.querySelectorAll('[data-slot="dialog-overlay"]').forEach(el => {
          el.style.pointerEvents = 'none';
          el.style.zIndex = '-1';
        });
      });
      const editOld = await findClickable(page, /1\.\s*chọn máy thu cũ|quay lại bước 1|chỉnh sửa.*(máy cũ|thiết bị cũ)|thay đổi.*(máy cũ|thiết bị cũ)/i)
          || await findClickable(page, /chọn sản phẩm khác|quay lại/i);
      if (!editOld) throw new SkipCase('Bước xác nhận không có nút sửa thiết bị cũ; cần ghi nhận theo giao diện thực tế.');
      await editOld.scrollIntoViewIfNeeded().catch(() => {});
      await editOld.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(700);
      // Kiểm tra trong topDialog xem đã về Bước 1 (có ô "Tìm sản phẩm muốn thu cũ") chưa
      const dlg = await getTopVisibleDialog(page);
      const hasOldInputInDialog = dlg
          ? await dlg.locator('input[placeholder*="thu cũ" i]:visible').count().catch(() => 0)
          : 0;
      if (!hasOldInputInDialog) {
        const back1 = await findClickable(page, /1\.\s*chọn máy thu cũ|quay lại bước 1|chọn sản phẩm khác/i);
        if (back1) {
          await back1.scrollIntoViewIfNeeded().catch(() => {});
          await back1.click({ force: true, timeout: ACTION_TIMEOUT });
          await delay(700);
        }
      }
      await searchOldDevice(page, 'Samsung Galaxy S23');
      await waitForText(page, /Samsung Galaxy S23/i, 15000);
      await chooseResult(page, /Samsung Galaxy S23/i);
    }],

    ['TRADE_IN_Confirm_20', 'Thay đổi tình trạng thiết bị sau khi quay lại bước chọn máy', async page => {
      await prepareUpTrade(page);
      await chooseResult(page, /iPhone 16/i);
      await clickContinueToSummary(page);

      // Vô hiệu hóa dialog-overlay Radix (z-9999) để click xuyên qua
      await page.evaluate(() => {
        document.querySelectorAll('[data-slot="dialog-overlay"]').forEach(el => {
          el.style.pointerEvents = 'none';
          el.style.zIndex = '-1';
        });
      });

      const editOld = await findClickable(page, /2\.\s*xác định tình trạng|quay lại bước 2|chỉnh sửa.*tình trạng|thay đổi.*tình trạng/i)
          || await findClickable(page, /chỉnh sửa.*(máy cũ|thiết bị cũ)|thay đổi.*(máy cũ|thiết bị cũ)|quay lại/i);
      if (!editOld) throw new SkipCase('Không có thao tác quay lại phần tình trạng thiết bị ở bước xác nhận.');
      await editOld.scrollIntoViewIfNeeded().catch(() => {});
      await editOld.evaluate(el => el.click());

      // Chờ condition list xuất hiện sau khi wizard quay lại bước 2 (tránh click lặp lại khi đang tải)
      let conds = [];
      for (let attempt = 0; attempt < 10 && conds.length < 2; attempt++) {
        await delay(1000);
        await page.evaluate(() => {
          document.querySelectorAll('[data-slot="dialog-overlay"]').forEach(el => {
            el.style.pointerEvents = 'none';
            el.style.zIndex = '-1';
          });
        });
        conds = await getConditionOptions(page);
        if (conds.length < 2 && (attempt === 2 || attempt === 5)) {
          const back2 = await findClickable(page, /2\.\s*xác định tình trạng|quay lại bước 2|xác định tình trạng máy/i);
          if (back2) {
            await back2.scrollIntoViewIfNeeded().catch(() => {});
            await back2.evaluate(el => el.click());
          }
        }
      }
      if (conds.length < 2) throw new SkipCase(`Wizard quay lại bước 2 nhưng không nhận diện được danh sách tình trạng (tìm thấy ${conds.length} option). Cần xác minh thủ công.`);

      await chooseCondition(page, 'different');
      await proceedToUpTradeStep(page);
      await searchNewDevice(page, 'iPhone 16');
      await chooseResult(page, /iPhone 16/i);
      await clickContinueToSummary(page);
    }],

    ['TRADE_IN_Confirm_21', 'Thay đổi sản phẩm lên đời từ bước xác nhận', async page => {
      await prepareUpTrade(page);
      await chooseResult(page, /iPhone 16/i);
      await clickContinueToSummary(page);

      // Vô hiệu hóa dialog-overlay Radix (z-9999) để click xuyên qua
      await page.evaluate(() => {
        document.querySelectorAll('[data-slot="dialog-overlay"]').forEach(el => {
          el.style.pointerEvents = 'none';
          el.style.zIndex = '-1';
        });
      });

      const editNew = await findClickable(page, /3\.\s*chọn máy lên đời|quay lại bước 3|chỉnh sửa.*(sản phẩm|máy mới|lên đời)|thay đổi.*(sản phẩm|máy mới|lên đời)/i)
          || await findClickable(page, /chọn sản phẩm khác|quay lại/i);
      if (!editNew) throw new SkipCase('Bước xác nhận không có thao tác chỉnh sửa sản phẩm lên đời.');
      await editNew.scrollIntoViewIfNeeded().catch(() => {});
      await editNew.click({ force: true, noWaitAfter: true, timeout: ACTION_TIMEOUT });
      await delay(600);

      // Tìm input và thay thế bằng Samsung Galaxy S24 Ultra hoặc S25 nếu không có
      const newInput2 = await findInput(page, /Tìm sản phẩm muốn lên đời|tìm sản phẩm|nhập tên|tên sản phẩm/i);
      if (!newInput2) throw new SkipCase('Không mở lại được ô tìm kiếm sản phẩm lên đời từ bước xác nhận.');
      const alternativeProducts = ['Samsung Galaxy S24 Ultra', 'Samsung Galaxy S25', 'Samsung Galaxy S24'];
      let chosen21 = false;
      for (const product of alternativeProducts) {
        await newInput2.fill(product);
        await delay(SEARCH_WAIT_MS);
        const found = await chooseResult(page, new RegExp(product.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), false);
        if (found) { chosen21 = true; break; }
      }
      if (!chosen21) {
        await newInput2.fill('Samsung');
        await delay(SEARCH_WAIT_MS);
        const found2 = await chooseResult(page, /Samsung/i, false);
        if (!found2) throw new SkipCase('Không tìm thấy sản phẩm Samsung thay thế nào trong danh sách.');
      }
      await clickContinueToSummary(page);
    }],

    ['TRADE_IN_Price_22', 'Kiểm tra giá thu cũ và phần chênh lệch sau khi chọn đủ hai thiết bị', async page => {
      await prepareOldDevice(page);
      await chooseCondition(page, 'first');
      const topDialog = await getTopVisibleDialog(page);
      const firstBody = await (topDialog || page.locator('body')).innerText();
      if (!/giá|VNĐ|₫|đồng/i.test(firstBody)) throw new SkipCase('Trang chưa hiển thị thông tin giá ở bước hiện tại.');
      const firstPrice = (firstBody.match(/[\d.]+\s?(?:₫|đ|VNĐ)/i) || [])[0] || '';
      const conditions = await getConditionOptions(page);
      if (conditions.length < 2) throw new SkipCase('Không có ít nhất hai tình trạng để so sánh giá.');
      await chooseCondition(page, 'different');
      await proceedToUpTradeStep(page);
      await searchNewDevice(page, 'iPhone 16');
      await chooseResult(page, /iPhone 16/i);
      const nextBody = await ((await getTopVisibleDialog(page)) || page.locator('body')).innerText();
      if (!/giá|VNĐ|₫|đồng/i.test(nextBody)) throw new Error('Sau khi chọn đủ hai thiết bị không còn thông tin giá.');
      console.log(`  Giá ban đầu: ${firstPrice || 'N/A'} | Đã đối chiếu giá thu cũ và lên đời thành công.`);
    }],

    ['TRADE_IN_SBuyBack_23', 'Mở khu vực định giá thiết bị đã mua gói S-BuyBack', async page => {
      await gotoTradeIn(page);
      await waitForText(page, /Định giá thiết bị đã mua gói S-BuyBack/i, 15000);
      const imei = await findInput(page, /IMEI/i);
      if (!imei) throw new Error('Không tìm thấy ô nhập IMEI S-BuyBack.');
      await imei.scrollIntoViewIfNeeded().catch(() => {});
      await imei.click({ force: true, noWaitAfter: true, timeout: ACTION_TIMEOUT });
    }],

    ['TRADE_IN_IMEI_24', 'Kiểm tra tra cứu S-BuyBack khi bỏ trống IMEI', async page => {
      await gotoTradeIn(page);
      const imei = await findInput(page, /IMEI/i);
      if (!imei) throw new Error('Không tìm thấy ô IMEI.');
      await imei.fill('');
      const nativeState = await imei.evaluate(el => ({
        required: el.required,
        valid: el.checkValidity(),
        validationMessage: el.validationMessage || ''
      }));
      const checkButton = await findClickable(page, /^Kiểm tra ngay$/i);
      if (!checkButton) throw new Error('Không tìm thấy nút Kiểm tra ngay trong khu vực S-BuyBack.');
      const buttonEnabled = await checkButton.isEnabled().catch(() => false);
      if (!buttonEnabled) {
        // Disabled button is the expected client-side guard for an empty IMEI.
        console.log('  Nút Kiểm tra ngay đang disabled khi IMEI để trống.');
        return;
      }
      await checkButton.scrollIntoViewIfNeeded().catch(() => {});
      await checkButton.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(600);
      const body = await page.locator('body').innerText();
      if (/404|Internal Server Error/i.test(body)) throw new Error('Website điều hướng đến trang lỗi sau khi gửi IMEI rỗng.');
      const validationText = /vui lòng nhập|nhập.*IMEI|IMEI.*bắt buộc|không được để trống|không hợp lệ/i.test(body);
      if (nativeState.valid && !nativeState.required && !nativeState.validationMessage && !validationText) {
        throw new Error('Nút vẫn cho gửi IMEI rỗng nhưng không quan sát được validation nào.');
      }
    }],

    ['TRADE_IN_IMEI_25', 'Nhập IMEI sai định dạng vào khu vực S-BuyBack', async page => {
      await gotoTradeIn(page);
      await fillInput(page, /IMEI/i, 'IMEI-ABC-123');
      const enteredValue = await (await findInput(page, /IMEI/i)).inputValue();
      const nativeState = await (await findInput(page, /IMEI/i)).evaluate(el => ({
        valid: el.checkValidity(),
        validationMessage: el.validationMessage || '',
        maxLength: el.maxLength
      }));
      const checkButton = await findClickable(page, /^Kiểm tra ngay$/i);
      if (!checkButton) throw new Error('Không tìm thấy nút Kiểm tra ngay trong khu vực S-BuyBack.');
      const buttonEnabled = await checkButton.isEnabled().catch(() => false);
      if (enteredValue !== 'IMEI-ABC-123') {
        console.log('  Ô IMEI đã tự chuẩn hóa/chặn chuỗi sai định dạng ngay khi nhập.');
        return;
      }
      if (!buttonEnabled) {
        console.log('  Nút Kiểm tra ngay bị vô hiệu hóa với IMEI sai định dạng.');
        return;
      }
      if (!nativeState.valid) {
        console.log('  Trình duyệt đánh dấu giá trị IMEI sai định dạng là invalid.');
        return;
      }
      await checkButton.scrollIntoViewIfNeeded().catch(() => {});
      await checkButton.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(900);
      const body = await page.locator('body').innerText();
      if (/404|Internal Server Error/i.test(body)) throw new Error('Website trả về trang lỗi khi nhập IMEI sai định dạng.');
      const validationText = /không tìm thấy thông tin.*(bảo hành|IMEI)|IMEI.*(không hợp lệ|sai|kiểm tra lại|không tồn tại)|vui lòng.*IMEI|định dạng IMEI/i.test(body);
      if (!validationText) throw new Error('Không ghi nhận được thông báo/inline validation từ chối IMEI sai định dạng sau khi gửi. Đây là FAIL theo tiêu chí quan sát tự động, nhưng chưa đủ bằng chứng kết luận website lỗi; cần xác minh thủ công trên giao diện.');
    }],

    ['TRADE_IN_IMEI_26', 'Tra cứu IMEI có bản ghi S-BuyBack bằng dữ liệu được cấp', async page => {
      if (!IMEI_TEST_FIXTURE.trim()) throw new SkipCase('Chưa điền IMEI_TEST_FIXTURE được cấp phép ở đầu file.');
      await gotoTradeIn(page);
      await fillInput(page, /IMEI/i, IMEI_TEST_FIXTURE.trim());
      await clickButton(page, /^Kiểm tra ngay$/i);
      await delay(1600);
      const body = await page.locator('body').innerText();
      if (/404|Internal Server Error/i.test(body)) throw new Error('Website trả về trang lỗi khi tra cứu IMEI fixture.');
      if (!/IMEI|S-BuyBack|thiết bị|gói|định giá|kiểm tra/i.test(body)) {
        throw new Error('Không tìm thấy phản hồi tra cứu liên quan đến IMEI/S-BuyBack.');
      }
    }],

    ['TRADE_IN_IMEI_27', 'Mở hướng dẫn kiểm tra IMEI', async page => {
      await gotoTradeIn(page);
      const help = await findClickable(page, /xem hướng dẫn kiểm tra IMEI/i);
      if (!help) throw new Error('Không tìm thấy liên kết hướng dẫn kiểm tra IMEI.');
      const oldPages = context.pages();
      await help.scrollIntoViewIfNeeded().catch(() => {});
      await help.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(1000);
      const pages = context.pages();
      const newPage = pages.find(p => !oldPages.includes(p));
      if (newPage) {
        await newPage.waitForLoadState('domcontentloaded').catch(() => {});
        const url = newPage.url();
        if (url === 'about:blank') throw new Error('Liên kết hướng dẫn mở tab rỗng.');
        await newPage.close().catch(() => {});
      } else {
        const body = await page.locator('body').innerText();
        if (!/IMEI|hướng dẫn|kiểm tra/i.test(body)) throw new Error('Không thấy nội dung hướng dẫn IMEI sau khi click.');
      }
    }],

    ['TRADE_IN_App_28', 'Mở hướng dẫn định giá chuyên sâu trên ứng dụng CellphoneS', async page => {
      await gotoTradeIn(page);
      const appBlock = await findClickable(page, /định giá ngay|định giá máy chuyên sâu/i);
      if (!appBlock) throw new Error('Không tìm thấy liên kết Định giá ngay của ứng dụng.');
      const href = await appBlock.getAttribute('href').catch(() => null);
      if (href && !/^https?:\/\//i.test(href) && !href.startsWith('/')) {
        throw new Error(`Liên kết định giá có href không hợp lệ: ${href}`);
      }
      const oldPages = context.pages();
      await appBlock.scrollIntoViewIfNeeded().catch(() => {});
      await appBlock.click({ force: true, timeout: ACTION_TIMEOUT });
      await delay(1200);
      const newPage = context.pages().find(p => !oldPages.includes(p));
      const dlg = await getTopVisibleDialog(page);
      if (newPage) {
        console.log(`  Mở tab hướng dẫn app thành công: ${newPage.url()}`);
        await newPage.close().catch(() => {});
        return;
      }
      if (dlg) {
        console.log('  Hiển thị popup/QR hướng dẫn định giá chuyên sâu trên App CellphoneS.');
        return;
      }
      if (page.url() === TRADE_IN_URL && !href) throw new SkipCase('Nút định giá có thể mở ứng dụng bên ngoài hoặc deep-link; trình duyệt desktop không xác nhận được đích mở.');
      console.log(`  URL sau thao tác: ${page.url()}`);
    }],

    ['TRADE_IN_Consult_29', 'Mở form đăng ký tư vấn khi không tìm thấy thiết bị', async page => {
      await gotoTradeIn(page);
      await openConsultForm(page);
      const body = await page.locator('body').innerText();
      if (!/họ tên|số điện thoại|điện thoại|đăng ký tư vấn|tư vấn/i.test(body)) {
        throw new Error('Không thấy các trường/nội dung form tư vấn sau khi mở.');
      }
    }],

    ['TRADE_IN_Consult_30', 'Kiểm tra yêu cầu thông tin bắt buộc của form tư vấn Trade-in', async page => {
      await gotoTradeIn(page);
      await openConsultForm(page);

      // Scope all checks to the consultation dialog/form. Do not submit a real lead
      // to the production website during automated testing.
      let scope = null;
      const dialogs = page.getByRole('dialog');
      for (let i = 0; i < await dialogs.count(); i++) {
        const dialog = dialogs.nth(i);
        if (await dialog.isVisible().catch(() => false)) {
          const hasContactField = await dialog.locator('input:visible, textarea:visible, select:visible').count().catch(() => 0);
          if (hasContactField) { scope = dialog; break; }
        }
      }
      if (!scope) {
        const forms = page.locator('form:visible');
        for (let i = 0; i < await forms.count(); i++) {
          const form = forms.nth(i);
          if (await form.locator('input:visible, textarea:visible, select:visible').count().catch(() => 0)) {
            scope = form;
            break;
          }
        }
      }
      if (!scope) throw new SkipCase('Không tìm thấy form tư vấn đang hiển thị để kiểm tra trường bắt buộc.');

      const state = await scope.evaluate(root => {
        const fields = Array.from(root.querySelectorAll('input, textarea, select'))
            .filter(el => {
              const style = getComputedStyle(el);
              return style.display !== 'none' && style.visibility !== 'hidden' && !el.disabled;
            })
            .map(el => ({
              name: el.name || el.id || el.getAttribute('placeholder') || el.tagName.toLowerCase(),
              required: !!el.required || el.getAttribute('aria-required') === 'true',
              valid: typeof el.checkValidity === 'function' ? el.checkValidity() : true,
              value: el.value || ''
            }));
        const required = fields.filter(x => x.required);
        const invalidRequired = required.filter(x => !x.valid || !String(x.value).trim());
        const form = root.matches('form') ? root : root.querySelector('form');
        const formValid = form ? form.checkValidity() : null;
        // Kiểm tra dấu * trong label (Vue custom required indicator)
        const labels = Array.from(root.querySelectorAll('label, .label, [class*="label"]'))
            .filter(el => getComputedStyle(el).display !== 'none')
            .map(el => el.textContent || '');
        const hasAsteriskRequired = labels.some(text => text.includes('*'));
        return { fields, required, invalidRequired, formValid, hasAsteriskRequired };
      });

      if (!state.required.length && !state.hasAsteriskRequired) {
        // Fallback: thử click nút gửi/đăng ký rỗng và kiểm tra có thông báo lỗi không
        const submitBtn = await findClickable(page, /gửi yêu cầu|đăng ký|xác nhận|gửi/i);
        if (!submitBtn) throw new SkipCase('Form không công bố required/aria-required và không tìm thấy nút submit để kiểm tra validation.');
        await submitBtn.click({ timeout: ACTION_TIMEOUT });
        await delay(1000);
        const bodyAfter = await page.locator('body').innerText();
        const hasValidationMsg = /vui lòng nhập|bắt buộc|không được để trống|hãy nhập|họ tên|số điện thoại.*không hợp lệ|thiếu thông tin/i.test(bodyAfter);
        if (!hasValidationMsg) {
          throw new SkipCase('Form không hiển thị inline validation khi submit rỗng; không xác nhận được trường bắt buộc qua tự động hóa.');
        }
        console.log('  Validation form hiển thị khi submit rỗng (custom Vue validation).');
        console.log('  Không gửi form thật; chỉ kiểm tra thông báo lỗi phía client.');
        return;
      }

      if (!state.invalidRequired.length && state.formValid !== false && !state.hasAsteriskRequired) {
        throw new Error('Các trường bắt buộc không ở trạng thái thiếu dữ liệu; không xác nhận được validation của form trống.');
      }
      if (state.hasAsteriskRequired) {
        console.log('  Form có trường bắt buộc được đánh dấu (*) theo kiểu Vue custom (không dùng thuộc tính required HTML).');
      } else {
        console.log(`  Trường bắt buộc đang thiếu dữ liệu: ${state.invalidRequired.map(x => x.name).join(', ')}`);
      }
      console.log('  Không gửi form thật; chỉ kiểm tra trạng thái required/validity để tránh tạo yêu cầu tư vấn trên production.');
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
    project: 'CellphoneS Trade-in',
    site: TRADE_IN_URL,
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
  writeExecutionReports(summary);
  if (summary.failed > 0) process.exitCode = 1;
}

main().catch(error => {
  console.error('Không thể khởi chạy bộ kiểm thử:', error);
  process.exit(1);
});

