import fixtures from '../support/fixtures.cjs';
const { test, expect, assertAvailable } = fixtures;
import { BuildPcPage, BUILD_PC_PATH } from '../pages/build-pc.mjs';

test.describe('Build PC — Xây dựng và quản lý cấu hình PC', () => {
  test.beforeEach(async ({ page }) => {
    await new BuildPcPage(page).open();
  });

  test('PC-001 PC-002 PC-023: trang và trạng thái rỗng', async ({ page }) => {
    await new BuildPcPage(page).assertEmpty();
  });

  test('PC-003: từ danh mục máy tính tới Build PC', async ({ page }) => {
    await page.getByRole('link', { name: 'Máy tính để bàn', exact: true }).first().click();
    await page.getByRole('link', { name: 'Build PC', exact: true }).first().click();
    await expect(page).toHaveURL(new RegExp(BUILD_PC_PATH.replaceAll('.', '\\.')));
    await expect(page.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
  });

  test('PC-004 PC-005: mở và đóng CPU không chọn', async ({ page }) => {
    const pc = new BuildPcPage(page);
    await pc.openGroup('CPU');
    await expect(pc.cards.first().getByRole('heading', { level: 3 })).toContainText(/CPU/i);
    await pc.closeGroup();
    await pc.assertEmpty();
  });

  test('PC-006 PC-019: chọn CPU và tổng một linh kiện', async ({ page }) => {
    const pc = new BuildPcPage(page);
    const product = await pc.choose('CPU');
    await expect(pc.selected).toHaveCount(1);
    expect(await pc.total()).toBe(product.price);
  });

  test('PC-007..014: chọn đủ tám nhóm cốt lõi', async ({ page }, testInfo) => {
    test.setTimeout(150000);
    const pc = new BuildPcPage(page);
    const selected = [];
    for (const group of [
      'CPU',
      'Mainboard',
      'RAM',
      'Ổ cứng SSD',
      'Card màn hình',
      'Nguồn máy tính',
      'Case máy tính',
      'Tản nhiệt CPU',
    ]) {
      selected.push(await pc.choose(group));
      await expect(pc.selected).toHaveCount(selected.length);
      expect((await pc.items()).map(x => x.name)).toEqual(
        expect.arrayContaining(selected.map(x => x.name))
      );
      await pc.assertTotal();
    }
    await testInfo.attach('products.json', {
      body: JSON.stringify(selected, null, 2),
      contentType: 'application/json',
    });
  });

  test('PC-015 PC-021: thay CPU và tính chênh lệch', async ({ page }) => {
    const pc = new BuildPcPage(page);
    const a = await pc.choose('CPU');
    const ram = await pc.choose('RAM');
    const previous = await pc.total();
    const b = await pc.choose('CPU', { exclude: a.name });
    await expect(pc.selected).toHaveCount(2);
    await expect(pc.row('RAM').getByRole('heading', { name: ram.name, exact: true })).toBeVisible();
    expect(await pc.total()).toBe(previous - a.price + b.price);
  });

  test('PC-016 PC-017 PC-022: thay/xóa RAM giữ SSD', async ({ page }) => {
    const pc = new BuildPcPage(page);
    await pc.choose('CPU');
    const ramA = await pc.choose('RAM');
    const ssd = await pc.choose('Ổ cứng SSD');
    const ramB = await pc.choose('RAM', { exclude: ramA.name });
    await expect(pc.row('Ổ cứng SSD').getByRole('heading', { name: ssd.name, exact: true })).toBeVisible();
    await pc.assertTotal();
    const previous = await pc.total();
    await pc.remove('RAM');
    expect(await pc.total()).toBe(previous - ramB.price);
    await expect(pc.row('Ổ cứng SSD').getByRole('heading', { name: ssd.name, exact: true })).toBeVisible();
  });

  test('PC-018 PC-020: ba linh kiện, cộng giá và reset', async ({ page }) => {
    const pc = new BuildPcPage(page);
    for (const group of ['CPU', 'RAM', 'Ổ cứng SSD']) await pc.choose(group);
    await expect(pc.selected).toHaveCount(3);
    await pc.assertTotal();
    await pc.reset();
  });

  // Acceptance giữ đúng Expected (không hạ tiêu chuẩn để ép Pass): khớp Defect DEF-PC-001.
  test('PC-025: tìm chính xác tên CPU trong popup trả về sản phẩm khớp ở kết quả đầu', async ({ page }) => {
    const pc = new BuildPcPage(page);
    await pc.openGroup('CPU');
    const name = (await pc.cards.first().getByRole('heading', { level: 3 }).innerText()).trim();
    const response = page.waitForResponse(r => {
      if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
      const query = r.request().postDataJSON()?.query || '';
      return query.includes('query ProductBuildPC') && query.includes(JSON.stringify(name));
    });
    await pc.search.fill(name);
    const res = await response;
    expect(res.status()).toBe(200);
    await res.finished();
    await expect(pc.cards.first().getByRole('heading', { level: 3 })).toContainText(name);
  });

  test('PC-026: tìm chuỗi không khớp hiển thị trạng thái rỗng và xóa từ khóa khôi phục danh sách', async ({ page }) => {
    const pc = new BuildPcPage(page);
    await pc.openGroup('CPU');
    const waitNoResult = page.waitForResponse(r => {
      if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
      const query = r.request().postDataJSON()?.query || '';
      return query.includes('query ProductBuildPC') && query.includes('zzx_no_product_987654');
    });
    await pc.search.fill('zzx_no_product_987654');
    expect((await waitNoResult).status()).toBe(200);
    await expect(page.getByText('Không tìm thấy sản phẩm', { exact: true })).toBeVisible();
    await expect(pc.cards).toHaveCount(0);

    const waitRestore = page.waitForResponse(r => {
      if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
      const query = r.request().postDataJSON()?.query || '';
      return query.includes('query ProductBuildPC') && !/\bname\s*:/.test(query);
    });
    await pc.search.fill('');
    expect((await waitRestore).status()).toBe(200);
    await expect(pc.cards.first()).toBeVisible();
  });

  test('PC-029: bấm Tải file cấu hình mở trang xem/xuất cấu hình', async ({ page, context }) => {
    const pc = new BuildPcPage(page);
    await pc.choose('CPU');
    const dlBtn = page.getByText('Tải file cấu hình', { exact: true }).first();
    await expect(dlBtn).toBeVisible();
    const popupP = context.waitForEvent('page', { timeout: 10000 }).catch(() => null);
    const dlP = page.waitForEvent('download', { timeout: 10000 }).catch(() => null);
    await dlBtn.click();
    const [pop, dl] = await Promise.all([popupP, dlP]);
    expect(Boolean(pop || dl)).toBe(true);
    if (pop) await pop.close();
  });

  test('PC-030: nhấp đúp không thêm CPU trùng', async ({ page }) => {
    const pc = new BuildPcPage(page);
    const cpu = await pc.choose('CPU', { doubleClick: true });
    await expect(pc.selected).toHaveCount(1);
    expect((await pc.items())[0].quantity).toBe(1);
    expect(await pc.total()).toBe(cpu.price);
  });

  test('PC-031: tăng/giảm số lượng và hủy xóa tại 1', async ({ page }) => {
    const pc = new BuildPcPage(page);
    const cpu = await pc.choose('CPU');
    await pc.dismissPromotion();
    await pc.row('CPU').getByRole('button', { name: '+', exact: true }).click();
    await expect.poll(() => pc.total()).toBe(cpu.price * 2);
    await pc.row('CPU').getByRole('button', { name: '-', exact: true }).click();
    await expect.poll(() => pc.total()).toBe(cpu.price);
    await pc.row('CPU').getByRole('button', { name: '-', exact: true }).click();
    await expect(page.getByText('Bạn có muốn xoá sản phẩm này ?', { exact: true })).toBeVisible();
    await page.getByText('Không', { exact: true }).click();
    expect((await pc.items())[0].quantity).toBe(1);
    expect(await pc.total()).toBe(cpu.price);
  });

  test('PC-032: tải lại trang (F5) vẫn giữ cấu hình đã chọn từ localStorage', async ({ page }) => {
    const pc = new BuildPcPage(page);
    const cpu = await pc.choose('CPU');
    await assertAvailable(page, await page.reload({ waitUntil: 'domcontentloaded' }));
    await expect(pc.selected).toHaveCount(1);
    await expect(pc.row('CPU').getByRole('heading', { name: cpu.name, exact: true })).toBeVisible();
    expect(await pc.total()).toBe(cpu.price);
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-PC-002 (mất đồng bộ multi-tab khi Reset).
  test('PC-033: đồng bộ trạng thái cấu hình khi mở hai tab và Reset ở tab A', async ({ page, context }) => {
    const pcA = new BuildPcPage(page);
    await pcA.choose('CPU');
    const pageB = await context.newPage();
    try {
      const pcB = new BuildPcPage(pageB);
      await assertAvailable(pageB, await pageB.goto(BUILD_PC_PATH, { waitUntil: 'domcontentloaded' }));
      await expect(pageB.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
      await pcB.dismissPromotion();
      await expect(pcB.selected).toHaveCount(1);
      await page.bringToFront();
      await pcA.reset();
      await pageB.bringToFront();
      await expect(pcB.selected).toHaveCount(0, { timeout: 4000 });
    } finally {
      await pageB.close();
    }
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-PC-003 (không kiểm tra tương thích phần cứng CPU AMD AM5 + Mainboard Intel LGA1700 DDR4 + RAM DDR5).
  test('PC-034: ghép linh kiện không tương thích (CPU AMD AM5 + Mainboard Intel DDR4 + RAM DDR5) phải cảnh báo tương thích', async ({ page }) => {
    const pc = new BuildPcPage(page);
    await pc.openGroup('CPU');
    const amdCpu = pc.cards.filter({ hasText: /Ryzen 7 7800X3D|AMD Ryzen/i }).first();
    await expect(amdCpu).toBeVisible();
    await amdCpu.locator('.button__select').click();
    await expect(pc.search).toBeHidden();

    await pc.openGroup('Mainboard');
    const intelDdr4Mb = pc.cards.filter({ hasText: /B760M.*D4|H610M/i }).first();
    await expect(intelDdr4Mb).toBeVisible();
    await intelDdr4Mb.locator('.button__select').click();
    await expect(pc.search).toBeHidden();

    await pc.openGroup('RAM');
    const ddr5Ram = pc.cards.filter({ hasText: /DDR5/i }).first();
    await expect(ddr5Ram).toBeVisible();
    await ddr5Ram.locator('.button__select').click();
    await expect(pc.search).toBeHidden();

    const workspaceText = await page.locator('.build-component-area').locator('..').innerText();
    expect(workspaceText).toMatch(/không tương thích|cảnh báo tương thích|lệch socket|khác chuẩn RAM/i);
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-PC-004 (14/14 icon danh mục linh kiện vỡ ảnh do dashboard.cellphones.com.vn trả HTTP 403 / ERR_BLOCKED_BY_ORB).
  test('PC-035: toàn bộ 14 icon danh mục linh kiện trên trang Build PC phải tải thành công', async ({ page }) => {
    await page.waitForTimeout(1500);
    const icons = await page.evaluate(() =>
      [...document.querySelectorAll('.build-component-area img')].map(img => ({
        src: img.src,
        naturalWidth: img.naturalWidth,
      }))
    );
    expect(icons.length).toBeGreaterThanOrEqual(14);
    const broken = icons.filter(i => i.naturalWidth === 0);
    expect(broken).toEqual([]);
  });

  test('PC-036: giao diện Build PC trên màn hình mobile 390x844 không tràn ngang', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'vi-VN' });
    const mPage = await ctx.newPage();
    try {
      await assertAvailable(mPage, await mPage.goto(BUILD_PC_PATH, { waitUntil: 'domcontentloaded' }));
      await expect(mPage.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
      const metrics = await mPage.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
      }));
      expect(metrics.scrollW).toBeLessThanOrEqual(metrics.innerW + 2);
    } finally {
      await ctx.close();
    }
  });

  test.skip(
    'PC-024: hành vi với sản phẩm hết hàng',
    {
      annotation: {
        type: 'skip-reason',
        description: 'Catalog hiện tại không có SKU hết hàng khả dụng để kiểm chứng trên môi trường online.',
      },
    },
    async () => {}
  );
  test.skip(
    'PC-027: lưu cấu hình đã chọn vào tài khoản',
    {
      annotation: {
        type: 'skip-reason',
        description: 'UI Build PC hiện hành không có chức năng Lưu cấu hình vào tài khoản.',
      },
    },
    async () => {}
  );
  test.skip(
    'PC-028: mở lại cấu hình đã lưu',
    {
      annotation: {
        type: 'skip-reason',
        description: 'Phụ thuộc PC-027; UI Build PC hiện hành chưa hỗ trợ quản lý cấu hình đã lưu.',
      },
    },
    async () => {}
  );
});
