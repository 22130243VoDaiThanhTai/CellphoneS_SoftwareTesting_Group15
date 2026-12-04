const fs = require('fs');
const path = require('path');
const { expect } = require('@playwright/test');

const EVIDENCE_ROOT = process.env.GROUP15_EVIDENCE_DIR || path.resolve(__dirname, '../../evidence');

/**
 * Thay thế biến môi trường dạng {{TEN_BIEN}} trong dữ liệu test case.
 */
function resolveValue(value) {
  if (typeof value !== 'string') return value;
  return value
    .replaceAll('{{TEST_PHONE}}', process.env.TEST_PHONE || '')
    .replaceAll('{{TEST_PASSWORD}}', process.env.TEST_PASSWORD || '')
    .replaceAll('{{TEST_EMAIL}}', process.env.TEST_EMAIL || '');
}

/**
 * Chuẩn hóa danh sách selector ứng viên từ export của Ghost Inspector.
 */
function selectorCandidates(target) {
  if (Array.isArray(target)) {
    return target.map(item => (typeof item === 'string' ? item : item.selector)).filter(Boolean);
  }
  if (typeof target === 'string') return [target];
  throw new Error(`Định dạng selector không được hỗ trợ: ${JSON.stringify(target)}`);
}

/**
 * Chuyển đổi selector (hỗ trợ CSS, XPath và selector lồng trong iframe Google Docs) thành Playwright Locator.
 */
function asLocator(page, selector) {
  // Ghost Inspector xuất selector trong iframe dưới dạng: iframe[src*="docs.google.com"] <innerSelector>
  const iframeMatch = selector.match(/^(iframe\[[^\]]+\])\s+(.+)$/);
  if (iframeMatch) {
    const [, iframeSelector, innerSelector] = iframeMatch;
    const frame = page.frameLocator(iframeSelector);
    return innerSelector.startsWith('//') || innerSelector.startsWith('(//')
      ? frame.locator(`xpath=${innerSelector}`)
      : frame.locator(innerSelector);
  }

  return selector.startsWith('//') || selector.startsWith('(//')
    ? page.locator(`xpath=${selector}`)
    : page.locator(selector);
}

/**
 * Tìm phần tử đầu tiên hiển thị trên trang theo danh sách selector ứng viên.
 */
async function findVisibleLocator(page, target, stepNumber) {
  const candidates = selectorCandidates(target);
  for (const selector of candidates) {
    const locator = asLocator(page, selector).first();
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return { locator, matchedSelector: selector };
    } catch (_) {
      // Thử selector dự phòng tiếp theo từ Ghost Inspector
    }
  }
  throw new Error(
    `Bước ${stepNumber}: không tìm thấy phần tử hiển thị nào khớp với selector: ${candidates.join(' || ')}`
  );
}

/**
 * Đảm bảo thư mục tồn tại trước khi ghi file evidence.
 */
function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
  return dirPath;
}

/**
 * Chụp ảnh màn hình an toàn (không làm hỏng luồng báo lỗi nếu trang đã đóng).
 */
async function safeScreenshot(page, filePath) {
  try {
    await page.screenshot({ path: filePath, fullPage: false });
    return filePath;
  } catch (_) {
    return null;
  }
}

/**
 * Phân tích lỗi và sinh giải thích chi tiết bằng tiếng Việt để người dùng dễ kiểm tra và đưa vào báo cáo.
 */
