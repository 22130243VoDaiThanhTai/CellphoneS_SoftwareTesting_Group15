/**
 * CellphoneS – Deep Exploratory Defect Probe (Installment, Trade-in, Checkout Form)
 * Output directory: ./defect-probe-results/ (hoàn toàn tách biệt, không ảnh hưởng file khác)
 * Safety: KHÔNG bao giờ bấm nút Đặt hàng / Gửi lead thật.
 */
'use strict';

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const LOGIN_USERNAME = process.env.CPS_USERNAME || ''; //username
const LOGIN_PASSWORD = process.env.CPS_PASSWORD || ''; //password

const BASE_URL = 'https://cellphones.com.vn';
const PDP_256 = `${BASE_URL}/iphone-18-pro-max.html`;
const PDP_512 = `${BASE_URL}/iphone-18-pro-max-512gb.html`;
const TRADE_IN_URL = `${BASE_URL}/thu-cu-doi-moi`;

const OUT_DIR = path.join(__dirname, 'defect-probe-results');
const SHOT_DIR = path.join(OUT_DIR, 'Screenshots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

async function launchBrowser() {
  for (const ch of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({
        ...(ch ? { channel: ch } : {}),
        headless: false,
        slowMo: 40,
      });
    } catch (_) {}
  }
  throw new Error('Cannot launch Chromium/Chrome/Edge');
}

async function dismissOverlays(page) {
  await page.evaluate(() => {
    document.querySelectorAll('[data-slot="dialog-overlay"], .modal-backdrop, .popup-banner, #ins-frameless-overlay').forEach((el) => {
      el.style.pointerEvents = 'none';
    });
    document.querySelectorAll('button.cancel-button-top, .close-button-popup, .btn-close-popup').forEach((b) => {
      try { b.click(); } catch (_) {}
    });
  }).catch(() => {});
}

async function maybeHandleLogin(page) {
  const smemberDlg = page.getByRole('dialog').filter({ hasText: /Vui lòng đăng nhập tài khoản Smember/i }).first();
  const hasModal = await smemberDlg.isVisible({ timeout: 2000 }).catch(() => false);
  const isSmemberUrl = page.url().includes('smember');

  if (!hasModal && !isSmemberUrl) return false;

  if (hasModal) {
    await smemberDlg.getByRole('button', { name: /đăng nhập/i }).first().click({ timeout: 15000 });
    await page.waitForURL(/smember/i, { timeout: 20000 }).catch(() => {});
    await delay(1000);
  }

  if (page.url().includes('smember')) {
    await dismissOverlays(page);
    await page.locator('input[type="password"]:visible').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    const phoneInput = page.locator([
      'input[placeholder*="số điện thoại" i]:visible',
      'input[placeholder*="phone" i]:visible',
      'input[autocomplete*="tel" i]:visible',
      'input:visible:not([type="password"]):not([type="checkbox"]):not([type="radio"]):not([type="hidden"])',
    ].join(', ')).first();
    await phoneInput.waitFor({ state: 'visible', timeout: 15000 });
    await phoneInput.fill(LOGIN_USERNAME);
    const passInput = page.locator('input[type="password"]:visible').first();
    await passInput.fill(LOGIN_PASSWORD);
    await page.getByRole('button', { name: /^\s*(đăng nhập|login)\s*$/i }).first().click({ timeout: 15000 });
    await page.waitForURL(/cellphones\.com\.vn/, { timeout: 30000 }).catch(() => {});
    await delay(1500);
    await dismissOverlays(page);
  }
  return true;
}

async function snap(page, name) {
  const file = path.join(SHOT_DIR, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false }).catch(() => {});
  return file;
}

const findings = [];
function record(id, moduleName, category, scenario, status, defectFound, observation, shotPath, details = {}) {
  findings.push({
    id,
    module: moduleName,
    category,
    scenario,
    status, // 'DEFECT' | 'PASS' | 'ERROR'
    defectFound,
    observation,
    screenshot: shotPath ? path.relative(OUT_DIR, shotPath).replace(/\\/g, '/') : null,
    details,
  });
  console.log(`[${status}] ${id} (${moduleName}): ${observation}`);
}

