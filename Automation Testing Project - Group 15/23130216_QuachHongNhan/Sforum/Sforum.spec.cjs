const { test, expect, assertAvailable } = require('../support/fixtures.cjs');

const HOME = '/sforum';
const search = page => page.getByPlaceholder('Tìm kiếm', { exact: true });

async function open(page) {
  await assertAvailable(page, await page.goto(HOME, { waitUntil: 'domcontentloaded' }));
  await expect(page.locator('#logo-header')).toBeVisible({ timeout: 20000 });
  await expect(search(page)).toBeVisible({ timeout: 20000 });
  await expect(page.locator('main h3').first()).toBeVisible({ timeout: 20000 });
}

async function find(page, term) {
  const box = search(page);
  await box.click();
  await box.fill(term);
  await box.press('Enter');
  try {
    await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=/i, { timeout: 5000 });
  } catch {
    await box.click();
    await box.press('Enter');
    await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=/i, { timeout: 10000 });
  }
}

test.describe('Sforum — Trang tin tức công nghệ', () => {
  test.beforeEach(async ({ page }) => open(page));

  test('SF-001: trang chủ có logo và danh sách bài viết', async ({ page }) => {
    await expect(page.locator('#logo-header')).toBeVisible();
    await expect(page.locator('h3').filter({ visible: true }).first()).toBeVisible();
    expect(await page.locator('h3').count()).toBeGreaterThan(0);
  });

  test('SF-002: tìm iPhone bằng Enter và kiểm tra kết quả liên quan', async ({ page }) => {
    await find(page, 'iPhone');
    await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=iPhone/i);
    await expect(page.locator('h1')).toContainText('iPhone');
    await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
    const titles = await page.locator('main h3').allTextContents();
    expect(titles.filter(x => /iPhone/i.test(x)).length).toBeGreaterThan(0);
  });

  test('SF-003: từ khóa không tồn tại hiển thị trạng thái rỗng', async ({ page }) => {
    await find(page, 'zzxnoarticle987654');
    await expect(page.getByText(/Không tìm thấy|Không có kết quả|không tìm được/i).first()).toBeVisible();
  });

  test('SF-004: mở bài từ kết quả tìm kiếm và đối chiếu tiêu đề, nội dung', async ({ page }) => {
    await find(page, 'iPhone');
    const heading = page.locator('main h3').first();
    await expect(heading).toContainText(/iPhone/i);
    const title = (await heading.innerText()).trim();
    await heading.click();
    await expect(page).not.toHaveURL(/\/search\?/);
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page.locator('article')).toBeVisible();
    expect((await page.locator('article').innerText()).length).toBeGreaterThan(300);
  });

  test('SF-005: điều hướng danh mục chuyên mục (Đánh giá / Tư vấn)', async ({ page }) => {
    const link = page.locator('a[href="/sforum/danh-gia"], a[href="/sforum/tu-van"]').first();
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    await link.click();
    await expect(page).toHaveURL(new URL(href, 'https://cellphones.com.vn').href);
    await expect(page.locator('h1').first()).toContainText(/Đánh giá|Tư vấn/i);
    await expect(page.locator('h3').filter({ visible: true }).first()).toBeVisible();
  });

  test('SF-006: logo đưa từ kết quả tìm kiếm về trang chủ Sforum', async ({ page }) => {
    await find(page, 'iPhone');
    await page.locator('#logo-header').click();
    await expect(page).toHaveURL(/\/sforum\/?$/);
    await expect(page.getByText('NỔI BẬT NHẤT', { exact: true })).toBeVisible();
  });

  test('SF-007: mở trực tiếp bài viết từ trang chủ Sforum', async ({ page }) => {
    const firstArticle = page
      .locator('main a[href^="/sforum/"]:not([href*="/tag/"]):not([href*="/search"])')
      .filter({ has: page.locator('h3') })
      .first();
    await expect(firstArticle).toBeVisible();
    const expectedTitle = (await firstArticle.locator('h3').innerText()).trim();
    await firstArticle.click();
    await expect(page).not.toHaveURL(/\/sforum\/?$/);
    await expect(page.locator('h1').first()).toContainText(expectedTitle.slice(0, 25));
    await expect(page.locator('article')).toBeVisible();
  });

  test('SF-008: điều hướng danh mục Thủ thuật', async ({ page }) => {
    const link = page.locator('a[href="/sforum/thu-thuat"]').first();
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    await link.click();
    await expect(page).toHaveURL(new URL(href, 'https://cellphones.com.vn').href);
    await expect(page.locator('h1')).toContainText(/Thủ thuật/i);
    await expect(page.locator('h3').filter({ visible: true }).first()).toBeVisible();
  });

  test('SF-009: bấm Xem thêm tại trang tìm kiếm tải thêm bài viết không trùng lặp', async ({ page }) => {
    await find(page, 'iPhone');
    await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
    const before = await page.locator('main h3').count();
    const moreBtn = page.getByRole('button', { name: /Xem thêm/i }).first();
    await expect(moreBtn).toBeVisible();
    await moreBtn.click();
    await expect.poll(() => page.locator('main h3').count()).toBeGreaterThan(before);
    const titles = (await page.locator('main h3').allInnerTexts()).map(t => t.trim());
    expect(new Set(titles).size).toBe(titles.length);
  });

  test('SF-010: tìm kiếm tiếng Việt có dấu và không dấu đều trả về bài viết', async ({ page }) => {
    await find(page, 'điện thoại');
    await expect(page.locator('main h3').first()).toBeVisible();
    const countAccent = await page.locator('main h3').count();
    expect(countAccent).toBeGreaterThan(0);

    await open(page);
    await find(page, 'dien thoai');
    await expect(page.locator('main h3').first()).toBeVisible();
    expect(await page.locator('main h3').count()).toBeGreaterThan(0);
  });

  test('SF-011: tìm kiếm không phân biệt chữ hoa và chữ thường', async ({ page }) => {
    await find(page, 'IPHONE');
    await expect(page.locator('h1')).toContainText(/IPHONE/i);
    await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  });

  test('SF-012: nhấn Enter khi ô tìm kiếm trống giữ nguyên trang chủ', async ({ page }) => {
    await search(page).fill('');
    await search(page).press('Enter');
    await page.waitForTimeout(800);
    await expect(page).toHaveURL(/\/sforum\/?$/);
    await expect(page.locator('h3').first()).toBeVisible();
  });

  test('SF-013: nhập chuỗi chỉ chứa khoảng trắng và nhấn Enter không điều hướng lỗi', async ({ page }) => {
    await search(page).fill('     ');
    await search(page).press('Enter');
    await page.waitForTimeout(800);
    await expect(page).toHaveURL(/\/sforum\/?$/);
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-SF-002 (tự xóa ký tự đặc biệt #, +, _).
  test('SF-014: tìm kiếm từ khóa kỹ thuật chứa ký tự đặc biệt (C#, C++) giữ nguyên từ khóa', async ({ page }) => {
    await find(page, 'C++');
    await expect(page.locator('h1')).toContainText('C++', { timeout: 4000 });
  });

  test('SF-015: nhập thẻ HTML <b>test</b> vào tìm kiếm không render thẻ HTML (an toàn XSS)', async ({ page }) => {
    await find(page, '<b>test</b>');
    const renderedBold = await page.evaluate(() =>
      Array.from(document.querySelectorAll('h1 b, main b')).some(el => el.textContent?.trim() === 'test')
    );
    expect(renderedBold).toBe(false);
  });

  test('SF-016: từ khóa biên tối thiểu 1 ký tự ("a") hoạt động không lỗi', async ({ page }) => {
    await find(page, 'a');
    await expect(page.locator('h1').first()).toContainText(/Bạn đang tìm kiếm/i);
    expect((await page.locator('main').first().innerText()).trim().length).toBeGreaterThan(20);
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-SF-001 (300 ký tự trả HTTP 403 "Website đang bảo trì").
  test(
    'SF-017: từ khóa biên vượt dài 300 ký tự vẫn hiển thị tiêu đề và thông báo kết quả rõ ràng',
    { annotation: { type: 'allow-boundary-403', description: 'Kiểm chứng biên 300 ký tự của Sforum search.' } },
    async ({ page }) => {
      await find(page, 'a'.repeat(300));
      await expect(page.locator('h1').first()).toContainText(/Bạn đang tìm kiếm/i, { timeout: 4000 });
    }
  );

  test('SF-018: mở URL bài viết không tồn tại trả về HTTP 404 và trang thông báo rõ ràng', async ({ page }) => {
    const response = await page.goto('/sforum/khong-ton-tai-slug-999999', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toBeVisible();
  });

  test('SF-019: truy cập trực tiếp /sforum/search không có tham số trả trang không lỗi server', async ({ page }) => {
    const response = await page.goto('/sforum/search', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBeLessThan(500);
    await expect(page.locator('body')).toBeVisible();
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-SF-003 (lỗi CORS chặn api.sforum.vn/graphql/query làm sập menu trái, banner và mục TIN TỨC MỚI NHẤT).
  test('SF-020: trang chủ Sforum không bị lỗi CORS api.sforum.vn và mục TIN TỨC MỚI NHẤT hiển thị bài viết', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'vi-VN' });
    const p = await ctx.newPage();
    const corsErrors = [];
    p.on('console', msg => {
      const text = msg.text();
      if (/CORS/i.test(text) && /api\.sforum\.vn/i.test(text)) corsErrors.push(text);
    });
    try {
      await assertAvailable(p, await p.goto('https://cellphones.com.vn' + HOME, { waitUntil: 'domcontentloaded' }));
      await p.waitForTimeout(2500);
      const latestCount = await p.evaluate(() => {
        const h2 = [...document.querySelectorAll('h2')].find(el => /TIN TỨC MỚI NHẤT/i.test(el.innerText));
        const sec = h2?.closest('section, div');
        return sec ? sec.querySelectorAll('a[href*="/sforum/"] h3, a[href*="/sforum/"] h2').length : 0;
      });
      expect(corsErrors).toEqual([]);
      expect(latestCount).toBeGreaterThan(0);
    } finally {
      await ctx.close();
    }
  });

  test('SF-021: tải lại trang (F5) tại trang kết quả tìm kiếm vẫn giữ từ khóa và danh sách', async ({ page }) => {
    await find(page, 'iPhone');
    await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
    await assertAvailable(page, await page.reload({ waitUntil: 'domcontentloaded' }));
    await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=iPhone/i);
    await expect(page.locator('h1')).toContainText('iPhone');
    await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  });

  test('SF-022: điều hướng Back và Forward giữa chi tiết bài viết và kết quả tìm kiếm', async ({ page }) => {
    await find(page, 'iPhone');
    const heading = page.locator('main h3').first();
    await expect(heading).toContainText(/iPhone/i);
    await heading.click();
    await expect(page).not.toHaveURL(/\/search\?/);
    const articleUrl = page.url();
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=iPhone/i);
    await page.goForward({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(articleUrl);
  });

  test('SF-023: mở hai tab Sforum độc lập tìm kiếm từ khóa khác nhau không xung đột', async ({ page, context }) => {
    await find(page, 'iPhone');
    const page2 = await context.newPage();
    try {
      await open(page2);
      await find(page2, 'Samsung');
      await expect(page2.locator('h1')).toContainText('Samsung');
      await expect(page.locator('h1')).toContainText('iPhone');
    } finally {
      await page2.close();
    }
  });

  // Acceptance giữ đúng Expected: khớp Defect DEF-SF-004 (trang Chủ đề hot /sforum/tag/* báo "Không có bài viết nào." dù có 4 bài NỔI BẬT NHẤT).
  test('SF-024: mở Chủ đề hot trên trang chủ Sforum hiển thị danh sách bài viết tương ứng', async ({ page }) => {
    const tagLink = page.locator('main a[href^="/sforum/tag/"]').first();
    await expect(tagLink).toBeVisible();
    await tagLink.click();
    await expect(page).toHaveURL(/\/sforum\/tag\//i);
    await expect(page.getByRole('heading', { name: /Bài viết về/i })).toBeVisible();
    await expect(page.getByText('Không có bài viết nào.', { exact: true })).toBeHidden({ timeout: 4000 });
  });

  test('SF-025: giao diện Sforum trên màn hình mobile 390x844 không tràn ngang', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'vi-VN' });
    const mPage = await ctx.newPage();
    try {
      await assertAvailable(mPage, await mPage.goto(HOME, { waitUntil: 'domcontentloaded' }));
      await expect(mPage.locator('#logo-header')).toBeVisible();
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