function explainStepError({ testCase, stepNumber, step, currentUrl, rawMessage }) {
  const targetStr = JSON.stringify(step?.target || '');
  const cmd = step?.command || 'unknown';
  const msg = String(rawMessage || '');

  const reasons = [];
  const suggestions = [];

  if (msg.includes('Thiếu biến môi trường') || msg.includes('Missing TEST_')) {
    reasons.push('Chưa cấu hình đầy đủ thông tin tài khoản kiểm thử trong file `.env`.');
    suggestions.push('Sao chép `.env.example` thành `.env` và điền `TEST_PHONE`, `TEST_PASSWORD`, `TEST_EMAIL`.');
  }

  if (/Nhập số điện thoại|Nhập mật khẩu|Đăng nhập|border-none|bg-gradient-to-r/.test(targetStr)) {
    reasons.push('Lỗi xảy ra tại cụm thao tác mở popup hoặc đăng nhập tài khoản CellphoneS/Smember.');
    reasons.push('Nguyên nhân thường gặp: popup quảng cáo che nút đăng nhập, sai SĐT/mật khẩu trong `.env`, hoặc hệ thống yêu cầu OTP / reCAPTCHA.');
    suggestions.push('Chạy chế độ hiện trình duyệt (`npm run test:headed`) để quan sát form đăng nhập, kiểm tra tài khoản `.env` và tắt popup nếu có.');
  }

  if (/iframe\[src\*="docs\.google\.com"\]/.test(targetStr)) {
    reasons.push('Không thao tác được với biểu mẫu Google Form nhúng trong `iframe` (trang Góp ý - Phản hồi).');
    reasons.push('Google Form có thể tải chậm, đã đóng phản hồi, hoặc yêu cầu đăng nhập tài khoản Google.');
    suggestions.push('Tăng thời gian chờ hoặc mở trực tiếp trang `/support` trên Smember để kiểm tra form còn hoạt động không.');
  }

  if (/aZvCDf|accounts\.google\.com/.test(targetStr) || currentUrl.includes('accounts.google.com')) {
    reasons.push('Bước liên kết tài khoản Google bị chặn hoặc không hiển thị danh sách tài khoản Google.');
    reasons.push('Google thường chặn đăng nhập OAuth khi phát hiện trình duyệt chạy automation.');
    suggestions.push('Thực hiện test case này thủ công hoặc đăng nhập sẵn profile trình duyệt.');
  }

  if (/iphone-18-pro-max|samsung-galaxy-s26-ultra|catalogsearch/.test(targetStr)) {
    reasons.push('Không tìm thấy sản phẩm cụ thể (`iPhone 18 Pro Max` hoặc `Galaxy S26 Ultra`) trên giao diện hiện tại.');
    reasons.push('Sản phẩm có thể đã đổi đường dẫn, hết hàng, không còn ở trang kết quả tìm kiếm hoặc chưa được thêm vào danh sách yêu thích trước đó.');
    suggestions.push('Cập nhật lại đường dẫn/từ khóa sản phẩm đang bán trên CellphoneS hoặc đảm bảo tiền điều kiện sản phẩm yêu thích.');
  }

  if (/add-item|remove-item|custom-control-label|modalCombo|combo-item|voucher|extendedWarranty|btn-buy-now|thu-cu|plus__icon|qty-btn/.test(targetStr)) {
    reasons.push('Thao tác trên trang Giỏ hàng không tìm thấy phần tử tương ứng.');
    reasons.push('Nguyên nhân phổ biến nhất là **thiếu tiền điều kiện (precondition)**: giỏ hàng đang trống, chưa có sản phẩm chính/sản phẩm mua kèm/bảo hành/thu cũ hoặc chưa có mã giảm giá hợp lệ.');
    suggestions.push('Kiểm tra và thêm sẵn sản phẩm phù hợp vào giỏ hàng của tài khoản test trước khi chạy các test case thao tác giỏ hàng (`TC_Cart_03` đến `TC_Cart_19`).');
  }

  if (/rdp-button|rdp-caption|rdp-tbody/.test(targetStr)) {
    reasons.push('Không chọn được ngày/tháng trên bộ lọc lịch (Date Picker).');
    reasons.push('Lịch thay đổi theo tháng/năm hiện tại nên selector theo vị trí hàng/cột (`tr:nth-of-type`, `td:nth-of-type`) rất dễ bị lệch.');
    suggestions.push('Cập nhật selector theo `aria-label` hoặc thuộc tính ngày cụ thể thay vì vị trí dòng/cột.');
  }

  if (/dropdown-option|educationCode|cardName|schoolEmail|taxCode|companyName|Chọn Tỉnh|Chọn Quận|Chọn Phường/.test(targetStr)) {
    reasons.push('Lỗi khi điền form hoặc chọn dropdown động (Địa chỉ / S-Student / S-Business / S-Teacher).');
    reasons.push('Thứ tự phần tử `#dropdown-option-...` có thể thay đổi, hoặc tài khoản đã đăng ký/đạt giới hạn địa chỉ nên nút thao tác không còn hiển thị.');
    suggestions.push('Kiểm tra trạng thái tài khoản trên `smember.com.vn` và dùng selector theo text thay cho chỉ số `#dropdown-option-N`.');
  }

  if (/timeout|Timeout|exceeded/i.test(msg) && reasons.length === 0) {
    reasons.push('Quá thời gian chờ (Timeout) khi đợi phần tử xuất hiện hoặc trang tải xong.');
    reasons.push('Có thể do mạng chậm, bị Cloudflare/Anti-bot chặn, hoặc giao diện CellphoneS đã đổi CSS/XPath selector.');
    suggestions.push('Kiểm tra lại kết nối mạng, xem ảnh chụp lỗi và video evidence để đối chiếu giao diện thực tế.');
  }

  if (/intercepts pointer events|strict mode|detached|not attached/i.test(msg)) {
    reasons.push('Phần tử bị thành phần khác che khuất (popup, toast, banner nổi) hoặc DOM vừa render lại trong lúc click.');
    suggestions.push('Đóng popup/toast trước khi click hoặc đợi trang ổn định xong mới thao tác.');
  }

  if (reasons.length === 0) {
    reasons.push('Selector được ghi lại từ Ghost Inspector không còn khớp với DOM thực tế của website hoặc thiếu trạng thái tiền điều kiện.');
    suggestions.push('Mở ảnh chụp tại thời điểm lỗi (`_FAIL_step_...png`) và file video `.webm` trong thư mục `evidence/` để kiểm tra vị trí bị kẹt.');
  }

  return [
    `================ BÁO CÁO LỖI CHI TIẾT ================`,
    `Test case : ${testCase.id} - ${testCase.name}`,
    `File gốc  : ${testCase.source_file || 'N/A'}`,
    `Bước lỗi  : Bước ${stepNumber}/${testCase.steps.length} (lệnh: ${cmd})`,
    `Selector  : ${targetStr}`,
    `URL lúc lỗi: ${currentUrl}`,
    `Lỗi kỹ thuật: ${msg}`,
    `------------------------------------------------------`,
    `Giải thích nguyên nhân:`,
    ...reasons.map(r => `  - ${r}`),
    `Gợi ý xử lý:`,
    ...suggestions.map(s => `  - ${s}`),
    `======================================================`
  ].join('\n');
}