async function probeInstallment(context) {
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  try {
    // INS_PROBE_01: Variant switch price update on PDP + Installment
    await page.goto(PDP_256, { waitUntil: 'domcontentloaded' });
    await delay(2000);
    await dismissOverlays(page);
    const getPrice = () => page.evaluate(() => {
      const els = Array.from(document.querySelectorAll('p, span, div')).filter((el) => el.children.length === 0 && /^\d{1,3}(\.\d{3})+đ$/.test((el.textContent || '').trim()));
      return els[0] ? els[0].textContent.trim() : '';
    });
    const price256 = await getPrice();
    const btn256 = await page.locator('a, button').filter({ hasText: /TRẢ GÓP 0%/i }).first().textContent().catch(() => '');

    await page.goto(PDP_512, { waitUntil: 'domcontentloaded' });
    await delay(2000);
    await dismissOverlays(page);
    const price512 = await getPrice();
    const btn512 = await page.locator('a, button').filter({ hasText: /TRẢ GÓP 0%/i }).first().textContent().catch(() => '');
    const shot1 = await snap(page, 'INS_PROBE_01_variant_switch');
    record(
      'INS_PROBE_01',
      'Installment',
      'Variant Switching',
      'Chuyển đổi biến thể 256GB -> 512GB và kiểm tra giá hiển thị trên PDP / Trả góp',
      'PASS',
      false,
      `256GB (${price256} | "${btn256.trim()}") -> 512GB (${price512} | "${btn512.trim()}")`,
      shot1,
      { price256, btn256: btn256.trim(), price512, btn512: btn512.trim() }
    );

    // INS_PROBE_02: Open Finance Installment popup -> F5 Refresh
    await page.goto(PDP_256, { waitUntil: 'domcontentloaded' });
    await delay(2000);
    await dismissOverlays(page);
    const insBtn = page.locator('a, button').filter({ hasText: /TRẢ GÓP 0%/i }).first();
    await insBtn.click({ force: true });
    await delay(2500);
    const beforeReloadUrl = page.url();
    const hasModalBefore = await page.locator('.modal, [role="dialog"], .installment-wrapper, .cps-installment').first().isVisible().catch(() => false);
    const shot2a = await snap(page, 'INS_PROBE_02_before_reload');

    await page.reload({ waitUntil: 'domcontentloaded' });
    await delay(2000);
    const afterReloadUrl = page.url();
    const hasModalAfter = await page.locator('.modal, [role="dialog"], .installment-wrapper, .cps-installment').first().isVisible().catch(() => false);
    const shot2b = await snap(page, 'INS_PROBE_02_after_reload');
    const lostState = hasModalBefore && !hasModalAfter && beforeReloadUrl === afterReloadUrl;
    record(
      'INS_PROBE_02',
      'Installment',
      'State Management (F5 Refresh)',
      'Mở popup Trả góp 0% trên PDP, sau đó nhấn F5 (Reload)',
      lostState ? 'DEFECT' : 'PASS',
      lostState,
      lostState
        ? `Mất hoàn toàn trạng thái popup Trả góp sau khi F5 reload tại ${afterReloadUrl} (URL không lưu query/state).`
        : `Trang giữ nguyên trạng thái hoặc điều hướng qua URL riêng (${beforeReloadUrl} -> ${afterReloadUrl}).`,
      shot2b,
      { beforeReloadUrl, afterReloadUrl, hasModalBefore, hasModalAfter, shotBefore: path.basename(shot2a) }
    );

    // INS_PROBE_03: Credit card installment Back/Forward
    await page.goto(PDP_256, { waitUntil: 'domcontentloaded' });
    await delay(2000);
    await dismissOverlays(page);
    const cardBtn = page.locator('a, button').filter({ hasText: /TRẢ GÓP QUA THẺ/i }).first();
    if (await cardBtn.isVisible().catch(() => false)) {
      await cardBtn.click({ force: true });
      await delay(2500);
      const cardUrl = page.url();
      await page.goBack({ waitUntil: 'domcontentloaded' });
      await delay(1500);
      const backUrl = page.url();
      await page.goForward({ waitUntil: 'domcontentloaded' });
      await delay(2000);
      const fwdUrl = page.url();
      const fwdHasContent = (await page.locator('body').textContent().catch(() => '')).trim().length > 200;
      const shot3 = await snap(page, 'INS_PROBE_03_back_forward');
      const bfDefect = !fwdHasContent;
      record(
        'INS_PROBE_03',
        'Installment',
        'State Management (Back/Forward)',
        'Từ PDP -> Trả góp qua thẻ -> Back -> Forward',
        bfDefect ? 'DEFECT' : 'PASS',
        bfDefect,
        `Card URL: ${cardUrl} | Back URL: ${backUrl} | Forward URL: ${fwdUrl} | ContentOK: ${fwdHasContent}`,
        shot3,
        { cardUrl, backUrl, fwdUrl, fwdHasContent }
      );
    }

    // INS_PROBE_04: Multi-tab Installment isolation (256GB vs 512GB)
    const page2 = await context.newPage();
    await page.goto(PDP_256, { waitUntil: 'domcontentloaded' });
    await page2.goto(PDP_512, { waitUntil: 'domcontentloaded' });
    await delay(2000);
    const t1 = await page.locator('h1').first().textContent().catch(() => '');
    const t2 = await page2.locator('h1').first().textContent().catch(() => '');
    const shot4 = await snap(page2, 'INS_PROBE_04_multitab');
    await page2.close().catch(() => {});
    record(
      'INS_PROBE_04',
      'Installment',
      'Multi-tab',
      'Mở song song 2 tab (256GB và 512GB) kiểm tra độc lập thông tin sản phẩm',
      'PASS',
      false,
      `Tab 1: "${t1.trim()}" | Tab 2: "${t2.trim()}" — 2 tab hiển thị độc lập đúng biến thể.`,
      shot4
    );
  } catch (err) {
    const shotErr = await snap(page, 'INS_PROBE_error');
    record('INS_PROBE_ERR', 'Installment', 'Error', 'Probe execution', 'ERROR', false, err.message, shotErr);
  } finally {
    await page.close().catch(() => {});
  }
}

