// Demo DEF-CP-001 qua UI: không đăng nhập, gửi form hoặc thao tác giỏ hàng.
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium, expect } = require('@playwright/test');
const { assertAvailable } = require('../support/site-guard.cjs');
const data = require('../test-data/products.json');

const tray = page => page.locator('[data-slot="popover-anchor"]')
  .filter({ hasText: /Đã chọn \d+ sản phẩm/ });
const columns = page => page.locator('.product-info--items > .product-info--item')
  .filter({ has: page.locator('.product-name') });

async function openProduct(page) {
  const response = await page.goto(new URL(data.product256, data.baseUrl).href, { waitUntil: 'load' });
  await assertAvailable(page, response);
  await expect(page.getByRole('heading', { name: data.productName, exact: true })).toBeVisible();
}

async function showTray(page) {
  await page.getByRole('button', { name: 'So sánh', exact: true }).click();
  await expect(tray(page)).toBeVisible();
}

async function main() {
  const runId = `demo-cp001-${Date.now()}`;
  const outputDir = path.resolve(__dirname,
    '../../../Envidence - Group15/22130275_TrinhQuangThong/Product Comparison/defect-demo', runId);
  await fs.mkdir(outputDir, { recursive: true });
  process.env.GROUP15_BLOCK_FILE = path.join(outputDir, 'website-blocked.json');
  const log = { defectId: 'DEF-CP-001', runId, startedAt: new Date().toISOString(),
    mode: 'Defect reproduction; not acceptance Passed' };
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome',
    headless: process.env.PW_HEADLESS === '1', slowMo: 400 });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'vi-VN' });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.setDefaultNavigationTimeout(30_000);
  const snapshot = async name => {
    await page.screenshot({ path: path.join(outputDir, name) });
  };

  try {
    await openProduct(page);
    const reject = page.getByRole('button', { name: 'Từ chối', exact: true });
    await reject.waitFor({ state: 'visible', timeout: 5_000 }).catch(error => {
      if (error.name !== 'TimeoutError') throw error;
    });
    if (await reject.isVisible()) {
      await reject.click();
      await expect(reject).toBeHidden();
    }
    await page.addLocatorHandler(reject, async () => { await reject.click(); });
    const ad = page.locator('#subscriberEmail button.cancel-button-top');
    await page.addLocatorHandler(ad, async () => { await ad.click(); });

    await showTray(page);
    await expect(tray(page)).toContainText(/Đã chọn 1 sản phẩm/);
    await tray(page).getByRole('button', { name: 'Chọn sản phẩm so sánh', exact: true }).first().click();
    const dialog = page.getByRole('dialog').filter({ has: page.getByPlaceholder('Tìm sản phẩm muốn so sánh') });
    await expect(dialog).toBeVisible();
    const result = dialog.getByText(data.compareProductName, { exact: true }).locator('xpath=../../..');
    await expect(result).toBeVisible();
    await result.getByText('Chọn', { exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(tray(page)).toContainText(/Đã chọn 2 sản phẩm/);
    log.before = await tray(page).innerText();
    await snapshot('01-hai-san-pham.png');
    console.log('Bước 1: Đã chọn 2 sản phẩm.');

    await tray(page).getByRole('link', { name: 'So sánh', exact: true }).click();
    await expect(page).toHaveURL(/\/so-sanh\//);
    await assertAvailable(page);
    await expect(columns(page)).toHaveCount(2);
    await columns(page).filter({ hasText: data.compareProductName }).locator('.box-remove-icon a').click();
    await expect(columns(page)).toHaveCount(1);
    log.afterRemove = { url: page.url(), count: await columns(page).count(),
      names: await columns(page).locator('.product-name').allTextContents() };
    await snapshot('02-da-xoa-pro.png');
    console.log('Bước 2: Đã xóa Pro; bảng còn 1 sản phẩm.');
    await page.waitForTimeout(2_000); // Nhịp trình bày, không thay cho điều kiện assertion.

    await openProduct(page);
    await showTray(page);
    log.returnTray = await tray(page).innerText();
    await snapshot('03-khay-sau-khi-quay-lai.png');
    console.log('Bước 3: Khay PDP:', log.returnTray);
    await page.waitForTimeout(2_000);
    await tray(page).getByRole('link', { name: 'So sánh', exact: true }).click();
    await expect(page).toHaveURL(/\/so-sanh\//);
    await assertAvailable(page);
    await expect(columns(page).first()).toBeVisible();
    await page.waitForLoadState('load');
    await page.waitForTimeout(1_500);
    log.reopened = { url: page.url(), names: await columns(page).locator('.product-name').allTextContents() };
    log.reproduced = log.returnTray.includes(data.compareProductName)
      && log.reopened.names.some(name => name.trim() === data.compareProductName);
    log.status = log.reproduced ? 'REPRODUCED' : 'NOT_REPRODUCED';
    await snapshot('04-bang-mo-lai.png');
    console.log('Kết quả demo:', log.status);
    console.log('Bằng chứng:', outputDir);
    await page.waitForTimeout(5_000);
  } catch (error) {
    log.status = 'ERROR';
    log.error = error.message;
    await snapshot('setup-error.png').catch(() => {});
    process.exitCode = 1;
    console.error(error.message);
  } finally {
    try {
      if (log.status !== 'ERROR') {
        await openProduct(page);
        await showTray(page);
        const remove = tray(page).getByRole('button', { name: /^Bỏ so sánh / });
        while (await remove.count()) await remove.first().click();
        await expect(page.getByRole('button', { name: /^Bỏ so sánh / })).toHaveCount(0);
        log.cleanup = 'Đã dọn danh sách so sánh bằng UI và đóng context khách riêng.';
      } else {
        log.cleanup = 'Đóng context khách riêng sau lỗi; không tuyên bố đã dọn bằng UI.';
      }
    } catch (error) {
      log.cleanup = `Chưa hoàn tất dọn qua UI: ${error.message}; đã đóng context khách riêng.`;
      process.exitCode = 1;
    }
    log.finishedAt = new Date().toISOString();
    await fs.writeFile(path.join(outputDir, 'observation.json'), JSON.stringify(log, null, 2));
    await context.close();
    await browser.close();
  }
}

if (require.main === module) main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