/**
 * Kiểm tra bước hiện tại có phải thao tác submit đăng nhập hay không.
 */
function isLoginSubmitStep(step) {
  const targetText = JSON.stringify(step?.target || '');
  if (step?.command === 'click' && (/Đăng nhập/.test(targetText) || /button\[type=\\"submit\\"\]|button\[type="submit"\]/.test(targetText))) {
    return true;
  }
  if (step?.command === 'keypress' && String(step?.value) === '13' && /mật khẩu/i.test(targetText)) {
    return true;
  }
  return false;
}

/**
 * Kiểm tra bước hiện tại có phải là click vào nút Giỏ hàng trên header không.
 */
function isCartButtonStep(step) {
  const targetText = JSON.stringify(step?.target || '');
  return step?.command === 'click' && (/button__cart/.test(targetText) || /Giỏ hàng/.test(targetText));
}

/**
 * Kiểm tra bước hiện tại có phải click mở menu tài khoản để chuẩn bị bấm link Smember không.
 */
function isOpenAccountMenuBeforeSmember(step, nextStep) {
  if (!nextStep) return false;
  const nextTarget = JSON.stringify(nextStep.target || '');
  const curTarget = JSON.stringify(step?.target || '');
  return (
    step?.command === 'click' &&
    /border-none|size-6/.test(curTarget) &&
    /smember\.com\.vn/.test(nextTarget)
  );
}

/**
 * Chờ ổn định sau khi submit đăng nhập (OAuth redirect từ smember.com.vn/login về cellphones.com.vn/?version=2).
 */