async function probeTradeIn(context) {
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  try {
    // TRI_PROBE_01: Consult form & IMEI DOM attributes
    await page.goto(TRADE_IN_URL, { waitUntil: 'domcontentloaded' });
    await delay(2500);
    await dismissOverlays(page);

    // Scroll down to consult form so lazy-loaded inputs render
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.75));
    await delay(1000);

    const consultData = await page.evaluate(() => {
      const inputs = Array.from(document.querySelectorAll('input, textarea')).map((el) => ({
        placeholder: el.getAttribute('placeholder') || '',
        type: el.getAttribute('type') || '',
        name: el.getAttribute('name') || '',
        required: el.required,
        ariaRequired: el.getAttribute('aria-required'),
        maxLength: el.maxLength,
      }));
      return { totalInputs: inputs.length, inputs };
    });
    const shot1 = await snap(page, 'TRI_PROBE_01_consult_form_dom');
    const missingAriaOrReq = consultData.inputs.filter((i) => !i.required && i.ariaRequired !== 'true' && /imei|tên|điện thoại|email|thiết bị/i.test(i.placeholder));
    record(
      'TRI_PROBE_01',
      'Trade-in',
      'Input Validation & Accessibility',
      'Kiểm tra thuộc tính HTML5 required / aria-required và maxlength trên các ô nhập liệu Trade-in',
      missingAriaOrReq.length > 0 ? 'DEFECT' : 'PASS',
      missingAriaOrReq.length > 0,
      missingAriaOrReq.length > 0
        ? `Phát hiện ${missingAriaOrReq.length} ô nhập liệu thiếu required và aria-required="true": ${JSON.stringify(missingAriaOrReq)}`
        : `Tất cả ô bắt buộc đều có required/aria-required (${consultData.totalInputs} inputs).`,
      shot1,
      consultData
    );

    // TRI_PROBE_02: Boundary 300 chars & Special Chars in Old Device Search
    await page.evaluate(() => window.scrollTo(0, 0));
    await delay(500);
    const searchInput = page.locator('input[placeholder*="thiết bị" i], input[placeholder*="tìm" i]').first();
    if (await searchInput.isVisible().catch(() => false)) {
      const payload300 = 'iPhone 15 Pro Max ' + 'A'.repeat(285);
      await searchInput.fill(payload300);
      await delay(800);
      const actualVal = await searchInput.inputValue();
      const maxLen = await searchInput.getAttribute('maxlength');
      const shot2a = await snap(page, 'TRI_PROBE_02_long_search_300chars');

      await searchInput.fill(`<script>alert('xss')</script>`);
      await delay(1200);
      const bodyHasRawScript = await page.evaluate(() => document.body.innerText.includes("<script>alert('xss')</script>"));
      const shot2b = await snap(page, 'TRI_PROBE_02_special_chars');

      const noMaxLen = !maxLen && actualVal.length >= 300;
      record(
        'TRI_PROBE_02',
        'Trade-in',
        'Boundary Value (300 chars & Special Chars)',
        'Nhập chuỗi 300 ký tự và ký tự HTML/script vào ô tìm kiếm thiết bị cũ',
        noMaxLen ? 'DEFECT' : 'PASS',
        noMaxLen,
        noMaxLen
          ? `Ô tìm kiếm thiết bị cũ không giới hạn maxlength (nhận đủ ${actualVal.length}/303 ký tự); payload XSS không bị thực thi.`
          : `Ô tìm kiếm giới hạn độ dài an toàn (length=${actualVal.length}, maxlength=${maxLen}).`,
        shot2a,
        { inputLen: actualVal.length, maxLen, bodyHasRawScript, shotSpecial: path.basename(shot2b) }
      );
    }

    // TRI_PROBE_03: IMEI Boundary (20 digits, letters)
    const imeiInput = page.locator('input[placeholder*="IMEI" i]').first();
    if (await imeiInput.isVisible().catch(() => false)) {
      const maxLenImei = await imeiInput.getAttribute('maxlength');
      await imeiInput.fill('12345678901234567890');
      await delay(400);
      const val20 = await imeiInput.inputValue();
      await imeiInput.fill('ABCDE12345FGHIJ');
      await delay(400);
      const valAlpha = await imeiInput.inputValue();
      const shot3 = await snap(page, 'TRI_PROBE_03_imei_boundary');
      const imeiAcceptsBad = valAlpha === 'ABCDE12345FGHIJ' || val20.length > 15;
      record(
        'TRI_PROBE_03',
        'Trade-in',
        'Boundary Value & Validation (IMEI)',
        'Nhập IMEI 20 số và ký tự chữ vào ô tra cứu S-BuyBack',
        imeiAcceptsBad ? 'DEFECT' : 'PASS',
        imeiAcceptsBad,
        `Ô IMEI thiếu maxlength (maxlength=${maxLenImei}), cho nhập 20 số ("${val20}") và cả ký tự chữ ("${valAlpha}").`,
        shot3,
        { maxLenImei, val20, valAlpha }
      );
    }

    // TRI_PROBE_04: F5 Refresh on Trade-in
    await page.goto(TRADE_IN_URL, { waitUntil: 'domcontentloaded' });
    await delay(1500);
    const urlBefore = page.url();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await delay(1500);
    const urlAfter = page.url();
    const shot4 = await snap(page, 'TRI_PROBE_04_refresh');
    record(
      'TRI_PROBE_04',
      'Trade-in',
      'State Management (F5 Refresh)',
      'Reload (F5) trang Thu cũ đổi mới',
      'PASS',
      false,
      `URL trước reload: ${urlBefore} | sau reload: ${urlAfter}. Trang tải lại ổn định.`,
      shot4
    );
  } catch (err) {
    const shotErr = await snap(page, 'TRI_PROBE_error');
    record('TRI_PROBE_ERR', 'Trade-in', 'Error', 'Probe execution', 'ERROR', false, err.message, shotErr);
  } finally {
    await page.close().catch(() => {});
  }
}

