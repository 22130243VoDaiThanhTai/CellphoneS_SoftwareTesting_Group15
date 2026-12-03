# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sforum/Sforum.spec.cjs >> Sforum — Trang tin tức công nghệ >> SF-017: từ khóa biên vượt dài 300 ký tự vẫn hiển thị tiêu đề và thông báo kết quả rõ ràng
- Location: Sforum/Sforum.spec.cjs:160:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h1').first()
Expected pattern: /Bạn đang tìm kiếm/i
Timeout: 4000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('h1').first() with timeout 4000ms
  - waiting for locator('h1').first()

```

```yaml
- img "ERROR"
- heading "Website đang bảo trì" [level=2]
- link "Nhắn Zalo hỗ trợ":
  - /url: https://zalo.me/3894196696036261863
```

# Test source

```ts
  65  |     await find(page, 'iPhone');
  66  |     await page.locator('#logo-header').click();
  67  |     await expect(page).toHaveURL(/\/sforum\/?$/);
  68  |     await expect(page.getByText('NỔI BẬT NHẤT', { exact: true })).toBeVisible();
  69  |   });
  70  | 
  71  |   test('SF-007: mở trực tiếp bài viết từ trang chủ Sforum', async ({ page }) => {
  72  |     const firstArticle = page
  73  |       .locator('main a[href^="/sforum/"]:not([href*="/tag/"]):not([href*="/search"])')
  74  |       .filter({ has: page.locator('h3') })
  75  |       .first();
  76  |     await expect(firstArticle).toBeVisible();
  77  |     const expectedTitle = (await firstArticle.locator('h3').innerText()).trim();
  78  |     await firstArticle.click();
  79  |     await expect(page).not.toHaveURL(/\/sforum\/?$/);
  80  |     await expect(page.locator('h1').first()).toContainText(expectedTitle.slice(0, 25));
  81  |     await expect(page.locator('article')).toBeVisible();
  82  |   });
  83  | 
  84  |   test('SF-008: điều hướng danh mục Thủ thuật', async ({ page }) => {
  85  |     const link = page.locator('a[href="/sforum/thu-thuat"]').first();
  86  |     await expect(link).toBeVisible();
  87  |     const href = await link.getAttribute('href');
  88  |     await link.click();
  89  |     await expect(page).toHaveURL(new URL(href, 'https://cellphones.com.vn').href);
  90  |     await expect(page.locator('h1')).toContainText(/Thủ thuật/i);
  91  |     await expect(page.locator('h3').filter({ visible: true }).first()).toBeVisible();
  92  |   });
  93  | 
  94  |   test('SF-009: bấm Xem thêm tại trang tìm kiếm tải thêm bài viết không trùng lặp', async ({ page }) => {
  95  |     await find(page, 'iPhone');
  96  |     await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  97  |     const before = await page.locator('main h3').count();
  98  |     const moreBtn = page.getByRole('button', { name: /Xem thêm/i }).first();
  99  |     await expect(moreBtn).toBeVisible();
  100 |     await moreBtn.click();
  101 |     await expect.poll(() => page.locator('main h3').count()).toBeGreaterThan(before);
  102 |     const titles = (await page.locator('main h3').allInnerTexts()).map(t => t.trim());
  103 |     expect(new Set(titles).size).toBe(titles.length);
  104 |   });
  105 | 
  106 |   test('SF-010: tìm kiếm tiếng Việt có dấu và không dấu đều trả về bài viết', async ({ page }) => {
  107 |     await find(page, 'điện thoại');
  108 |     await expect(page.locator('main h3').first()).toBeVisible();
  109 |     const countAccent = await page.locator('main h3').count();
  110 |     expect(countAccent).toBeGreaterThan(0);
  111 | 
  112 |     await open(page);
  113 |     await find(page, 'dien thoai');
  114 |     await expect(page.locator('main h3').first()).toBeVisible();
  115 |     expect(await page.locator('main h3').count()).toBeGreaterThan(0);
  116 |   });
  117 | 
  118 |   test('SF-011: tìm kiếm không phân biệt chữ hoa và chữ thường', async ({ page }) => {
  119 |     await find(page, 'IPHONE');
  120 |     await expect(page.locator('h1')).toContainText(/IPHONE/i);
  121 |     await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  122 |   });
  123 | 
  124 |   test('SF-012: nhấn Enter khi ô tìm kiếm trống giữ nguyên trang chủ', async ({ page }) => {
  125 |     await search(page).fill('');
  126 |     await search(page).press('Enter');
  127 |     await page.waitForTimeout(800);
  128 |     await expect(page).toHaveURL(/\/sforum\/?$/);
  129 |     await expect(page.locator('h3').first()).toBeVisible();
  130 |   });
  131 | 
  132 |   test('SF-013: nhập chuỗi chỉ chứa khoảng trắng và nhấn Enter không điều hướng lỗi', async ({ page }) => {
  133 |     await search(page).fill('     ');
  134 |     await search(page).press('Enter');
  135 |     await page.waitForTimeout(800);
  136 |     await expect(page).toHaveURL(/\/sforum\/?$/);
  137 |   });
  138 | 
  139 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_SF_002 (tự xóa ký tự đặc biệt #, +, _).
  140 |   test('SF-014: tìm kiếm từ khóa kỹ thuật chứa ký tự đặc biệt (C#, C++) giữ nguyên từ khóa', async ({ page }) => {
  141 |     await find(page, 'C++');
  142 |     await expect(page.locator('h1')).toContainText('C++', { timeout: 4000 });
  143 |   });
  144 | 
  145 |   test('SF-015: nhập thẻ HTML <b>test</b> vào tìm kiếm không render thẻ HTML (an toàn XSS)', async ({ page }) => {
  146 |     await find(page, '<b>test</b>');
  147 |     const renderedBold = await page.evaluate(() =>
  148 |       Array.from(document.querySelectorAll('h1 b, main b')).some(el => el.textContent?.trim() === 'test')
  149 |     );
  150 |     expect(renderedBold).toBe(false);
  151 |   });
  152 | 
  153 |   test('SF-016: từ khóa biên tối thiểu 1 ký tự ("a") hoạt động không lỗi', async ({ page }) => {
  154 |     await find(page, 'a');
  155 |     await expect(page.locator('h1').first()).toContainText(/Bạn đang tìm kiếm/i);
  156 |     expect((await page.locator('main').first().innerText()).trim().length).toBeGreaterThan(20);
  157 |   });
  158 | 
  159 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_SF_001 (300 ký tự trả HTTP 403 "Website đang bảo trì").
  160 |   test(
  161 |     'SF-017: từ khóa biên vượt dài 300 ký tự vẫn hiển thị tiêu đề và thông báo kết quả rõ ràng',
  162 |     { annotation: { type: 'allow-boundary-403', description: 'Kiểm chứng biên 300 ký tự của Sforum search.' } },
  163 |     async ({ page }) => {
  164 |       await find(page, 'a'.repeat(300));
> 165 |       await expect(page.locator('h1').first()).toContainText(/Bạn đang tìm kiếm/i, { timeout: 4000 });
      |                                                ^ Error: expect(locator).toContainText(expected) failed
  166 |     }
  167 |   );
  168 | 
  169 |   test('SF-018: mở URL bài viết không tồn tại trả về HTTP 404 và trang thông báo rõ ràng', async ({ page }) => {
  170 |     const response = await page.goto('/sforum/khong-ton-tai-slug-999999', { waitUntil: 'domcontentloaded' });
  171 |     expect(response?.status()).toBe(404);
  172 |     await expect(page.locator('h1')).toBeVisible();
  173 |   });
  174 | 
  175 |   test('SF-019: truy cập trực tiếp /sforum/search không có tham số trả trang không lỗi server', async ({ page }) => {
  176 |     const response = await page.goto('/sforum/search', { waitUntil: 'domcontentloaded' });
  177 |     expect(response?.status()).toBeLessThan(500);
  178 |     await expect(page.locator('body')).toBeVisible();
  179 |   });
  180 | 
  181 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_SF_003 (tim_kiem= rỗng vẫn hiện H1 cụt và treo skeleton).
  182 |   test('SF-020: truy cập /sforum/search?tim_kiem= rỗng phải hiển thị hướng dẫn nhập từ khóa hoặc không hiện tiêu đề cụt', async ({ page }) => {
  183 |     const response = await page.goto('/sforum/search?tim_kiem=', { waitUntil: 'domcontentloaded' });
  184 |     expect(response?.status()).toBe(200);
  185 |     await page.waitForTimeout(1500);
  186 |     const h1 = (await page.locator('h1').first().innerText()).trim();
  187 |     const articleCount = await page.locator('main h3').count();
  188 |     const promptCount = await page.getByText(/Không tìm thấy|Vui lòng nhập|nhập từ khóa/i).count();
  189 |     expect(h1 === 'Bạn đang tìm kiếm:' && articleCount === 0 && promptCount === 0).toBe(false);
  190 |   });
  191 | 
  192 |   test('SF-021: tải lại trang (F5) tại trang kết quả tìm kiếm vẫn giữ từ khóa và danh sách', async ({ page }) => {
  193 |     await find(page, 'iPhone');
  194 |     await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  195 |     await assertAvailable(page, await page.reload({ waitUntil: 'domcontentloaded' }));
  196 |     await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=iPhone/i);
  197 |     await expect(page.locator('h1')).toContainText('iPhone');
  198 |     await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  199 |   });
  200 | 
  201 |   test('SF-022: điều hướng Back và Forward giữa chi tiết bài viết và kết quả tìm kiếm', async ({ page }) => {
  202 |     await find(page, 'iPhone');
  203 |     const heading = page.locator('main h3').first();
  204 |     await expect(heading).toContainText(/iPhone/i);
  205 |     await heading.click();
  206 |     await expect(page).not.toHaveURL(/\/search\?/);
  207 |     const articleUrl = page.url();
  208 |     await page.goBack({ waitUntil: 'domcontentloaded' });
  209 |     await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=iPhone/i);
  210 |     await page.goForward({ waitUntil: 'domcontentloaded' });
  211 |     await expect(page).toHaveURL(articleUrl);
  212 |   });
  213 | 
  214 |   test('SF-023: mở hai tab Sforum độc lập tìm kiếm từ khóa khác nhau không xung đột', async ({ page, context }) => {
  215 |     await find(page, 'iPhone');
  216 |     const page2 = await context.newPage();
  217 |     try {
  218 |       await open(page2);
  219 |       await find(page2, 'Samsung');
  220 |       await expect(page2.locator('h1')).toContainText('Samsung');
  221 |       await expect(page.locator('h1')).toContainText('iPhone');
  222 |     } finally {
  223 |       await page2.close();
  224 |     }
  225 |   });
  226 | 
  227 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_SF_004 (trang Chủ đề hot /sforum/tag/black-friday báo "Không có bài viết nào." dù có 4 bài NỔI BẬT NHẤT).
  228 |   test('SF-024: mở Chủ đề hot #Black Friday hiển thị danh sách bài viết tương ứng', async ({ page }) => {
  229 |     const tagLink = page.locator('a[href="/sforum/tag/black-friday"]').first();
  230 |     await expect(tagLink).toBeVisible();
  231 |     await tagLink.click();
  232 |     await expect(page).toHaveURL(/\/sforum\/tag\/black-friday/i);
  233 |     await expect(page.getByRole('heading', { name: /Bài viết về/i })).toBeVisible();
  234 |     await expect(page.getByText('Không có bài viết nào.', { exact: true })).toBeHidden({ timeout: 4000 });
  235 |   });
  236 | 
  237 |   test('SF-025: giao diện Sforum trên màn hình mobile 390x844 không tràn ngang', async ({ browser }) => {
  238 |     const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'vi-VN' });
  239 |     const mPage = await ctx.newPage();
  240 |     try {
  241 |       await assertAvailable(mPage, await mPage.goto(HOME, { waitUntil: 'domcontentloaded' }));
  242 |       await expect(mPage.locator('#logo-header')).toBeVisible();
  243 |       const metrics = await mPage.evaluate(() => ({
  244 |         scrollW: document.documentElement.scrollWidth,
  245 |         innerW: window.innerWidth,
  246 |       }));
  247 |       expect(metrics.scrollW).toBeLessThanOrEqual(metrics.innerW + 2);
  248 |     } finally {
  249 |       await ctx.close();
  250 |     }
  251 |   });
  252 | });
  253 | 
```