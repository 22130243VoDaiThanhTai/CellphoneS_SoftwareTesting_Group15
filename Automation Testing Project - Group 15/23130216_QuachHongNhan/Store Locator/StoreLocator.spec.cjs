const { test, expect, assertAvailable } = require('../support/fixtures.cjs');

const STORE = '/dia-chi-cua-hang';
const cards = page => page.locator('.boxMap-store');
const provSelect = page => page.locator('select.button__search-province');
const distSelect = page => page.locator('select.button__search-district');
const searchInput = page => page.locator('.boxSearch-input input, input[placeholder*="vị trí"]').first();

async function open(page) {
  await assertAvailable(page, await page.goto(STORE, { waitUntil: 'domcontentloaded' }));
  await expect(provSelect(page).locator('option')).not.toHaveCount(1, { timeout: 25000 });
  await expect(cards(page).first()).toBeVisible({ timeout: 25000 });
}

async function selectProvince(page, label) {
  await provSelect(page).selectOption({ label });
  await expect(provSelect(page).locator('option:checked')).toHaveText(label);
}

test.describe('Store Locator — Hệ thống cửa hàng CellphoneS', () => {
  test.beforeEach(async ({ page }) => open(page));

  test('ST-001: mở trang và đối chiếu số cửa hàng hiển thị', async ({ page }) => {
    const n = await cards(page).count();
    expect(n).toBeGreaterThan(0);
    await expect(page.locator('.boxMap-store-count')).toContainText(new RegExp(`Có\\s+${n}\\s+cửa hàng`));
  });

  test('ST-002: lọc Hồ Chí Minh chỉ hiển thị địa chỉ cùng tỉnh', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    await expect(page.locator('.boxMap-store-count')).toContainText('Hồ Chí Minh');
    await expect
      .poll(async () => {
        const a = await cards(page).locator('.boxMap-store-address').allTextContents();
        const physical = a.filter(x => !/^CellphoneS\s+Kho\b/i.test(x.trim()));
        return physical.length > 0 && physical.every(x => /TP\.?\s*HCM|Hồ Chí Minh/i.test(x));
      })
      .toBe(true);
  });

  test('ST-003: lọc Hồ Chí Minh + Quận 1 và đối chiếu địa chỉ', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    await expect(distSelect(page).locator('option')).not.toHaveCount(1);
    await distSelect(page).selectOption({ label: 'Quận 1' });
    await expect(page.locator('.boxMap-store-count')).toContainText('Quận 1');
    await expect.poll(() => cards(page).count()).toBeGreaterThan(0);
    await expect
      .poll(async () => {
        const x = await cards(page).locator('.boxMap-store-address').allTextContents();
        const physical = x.filter(t => !/^CellphoneS\s+Kho\b/i.test(t.trim()));
        return physical.length > 0 && physical.every(t => /Q\.?\s*1(?:,|\s|$)|Quận 1(?:,|\s|$)/i.test(t));
      })
      .toBe(true);
  });

  test('ST-004: đổi tỉnh sang Hà Nội và reset quận về mặc định', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    await expect(distSelect(page).locator('option')).not.toHaveCount(1);
    await distSelect(page).selectOption({ label: 'Quận 1' });
    await selectProvince(page, 'Hà Nội');
    await expect(distSelect(page)).toHaveValue('0');
    await expect(page.locator('.boxMap-store-count')).toContainText('Hà Nội');
    await expect
      .poll(async () => {
        const a = await cards(page).locator('.boxMap-store-address').allTextContents();
        const physical = a.filter(x => !/^CellphoneS\s+Kho\b/i.test(x.trim()));
        return physical.length > 0 && physical.every(x => /Hà Nội/i.test(x));
      })
      .toBe(true);
  });

  test('ST-005: cửa hàng bán lẻ đầu tiên có địa chỉ, giờ mở cửa và số điện thoại tel: hợp lệ', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    const c = cards(page).first();
    await expect(c.locator('.boxMap-store-address')).toContainText('CellphoneS');
    await expect(c.locator('.boxMap-store-time')).toContainText(/\d{1,2}h\d{2}/);
    const phone = (await c.locator('.boxMap-store-phone').innerText()).replace(/\D/g, '');
    expect(phone).toMatch(/^0\d{9,10}$/);
    await expect(c.locator('a[href^="tel:"]')).toHaveAttribute('href', `tel:${phone}`);
  });

  test('ST-006: liên kết chỉ đường có đích Google Maps hợp lệ', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    const c = cards(page).first();
    const url = new URL(await c.getByRole('link', { name: /Xem đường đi/ }).getAttribute('href'));
    expect(url.hostname).toBe('www.google.com');
    expect(url.pathname).toBe('/maps');
    expect(url.searchParams.get('daddr')).toContain('CellphoneS');
    expect(url.searchParams.get('daddr').length).toBeGreaterThan(15);
  });

  test('ST-007: lọc tỉnh miền Trung (Đà Nẵng) hiển thị đúng số lượng và địa chỉ', async ({ page }) => {
    await selectProvince(page, 'Đà Nẵng');
    await expect(page.locator('.boxMap-store-count')).toContainText('Đà Nẵng');
    const n = await cards(page).count();
    expect(n).toBeGreaterThan(0);
    await expect(page.locator('.boxMap-store-count')).toContainText(new RegExp(`Có\\s+${n}\\s+cửa hàng`));
  });

  test('ST-008: lọc tỉnh miền Tây (Cần Thơ) hiển thị cửa hàng thuộc Cần Thơ', async ({ page }) => {
    await selectProvince(page, 'Cần Thơ');
    await expect(page.locator('.boxMap-store-count')).toContainText('Cần Thơ');
    const addrs = await cards(page).locator('.boxMap-store-address').allTextContents();
    expect(addrs.length).toBeGreaterThan(0);
    expect(addrs.some(a => /Cần Thơ/i.test(a))).toBe(true);
  });

  test('ST-009: vùng bản đồ Map4D hiển thị nội dung bản đồ và không treo spinner', async ({ page }) => {
    await expect
      .poll(
        async () =>
          page.evaluate(() => {
            const spinner = document.querySelector('#boxMap .lds-ring');
            const mapEl = document.querySelector('#boxMap .boxMap-map, #boxMap-map');
            return {
              spinnerVisible: Boolean(spinner && spinner.offsetParent !== null),
              hasMap: Boolean(mapEl && mapEl.querySelector('canvas, iframe')),
            };
          }),
        { timeout: 10000 }
      )
      .toEqual({ spinnerVisible: false, hasMap: true });
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-ST-001 (Kho nội bộ thiếu SĐT/Google Maps lẫn trong danh sách Hà Nội).
  test('ST-010: mọi cửa hàng hiển thị khu vực Hà Nội đều có đủ liên kết SĐT tel: và Google Maps', async ({ page }) => {
    await selectProvince(page, 'Hà Nội');
    await expect(page.locator('.boxMap-store-count')).toContainText('Hà Nội');
    const missing = await cards(page).evaluateAll(els =>
      els
        .map(e => ({
          addr: e.querySelector('.boxMap-store-address')?.innerText?.trim() || '',
          tel: e.querySelector('a[href^="tel:"]')?.getAttribute('href') || '',
          map: e.querySelector('a[href*="google.com/maps"]')?.getAttribute('href') || '',
        }))
        .filter(x => !x.tel || !x.map)
    );
    expect(missing).toEqual([]);
  });

  test('ST-011: không có bản ghi địa chỉ cửa hàng trùng lặp hoàn toàn trong Hồ Chí Minh', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    const addrs = (await cards(page).locator('.boxMap-store-address').allTextContents()).map(a => a.trim());
    expect(addrs.length).toBeGreaterThan(0);
    expect(new Set(addrs).size).toBe(addrs.length);
  });

  test('ST-012: bấm "Hiển thị thông tin tất cả cửa hàng" khôi phục danh sách toàn quốc', async ({ page }) => {
    const initialCount = await cards(page).count();
    await selectProvince(page, 'Đà Nẵng');
    await expect.poll(() => cards(page).count()).toBeLessThan(initialCount);
    const showAllBtn = page.getByText('Hiển thị thông tin tất cả cửa hàng', { exact: true });
    await expect(showAllBtn).toBeVisible();
    await showAllBtn.click();
    await expect.poll(() => cards(page).count()).toBe(initialCount);
  });

  test('ST-013: danh sách tỉnh có đầy đủ dữ liệu (>50 tỉnh/thành) và dropdown quận cập nhật theo tỉnh', async ({ page }) => {
    const provCount = await provSelect(page).locator('option').count();
    expect(provCount).toBeGreaterThan(50);
    await selectProvince(page, 'Hồ Chí Minh');
    const hcmDists = await distSelect(page).locator('option').count();
    await selectProvince(page, 'Đà Nẵng');
    const dnDists = await distSelect(page).locator('option').count();
    expect(hcmDists).toBeGreaterThan(dnDists);
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-ST-002 (ô tìm kiếm không lọc danh sách cửa hàng).
  test('ST-014: nhập từ khóa không tồn tại vào ô tìm kiếm cửa hàng phải lọc rỗng danh sách', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    const before = await cards(page).count();
    await searchInput(page).fill('zzzzqqq999');
    await searchInput(page).press('Enter');
    await page.waitForTimeout(1500);
    expect(await cards(page).count()).toBeLessThan(before);
  });

  test('ST-015: nhập chuỗi chứa thẻ HTML <b>test</b> vào ô tìm kiếm cửa hàng không render HTML', async ({ page }) => {
    await searchInput(page).fill('<b>test</b>');
    await searchInput(page).press('Enter');
    await page.waitForTimeout(800);
    const renderedBold = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.boxSearch b, #boxMap b')).some(el => el.textContent?.trim() === 'test')
    );
    expect(renderedBold).toBe(false);
  });

  test('ST-016: nhập chuỗi khoảng trắng vào ô tìm kiếm không gây treo hoặc lộ lỗi backend', async ({ page }) => {
    await searchInput(page).fill('     ');
    await searchInput(page).press('Enter');
    await page.waitForTimeout(800);
    const bodyLow = (await page.locator('body').innerText()).toLowerCase();
    expect(bodyLow.length).toBeGreaterThan(100);
    expect(/sqlstate|traceback|syntax error/.test(bodyLow)).toBe(false);
  });

  test('ST-017: nhập ký tự đặc biệt vào ô tìm kiếm không gây crash giao diện', async ({ page }) => {
    await searchInput(page).fill('@#$%^&*()[]{}');
    await searchInput(page).press('Enter');
    await page.waitForTimeout(800);
    await expect(cards(page).first()).toBeVisible();
  });

  test('ST-018: nhập từ khóa biên tối thiểu (1 ký tự) và dài (255 ký tự) không gây lỗi HTTP 500/trắng trang', async ({ page }) => {
    await searchInput(page).fill('a');
    await searchInput(page).press('Enter');
    await page.waitForTimeout(500);
    await searchInput(page).fill('a'.repeat(255));
    await searchInput(page).press('Enter');
    await page.waitForTimeout(500);
    expect((await page.locator('body').innerText()).trim().length).toBeGreaterThan(100);
  });

  test('ST-019: toàn bộ liên kết số điện thoại tel: hiển thị trên Hồ Chí Minh có định dạng hợp lệ', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    const tels = await cards(page).locator('a[href^="tel:"]').evaluateAll(els => els.map(e => e.getAttribute('href')));
    expect(tels.length).toBeGreaterThan(0);
    expect(tels.every(t => /^tel:0\d{8,10}$/.test(t || ''))).toBe(true);
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-ST-003 (F5 mất bộ lọc tỉnh/quận vì không lưu URL).
  test('ST-020: tải lại trang (F5) sau khi chọn Hồ Chí Minh - Quận 1 vẫn giữ bộ lọc khu vực', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    await expect(distSelect(page).locator('option')).not.toHaveCount(1);
    await distSelect(page).selectOption({ label: 'Quận 1' });
    await expect(page.locator('.boxMap-store-count')).toContainText('Quận 1');
    const filteredCount = await cards(page).count();
    await assertAvailable(page, await page.reload({ waitUntil: 'domcontentloaded' }));
    await expect(provSelect(page).locator('option')).not.toHaveCount(1, { timeout: 25000 });
    await expect(cards(page).first()).toBeVisible({ timeout: 25000 });
    expect(await cards(page).count()).toBe(filteredCount);
  });

  test('ST-021: điều hướng sang trang chủ rồi Back về Hệ thống cửa hàng vẫn hoạt động bình thường', async ({ page }) => {
    await assertAvailable(page, await page.goto('/', { waitUntil: 'domcontentloaded' }));
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/dia-chi-cua-hang/);
    await expect(cards(page).first()).toBeVisible({ timeout: 25000 });
  });

  test('ST-022: đổi nhanh liên tiếp 3 tỉnh (Hồ Chí Minh -> Hà Nội -> Đà Nẵng) hiển thị đúng tỉnh cuối', async ({ page }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    await selectProvince(page, 'Hà Nội');
    await selectProvince(page, 'Đà Nẵng');
    await expect(page.locator('.boxMap-store-count')).toContainText('Đà Nẵng');
    await expect(distSelect(page)).toHaveValue('0');
    await expect
      .poll(async () => {
        const addrs = await cards(page).locator('.boxMap-store-address').allTextContents();
        return addrs.length > 0 && addrs.every(a => /Đà Nẵng/i.test(a));
      })
      .toBe(true);
  });

  test('ST-023: mở hai tab Hệ thống cửa hàng lọc hai tỉnh khác nhau độc lập không xung đột', async ({ page, context }) => {
    await selectProvince(page, 'Hồ Chí Minh');
    const page2 = await context.newPage();
    try {
      await open(page2);
      await selectProvince(page2, 'Đà Nẵng');
      await expect(page2.locator('.boxMap-store-count')).toContainText('Đà Nẵng');
      await expect(page.locator('.boxMap-store-count')).toContainText('Hồ Chí Minh');
    } finally {
      await page2.close();
    }
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-ST-004 (183/183 link Google Maps hardcode saddr Quận 1 TP.HCM và cắt cụt daddr).
  test('ST-024: liên kết Xem đường đi Google Maps tại Hà Nội không hardcode tọa độ TP.HCM và không cắt cụt địa chỉ đích', async ({ page }) => {
    await selectProvince(page, 'Hà Nội');
    await expect(page.locator('.boxMap-store-count')).toContainText('Hà Nội');
    const mapLinks = await page.evaluate(() =>
      [...document.querySelectorAll('.boxMap-store a[href*="google.com/maps"]')].map(a => a.href)
    );
    expect(mapLinks.length).toBeGreaterThan(0);
    const hardcodedHcm = mapLinks.filter(h => h.includes('saddr=10.7914334,106.687859'));
    const truncated = mapLinks.filter(h => /Vietn$|,\s*\d{2,4}$/.test(decodeURIComponent(h)));
    expect(hardcodedHcm).toEqual([]);
    expect(truncated).toEqual([]);
  });

  test('ST-025: giao diện Hệ thống cửa hàng trên màn hình mobile 390x844 không tràn ngang', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'vi-VN' });
    const mPage = await ctx.newPage();
    try {
      await assertAvailable(mPage, await mPage.goto(STORE, { waitUntil: 'domcontentloaded' }));
      await expect(mPage.locator('select.button__search-province option')).not.toHaveCount(1, { timeout: 25000 });
      const metrics = await mPage.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
      }));
      expect(metrics.scrollW).toBeLessThanOrEqual(metrics.innerW + 2);
    } finally {
      await ctx.close();
    }
  });
});