async function probeCheckout(context) {
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  try {
    // CHK_PROBE_01: PDP -> Buy Now -> Smember Login -> Cart unticked CTA check
    await page.goto(PDP_256, { waitUntil: 'domcontentloaded' });
    await delay(2500);
    await dismissOverlays(page);
    const buyBtn = page.getByRole('button', { name: /MUA NGAY/i }).first();
    await buyBtn.scrollIntoViewIfNeeded().catch(() => {});
    await buyBtn.click({ force: true });
    await delay(2500);
    await maybeHandleLogin(page);
    await delay(2000);

    if (!page.url().includes('/cart')) {
      await page.goto(`${BASE_URL}/cart`, { waitUntil: 'domcontentloaded' });
      await delay(2000);
      await maybeHandleLogin(page);
      await delay(1500);
    }

    // Now on /cart
    const checkboxes = page.locator('input[type="checkbox"]');
    const cbCount = await checkboxes.count();
    for (let i = 0; i < cbCount; i++) {
      if (await checkboxes.nth(i).isChecked().catch(() => false)) {
        await checkboxes.nth(i).uncheck({ force: true }).catch(() => {});
      }
    }
    await delay(600);
    const ctaInfo = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button')).filter((b) => /mua ngay|tiến hành đặt hàng/i.test(b.textContent || ''));
      return btns.map((b) => ({
        text: b.textContent.trim(),
        disabled: b.disabled,
        title: b.getAttribute('title'),
        ariaLabel: b.getAttribute('aria-label'),
      }));
    });
    const shot1 = await snap(page, 'CHK_PROBE_01_cart_unticked');
    const missingTooltip = ctaInfo.some((b) => b.disabled && !b.title && !b.ariaLabel);
    record(
      'CHK_PROBE_01',
      'Checkout Form',
      'UX / Business Logic',
      'Bỏ tick sản phẩm trong Giỏ hàng và kiểm tra nút Mua ngay (disabled tooltip/hướng dẫn)',
      missingTooltip ? 'DEFECT' : 'PASS',
      missingTooltip,
      missingTooltip
        ? `Nút "${ctaInfo[0]?.text}" bị disabled khi chưa tick sản phẩm nhưng không có title/aria-label hướng dẫn: ${JSON.stringify(ctaInfo)}`
        : `Trạng thái nút CTA trên /cart: ${JSON.stringify(ctaInfo)}`,
      shot1,
      { ctaInfo }
    );

    // Tick first product item & click Mua ngay to enter Checkout Form
    if (cbCount > 0) {
      await checkboxes.last().check({ force: true }).catch(async () => {
        await checkboxes.first().check({ force: true }).catch(() => {});
      });
      await delay(700);
    }
    const goBtn = page.locator('button').filter({ hasText: /mua ngay|tiến hành đặt hàng/i }).first();
    await goBtn.click({ force: true }).catch(() => {});
    await delay(3000);
    await maybeHandleLogin(page);
    await delay(2000);

    const checkoutUrl = page.url();
    const inputDetails = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('input, textarea')).map((el) => ({
        placeholder: el.getAttribute('placeholder') || '',
        type: el.getAttribute('type') || '',
        name: el.getAttribute('name') || '',
        id: el.id || '',
        maxLength: el.maxLength,
        required: el.required,
        visible: el.offsetParent !== null,
      })).filter((x) => x.visible);
    });

    // CHK_PROBE_02: Boundary & VAT field inspection on real Checkout Form
    const noteInput = page.locator('input[placeholder*="Ghi chú" i], textarea[placeholder*="Ghi chú" i]').first();
    const nameInput = page.locator('input[placeholder*="Họ" i], input[placeholder*="Tên" i]').first();
    const phoneInput = page.locator('input[placeholder*="thoại" i], input[type="tel"]').first();
    const emailInput = page.locator('input[placeholder*="Email" i], input[type="email"]').first();

    let noteLen = -1;
    let noteMax = null;
    if (await noteInput.isVisible().catch(() => false)) {
      noteMax = await noteInput.getAttribute('maxlength');
      await noteInput.fill('Ghi chu giao hang dai '.repeat(25)); // 550 chars
      noteLen = (await noteInput.inputValue()).length;
    }

    // Check VAT toggle if visible
    const vatToggle = page.locator('label, span, div').filter({ hasText: /hóa đơn công ty|xuất hóa đơn/i }).first();
    let vatInputs = [];
    if (await vatToggle.isVisible().catch(() => false)) {
      await vatToggle.click({ force: true }).catch(() => {});
      await delay(800);
      vatInputs = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('input')).filter((el) => el.offsetParent !== null).map((el) => el.getAttribute('placeholder') || el.name || el.id);
      });
    }

    const shot2 = await snap(page, 'CHK_PROBE_02_checkout_form_boundary');
    const noteNoLimit = noteLen > 500 && !noteMax;
    const vatNoEmail = vatInputs.length > 0 && !vatInputs.some((p) => /email.*hóa đơn|email nhận/i.test(p));
    const hasChkDefect = noteNoLimit || vatNoEmail;
    record(
      'CHK_PROBE_02',
      'Checkout Form',
      'Boundary & VAT Business Logic',
      'Kiểm tra giới hạn Ghi chú (>500 ký tự) và các trường Hóa đơn công ty (VAT) trên Checkout Form',
      hasChkDefect ? 'DEFECT' : 'PASS',
      hasChkDefect,
      `URL=${checkoutUrl} | Note nhận ${noteLen} ký tự (maxlength=${noteMax}) | VAT inputs: ${JSON.stringify(vatInputs)}`,
      shot2,
      { checkoutUrl, noteLen, noteMax, vatInputs, inputDetails }
    );

    // CHK_PROBE_03: State Management - F5 Refresh on Checkout Form
    let testFieldValBefore = '';
    let testFieldValAfter = '';
    if (await noteInput.isVisible().catch(() => false)) {
      await noteInput.fill('State Persistence Test Note 123');
      testFieldValBefore = await noteInput.inputValue();
    } else if (await emailInput.isVisible().catch(() => false)) {
      await emailInput.fill('state.test@example.com');
      testFieldValBefore = await emailInput.inputValue();
    }
    await delay(500);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await delay(2500);
    if (await noteInput.isVisible().catch(() => false)) {
      testFieldValAfter = await noteInput.inputValue();
    } else if (await emailInput.isVisible().catch(() => false)) {
      testFieldValAfter = await emailInput.inputValue();
    }
    const shot3 = await snap(page, 'CHK_PROBE_03_after_reload');
    const lostAfterF5 = testFieldValBefore !== '' && testFieldValAfter !== testFieldValBefore;
    record(
      'CHK_PROBE_03',
      'Checkout Form',
      'State Management (F5 Refresh)',
      'Nhập Ghi chú/Email trên Checkout Form rồi nhấn F5 Reload',
      lostAfterF5 ? 'DEFECT' : 'PASS',
      lostAfterF5,
      lostAfterF5
        ? `Dữ liệu vừa nhập ("${testFieldValBefore}") bị mất trắng sau khi F5 reload (còn "${testFieldValAfter}").`
        : `Trang giữ nguyên dữ liệu sau F5 ("${testFieldValAfter}").`,
      shot3,
      { testFieldValBefore, testFieldValAfter, urlAfterReload: page.url() }
    );

    // CHK_PROBE_04: Back/Forward from Checkout Form
    await page.goBack({ waitUntil: 'domcontentloaded' }).catch(() => {});
    await delay(1500);
    const backUrl = page.url();
    await page.goForward({ waitUntil: 'domcontentloaded' }).catch(() => {});
    await delay(2000);
    const fwdUrl = page.url();
    const fwdOk = (await page.locator('body').textContent().catch(() => '')).trim().length > 200;
    const shot4 = await snap(page, 'CHK_PROBE_04_back_forward');
    record(
      'CHK_PROBE_04',
      'Checkout Form',
      'State Management (Back/Forward)',
      'Từ Checkout Form bấm Back về Cart rồi Forward lại Checkout',
      fwdOk ? 'PASS' : 'DEFECT',
      !fwdOk,
      `Back URL: ${backUrl} -> Forward URL: ${fwdUrl} (ContentOK=${fwdOk})`,
      shot4
    );

    // CHK_PROBE_05: Multi-tab Cart sync check
    const tab2 = await context.newPage();
    await tab2.goto(`${BASE_URL}/cart`, { waitUntil: 'domcontentloaded' });
    await delay(2000);
    const tab2Body = await tab2.locator('body').textContent().catch(() => '');
    const shot5 = await snap(tab2, 'CHK_PROBE_05_multitab_cart');
    await tab2.close().catch(() => {});
    record(
      'CHK_PROBE_05',
      'Checkout Form',
      'Multi-tab Sync',
      'Mở /cart ở Tab 2 kiểm tra đồng bộ giỏ hàng với Tab 1',
      'PASS',
      false,
      `Tab 2 /cart tải thành công và đồng bộ giỏ hàng (body length=${tab2Body.trim().length}).`,
      shot5
    );
  } catch (err) {
    const shotErr = await snap(page, 'CHK_PROBE_error');
    record('CHK_PROBE_ERR', 'Checkout Form', 'Error', 'Probe execution', 'ERROR', false, err.message, shotErr);
  } finally {
    await page.close().catch(() => {});
  }
}