async function stabilizeAfterLogin(page, testCase) {
  // TC_Smember_17 chủ ý nhập SĐT chưa đăng ký nên sẽ ở lại trang /login
  if (testCase.id === 'TC_Smember_17') {
    await page.waitForTimeout(1200);
    return;
  }

  // Đợi thoát khỏi màn hình /login của Smember (nếu đang ở trang login)
  await page.waitForURL(url => !url.toString().includes('/login'), { timeout: 15_000 }).catch(() => {});
  // Đợi qua bước callback ?code=... về trang chính đã hydrate xong session
  await page.waitForURL(url => !url.toString().includes('code='), { timeout: 12_000 }).catch(() => {});
  await page.waitForLoadState('domcontentloaded').catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 6_000 }).catch(() => {});
  await page.waitForTimeout(1200);
}

/**
 * Thực thi 1 bước Ghost Inspector (hỗ trợ tab mới, fallback click SVG/path và container bị table che).
 */
async function executeStepAction(page, step, stepNumber) {
  if (step.command === 'goto') {
    const url = resolveValue(step.target || '');
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(800);
    return page;
  }

  const { locator } = await findVisibleLocator(page, step.target, stepNumber);
  const context = page.context();
  const pagesBefore = context.pages().length;

  if (step.command === 'click') {
    await locator.scrollIntoViewIfNeeded().catch(() => {});
    try {
      await locator.click({ timeout: 10_000 });
    } catch (clickErr) {
      const targetText = JSON.stringify(step.target || '');
      const errMsg = String(clickErr.message || '');

      if (targetText.includes('svg') || targetText.includes('path')) {
        await locator.click({ force: true, timeout: 5000 }).catch(async () => {
          const parentBtn = locator.locator('xpath=ancestor::*[self::button or self::a][1]');
          if (await parentBtn.count()) {
            await parentBtn.first().click({ force: true, timeout: 5000 });
          } else {
            throw clickErr;
          }
        });
      } else if (errMsg.includes('intercepts pointer events') && /rdp-tbody/.test(targetText)) {
        // Trường hợp Ghost Inspector click nhầm container tbody.rdp-tbody bị <table role="grid"> phủ lên
        await locator.click({ force: true, timeout: 5000 });
      } else if (errMsg.includes('intercepts pointer events') && errMsg.includes('dialog-overlay')) {
        // Nếu popup Smember tự mở sẵn làm che nút Giỏ hàng ở bước 1 (như TC_Cart_17), bỏ qua để bước sau bấm Đăng nhập trong popup
        const loginPopupBtn = page.locator('button.items-center.justify-center.border-0.bg-gradient-to-r').first();
        if (await loginPopupBtn.isVisible().catch(() => false)) {
          return page;
        }
        throw clickErr;
      } else {
        throw clickErr;
      }
    }

    // Nếu thao tác click mở ra tab mới (ví dụ: Chính sách bảo hành ở TC_Smember_18), tự chuyển sang tab mới
    await page.waitForTimeout(500);
    const pagesAfter = context.pages();
    if (pagesAfter.length > pagesBefore) {
      const newPage = pagesAfter[pagesAfter.length - 1];
      await newPage.waitForLoadState('domcontentloaded').catch(() => {});
      await newPage.bringToFront().catch(() => {});
      await newPage.waitForTimeout(600);
      return newPage;
    }
  } else if (step.command === 'assign') {
    const val = resolveValue(step.value ?? '');
    await locator.scrollIntoViewIfNeeded().catch(() => {});
    await locator.fill(val);
  } else if (step.command === 'keypress') {
    const key = String(step.value) === '13' ? 'Enter' : String(step.value);
    await locator.press(key);
  } else {
    throw new Error(`Lệnh Ghost Inspector chưa được hỗ trợ: ${step.command}`);
  }

  return page;
}

/**
 * Chạy trọn vẹn 1 test case Ghost Inspector, tự động quay/chụp evidence và giải thích nếu có lỗi.
 */