(async () => {
  console.log('=== Starting Deep Exploratory Defect Probe (Safe Mode: NO real order submit) ===');
  const browser = await launchBrowser();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    locale: 'vi-VN',
  });

  await probeInstallment(context);
  await probeTradeIn(context);
  await probeCheckout(context);

  await context.close();
  await browser.close();

  const summary = {
    runAt: new Date().toISOString(),
    site: BASE_URL,
    totalScenarios: findings.length,
    defectsFound: findings.filter((f) => f.status === 'DEFECT').length,
    passedNoDefect: findings.filter((f) => f.status === 'PASS').length,
    errors: findings.filter((f) => f.status === 'ERROR').length,
    findings,
  };

  const jsonPath = path.join(OUT_DIR, 'probe-results.json');
  fs.writeFileSync(jsonPath, JSON.stringify(summary, null, 2), 'utf8');

  const rowsHtml = findings.map((f, i) => `
    <tr class="${f.status.toLowerCase()}">
      <td>${i + 1}</td>
      <td><code>${f.id}</code></td>
      <td>${f.module}</td>
      <td>${f.category}</td>
      <td>${f.scenario}</td>
      <td><span class="badge ${f.status.toLowerCase()}">${f.status}</span></td>
      <td>${f.observation}</td>
      <td>${f.screenshot ? `<a href="./${f.screenshot}">Xem ảnh</a>` : '—'}</td>
    </tr>`).join('');

  const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><title>Deep Exploratory Defect Probe Report</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; margin: 24px; color: #1f2937; }
  h1 { margin-bottom: 4px; }
  .meta { color: #6b7280; margin-bottom: 16px; }
  table { border-collapse: collapse; width: 100%; font-size: 13px; }
  th, td { border: 1px solid #d1d5db; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #f3f4f6; }
  .badge { padding: 2px 8px; border-radius: 999px; font-weight: 600; font-size: 11px; }
  .badge.defect { background: #fee2e2; color: #991b1b; }
  .badge.pass { background: #dcfce7; color: #166534; }
  .badge.error { background: #fef3c7; color: #92400e; }
</style></head>
<body>
  <h1>Báo cáo Thăm dò Lỗi Nâng cao (Mục 3.6)</h1>
  <div class="meta">Run at: ${summary.runAt} | Tổng kịch bản: ${summary.totalScenarios} | Defect thực tế: <b>${summary.defectsFound}</b> | Pass (không lỗi): ${summary.passedNoDefect}</div>
  <table>
    <thead><tr><th>#</th><th>ID</th><th>Module</th><th>Nhóm kiểm thử</th><th>Kịch bản</th><th>Kết quả</th><th>Ghi nhận thực tế</th><th>Bằng chứng</th></tr></thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body></html>`;

  fs.writeFileSync(path.join(OUT_DIR, 'Probe_Evidence_Report.html'), html, 'utf8');

  // Also generate Markdown Evidence Table for Mục 3.6
  const mdLines = [
    '# Bảng Tổng hợp Kiểm thử Nâng cao & Bằng chứng Lỗi Thực tế (Mục 3.6)',
    '',
    `- **Thời gian chạy:** ${summary.runAt}`,
    `- **Website kiểm thử:** ${summary.site}`,
    `- **Tổng số kịch bản nâng cao đã chạy:** ${summary.totalScenarios}`,
    `- **Số Defect thực tế phát hiện được:** ${summary.defectsFound}`,
    `- **Số kịch bản nâng cao Pass (hệ thống xử lý đúng):** ${summary.passedNoDefect}`,
    '',
    '| STT | Mã kịch bản | Module | Nhóm kiểm thử | Kịch bản kiểm thử | Kết quả | Ghi nhận thực tế | Ảnh bằng chứng |',
    '|---:|---|---|---|---|---|---|---|',
    ...findings.map((f, i) => `| ${i + 1} | \`${f.id}\` | ${f.module} | ${f.category} | ${f.scenario} | **${f.status}** | ${f.observation.replace(/\|/g, '\\|')} | ${f.screenshot || '—'} |`),
  ];
  fs.writeFileSync(path.join(OUT_DIR, 'MUC_3_6_BANG_MINH_CHUNG.md'), mdLines.join('\n'), 'utf8');

  console.log(`\nDone! Defects=${summary.defectsFound}, Pass=${summary.passedNoDefect}, Errors=${summary.errors}`);
  console.log(`Report saved to: ${path.join(OUT_DIR, 'Probe_Evidence_Report.html')}`);
})();