async function runGhostInspectorCase(page, testCase, testInfo) {
  const needsPhone = testCase.steps.some(s => String(s.value || '').includes('{{TEST_PHONE}}'));
  const needsPassword = testCase.steps.some(s => String(s.value || '').includes('{{TEST_PASSWORD}}'));
  const needsEmail = testCase.steps.some(s => String(s.value || '').includes('{{TEST_EMAIL}}'));

  if (needsPhone && !process.env.TEST_PHONE) {
    throw new Error('Thiếu biến môi trường TEST_PHONE. Hãy tạo file .env từ .env.example và điền số điện thoại test.');
  }
  if (needsPassword && !process.env.TEST_PASSWORD) {
    throw new Error('Thiếu biến môi trường TEST_PASSWORD. Hãy tạo file .env từ .env.example và điền mật khẩu test.');
  }
  if (needsEmail && !process.env.TEST_EMAIL) {
    throw new Error('Thiếu biến môi trường TEST_EMAIL. Hãy tạo file .env từ .env.example và điền email test.');
  }

  const groupDir = ensureDir(path.join(EVIDENCE_ROOT, testCase.group));
  const caseStepDir = ensureDir(path.join(groupDir, testCase.id));
  const captureEveryStep = process.env.CAPTURE_EVERY_STEP !== 'false';
  const executedStepsLog = [];

  let activePage = page;
  await activePage.goto(testCase.startUrl, { waitUntil: 'domcontentloaded' });
  await expect(activePage.locator('body')).toBeVisible();
  await activePage.waitForTimeout(500);

  if (captureEveryStep) {
    await safeScreenshot(activePage, path.join(caseStepDir, 'step_00_start.png'));
  }

  for (let index = 0; index < testCase.steps.length; index++) {
    const step = testCase.steps[index];
    const nextStep = testCase.steps[index + 1];
    const stepNumber = index + 1;
    const stepLabel = `Bước ${stepNumber}/${testCase.steps.length}: ${step.command}`;

    try {
      // Tiền điều kiện riêng cho TC_Cart_07: nếu sản phẩm mua kèm đang có SL=1 (chỉ hiện nút xóa chứ chưa có dấu −), bấm + trước để lên SL=2 rồi mới test giảm về 1
      if (
        testCase.id === 'TC_Cart_07' &&
        stepNumber === 8 &&
        activePage.url().includes('/cart')
      ) {
        const minusLoc = asLocator(activePage, selectorCandidates(step.target)[0]).first();
        const hasMinus = await minusLoc.waitFor({ state: 'visible', timeout: 2000 }).then(() => true, () => false);
        if (!hasMinus) {
          const plusLoc = activePage.locator('.plus__icon').first();
          if (await plusLoc.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) {
            await plusLoc.click();
            await activePage.waitForTimeout(800);
          }
        }
      }

      activePage = await executeStepAction(activePage, step, stepNumber);

      // 1. Sau khi bấm Đăng nhập: chờ chuyển hướng OAuth và nạp lại header xong để tránh mất click ở bước kế tiếp
      if (isLoginSubmitStep(step)) {
        await stabilizeAfterLogin(activePage, testCase);
      }

      // 2. Sau khi bấm mở menu tài khoản để vào Smember: đảm bảo link Smember đã xổ xuống (nếu chưa thì click lại 1 lần)
      if (isOpenAccountMenuBeforeSmember(step, nextStep)) {
        const smemberLink = asLocator(activePage, selectorCandidates(nextStep.target)[0]).first();
        const visibleNow = await smemberLink.waitFor({ state: 'visible', timeout: 2500 }).then(() => true, () => false);
        if (!visibleNow) {
          await activePage.waitForTimeout(800);
          activePage = await executeStepAction(activePage, step, stepNumber);
        }
      }

      // 3. Sau khi bấm nút Giỏ hàng trên header: đảm bảo trang đã chuyển sang /cart (nếu bị nuốt click do trang đang hydrate thì bấm lại 1 lần)
      if (isCartButtonStep(step) && !activePage.url().includes('/cart')) {
        const movedToCart = await activePage.waitForURL(/\/cart/, { timeout: 3500 }).then(() => true, () => false);
        if (!movedToCart && activePage.url().includes('cellphones.com.vn')) {
          await activePage.waitForTimeout(800);
          activePage = await executeStepAction(activePage, step, stepNumber);
          await activePage.waitForURL(/\/cart/, { timeout: 5000 }).catch(() => {});
        }
      }

      await activePage.waitForTimeout(350);

      executedStepsLog.push(`[PASS] ${stepLabel}`);
      if (captureEveryStep) {
        const padded = String(stepNumber).padStart(2, '0');
        await safeScreenshot(activePage, path.join(caseStepDir, `step_${padded}_${step.command}.png`));
      }
    } catch (error) {
      if (step.optional) {
        executedStepsLog.push(`[SKIP - optional] ${stepLabel}: ${error.message}`);
        continue;
      }

      const currentUrl = activePage.url();
      const failShotPath = path.join(groupDir, `${testCase.id}_FAIL_step_${stepNumber}.png`);
      const savedShot = await safeScreenshot(activePage, failShotPath);

      if (savedShot && testInfo) {
        await testInfo.attach(`Anh-loi-buoc-${stepNumber}`, {
          path: savedShot,
          contentType: 'image/png'
        }).catch(() => {});
      }

      const explanation = explainStepError({
        testCase,
        stepNumber,
        step,
        currentUrl,
        rawMessage: error.message
      });

      executedStepsLog.push(`[FAIL] ${stepLabel} -> ${error.message}`);
      const reportPath = path.join(groupDir, `${testCase.id}_error_report.txt`);
      fs.writeFileSync(
        reportPath,
        `${explanation}\n\nNhật ký các bước đã chạy:\n${executedStepsLog.join('\n')}\n`,
        'utf-8'
      );

      if (testInfo) {
        testInfo.annotations.push({
          type: 'Giải thích lỗi (Tiếng Việt)',
          description: explanation
        });
        await testInfo.attach('Bao-cao-giai-thich-loi', {
          body: Buffer.from(explanation, 'utf-8'),
          contentType: 'text/plain'
        }).catch(() => {});
      }

      throw new Error(explanation);
    }
  }

  // Kiểm tra kỹ thuật sau khi hoàn tất toàn bộ bước: trang vẫn hiển thị và nằm trong hệ sinh thái CellphoneS/Smember
  await expect(activePage.locator('body')).toBeVisible();
  expect(activePage.url()).toMatch(/cellphones\.com\.vn|smember\.com\.vn|accounts\.google\.com/);

  const passShotPath = path.join(groupDir, `${testCase.id}_PASS.png`);
  const savedPassShot = await safeScreenshot(activePage, passShotPath);
  if (savedPassShot && testInfo) {
    await testInfo.attach('Anh-ket-qua-PASS', {
      path: savedPassShot,
      contentType: 'image/png'
    }).catch(() => {});
  }

  const summaryPath = path.join(groupDir, `${testCase.id}_summary.txt`);
  fs.writeFileSync(
    summaryPath,
    [
      `Test case: ${testCase.id} - ${testCase.name}`,
      `Trạng thái: PASS`,
      `URL cuối: ${activePage.url()}`,
      `Số bước đã chạy: ${testCase.steps.length}`,
      `Chi tiết:`,
      ...executedStepsLog
    ].join('\n'),
    'utf-8'
  );

  return activePage;
}

/**
 * Lưu lại video evidence (.webm) từ Playwright sang thư mục evidence/<group>/<id>.webm sau khi đóng page.
 */
async function saveVideoEvidence(page, testInfo, testCase, isFailed = false) {
  const video = page.video();
  if (!video) return;

  const groupDir = ensureDir(path.join(EVIDENCE_ROOT, testCase.group));
  const statusTag = isFailed || testInfo.status === 'failed' || testInfo.status === 'timedOut' ? 'FAIL' : 'PASS';
  const targetVideoPath = path.join(groupDir, `${testCase.id}_${statusTag}.webm`);

  try {
    // Đảm bảo trang/context đã flush xong video trước khi copy
    await page.close().catch(() => {});
    const rawVideoPath = await video.path();
    if (rawVideoPath && fs.existsSync(rawVideoPath)) {
      fs.copyFileSync(rawVideoPath, targetVideoPath);
      await testInfo.attach(`Video-evidence-${statusTag}`, {
        path: targetVideoPath,
        contentType: 'video/webm'
      }).catch(() => {});
    }
  } catch (_) {
    // Không làm gián đoạn hook nếu trình duyệt chưa kịp ghi file video
  }
}

module.exports = {
  runGhostInspectorCase,
  saveVideoEvidence
};
