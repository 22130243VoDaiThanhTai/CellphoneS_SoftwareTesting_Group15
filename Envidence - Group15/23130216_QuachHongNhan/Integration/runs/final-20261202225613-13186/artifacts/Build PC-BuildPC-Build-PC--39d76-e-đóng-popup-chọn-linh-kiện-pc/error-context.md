# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Build PC/BuildPC.spec.mjs >> Build PC — Xây dựng và quản lý cấu hình PC >> PC-034: nhấn phím Escape đóng popup chọn linh kiện
- Location: Build PC/BuildPC.spec.mjs:202:3

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  getByRole('textbox', { name: 'Bạn cần tìm gì?', exact: true })
Expected: hidden
Received: visible
Timeout:  4000ms

Call log:
  - Expect "toBeHidden" getByRole('textbox', { name: 'Bạn cần tìm gì?', exact: true }) with timeout 4000ms
  - waiting for getByRole('textbox', { name: 'Bạn cần tìm gì?', exact: true })
    7 × locator resolved to <input data-v-30f1c22b="" class="search-input" placeholder="Bạn cần tìm gì?"/>
      - unexpected value "visible"
    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler
    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden
    - interception handler has finished, continuing
    4 × locator resolved to <input data-v-30f1c22b="" class="search-input" placeholder="Bạn cần tìm gì?"/>
      - unexpected value "visible"

```

```yaml
- textbox "Bạn cần tìm gì?"
```

# Test source

```ts
  106 |     await pc.search.fill(name);
  107 |     const res = await response;
  108 |     expect(res.status()).toBe(200);
  109 |     await res.finished();
  110 |     await expect(pc.cards.first().getByRole('heading', { level: 3 })).toContainText(name);
  111 |   });
  112 | 
  113 |   test('PC-026: tìm chuỗi không khớp hiển thị trạng thái rỗng và xóa từ khóa khôi phục danh sách', async ({ page }) => {
  114 |     const pc = new BuildPcPage(page);
  115 |     await pc.openGroup('CPU');
  116 |     const waitNoResult = page.waitForResponse(r => {
  117 |       if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
  118 |       const query = r.request().postDataJSON()?.query || '';
  119 |       return query.includes('query ProductBuildPC') && query.includes('zzx_no_product_987654');
  120 |     });
  121 |     await pc.search.fill('zzx_no_product_987654');
  122 |     expect((await waitNoResult).status()).toBe(200);
  123 |     await expect(page.getByText('Không tìm thấy sản phẩm', { exact: true })).toBeVisible();
  124 |     await expect(pc.cards).toHaveCount(0);
  125 | 
  126 |     const waitRestore = page.waitForResponse(r => {
  127 |       if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
  128 |       const query = r.request().postDataJSON()?.query || '';
  129 |       return query.includes('query ProductBuildPC') && !/\bname\s*:/.test(query);
  130 |     });
  131 |     await pc.search.fill('');
  132 |     expect((await waitRestore).status()).toBe(200);
  133 |     await expect(pc.cards.first()).toBeVisible();
  134 |   });
  135 | 
  136 |   test('PC-029: bấm Tải file cấu hình mở trang xem/xuất cấu hình', async ({ page, context }) => {
  137 |     const pc = new BuildPcPage(page);
  138 |     await pc.choose('CPU');
  139 |     const dlBtn = page.getByText('Tải file cấu hình', { exact: true }).first();
  140 |     await expect(dlBtn).toBeVisible();
  141 |     const popupP = context.waitForEvent('page', { timeout: 10000 }).catch(() => null);
  142 |     const dlP = page.waitForEvent('download', { timeout: 10000 }).catch(() => null);
  143 |     await dlBtn.click();
  144 |     const [pop, dl] = await Promise.all([popupP, dlP]);
  145 |     expect(Boolean(pop || dl)).toBe(true);
  146 |     if (pop) await pop.close();
  147 |   });
  148 | 
  149 |   test('PC-030: nhấp đúp không thêm CPU trùng', async ({ page }) => {
  150 |     const pc = new BuildPcPage(page);
  151 |     const cpu = await pc.choose('CPU', { doubleClick: true });
  152 |     await expect(pc.selected).toHaveCount(1);
  153 |     expect((await pc.items())[0].quantity).toBe(1);
  154 |     expect(await pc.total()).toBe(cpu.price);
  155 |   });
  156 | 
  157 |   test('PC-031: tăng/giảm số lượng và hủy xóa tại 1', async ({ page }) => {
  158 |     const pc = new BuildPcPage(page);
  159 |     const cpu = await pc.choose('CPU');
  160 |     await pc.dismissPromotion();
  161 |     await pc.row('CPU').getByRole('button', { name: '+', exact: true }).click();
  162 |     await expect.poll(() => pc.total()).toBe(cpu.price * 2);
  163 |     await pc.row('CPU').getByRole('button', { name: '-', exact: true }).click();
  164 |     await expect.poll(() => pc.total()).toBe(cpu.price);
  165 |     await pc.row('CPU').getByRole('button', { name: '-', exact: true }).click();
  166 |     await expect(page.getByText('Bạn có muốn xoá sản phẩm này ?', { exact: true })).toBeVisible();
  167 |     await page.getByText('Không', { exact: true }).click();
  168 |     expect((await pc.items())[0].quantity).toBe(1);
  169 |     expect(await pc.total()).toBe(cpu.price);
  170 |   });
  171 | 
  172 |   test('PC-032: tải lại trang (F5) vẫn giữ cấu hình đã chọn từ localStorage', async ({ page }) => {
  173 |     const pc = new BuildPcPage(page);
  174 |     const cpu = await pc.choose('CPU');
  175 |     await assertAvailable(page, await page.reload({ waitUntil: 'domcontentloaded' }));
  176 |     await expect(pc.selected).toHaveCount(1);
  177 |     await expect(pc.row('CPU').getByRole('heading', { name: cpu.name, exact: true })).toBeVisible();
  178 |     expect(await pc.total()).toBe(cpu.price);
  179 |   });
  180 | 
  181 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_PC_002 (mất đồng bộ multi-tab khi Reset).
  182 |   test('PC-033: đồng bộ trạng thái cấu hình khi mở hai tab và Reset ở tab A', async ({ page, context }) => {
  183 |     const pcA = new BuildPcPage(page);
  184 |     await pcA.choose('CPU');
  185 |     const pageB = await context.newPage();
  186 |     try {
  187 |       const pcB = new BuildPcPage(pageB);
  188 |       await assertAvailable(pageB, await pageB.goto(BUILD_PC_PATH, { waitUntil: 'domcontentloaded' }));
  189 |       await expect(pageB.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
  190 |       await pcB.dismissPromotion();
  191 |       await expect(pcB.selected).toHaveCount(1);
  192 |       await page.bringToFront();
  193 |       await pcA.reset();
  194 |       await pageB.bringToFront();
  195 |       await expect(pcB.selected).toHaveCount(0, { timeout: 4000 });
  196 |     } finally {
  197 |       await pageB.close();
  198 |     }
  199 |   });
  200 | 
  201 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_PC_003 (Escape không đóng popup chọn linh kiện).
  202 |   test('PC-034: nhấn phím Escape đóng popup chọn linh kiện', async ({ page }) => {
  203 |     const pc = new BuildPcPage(page);
  204 |     await pc.openGroup('CPU');
  205 |     await page.keyboard.press('Escape');
> 206 |     await expect(pc.search).toBeHidden({ timeout: 4000 });
      |                             ^ Error: expect(locator).toBeHidden() failed
  207 |   });
  208 | 
  209 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_PC_004 (nhập khoảng trắng làm rỗng danh sách CPU).
  210 |   test('PC-035: tìm kiếm chỉ chứa khoảng trắng trong popup vẫn giữ danh sách sản phẩm', async ({ page }) => {
  211 |     const pc = new BuildPcPage(page);
  212 |     await pc.openGroup('CPU');
  213 |     await pc.search.fill('     ');
  214 |     await page.waitForTimeout(1800);
  215 |     expect(await pc.cards.count()).toBeGreaterThan(0);
  216 |   });
  217 | 
  218 |   test('PC-036: giao diện Build PC trên màn hình mobile 390x844 không tràn ngang', async ({ browser }) => {
  219 |     const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'vi-VN' });
  220 |     const mPage = await ctx.newPage();
  221 |     try {
  222 |       await assertAvailable(mPage, await mPage.goto(BUILD_PC_PATH, { waitUntil: 'domcontentloaded' }));
  223 |       await expect(mPage.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
  224 |       const metrics = await mPage.evaluate(() => ({
  225 |         scrollW: document.documentElement.scrollWidth,
  226 |         innerW: window.innerWidth,
  227 |       }));
  228 |       expect(metrics.scrollW).toBeLessThanOrEqual(metrics.innerW + 2);
  229 |     } finally {
  230 |       await ctx.close();
  231 |     }
  232 |   });
  233 | 
  234 |   test.skip(
  235 |     'PC-024: hành vi với sản phẩm hết hàng',
  236 |     {
  237 |       annotation: {
  238 |         type: 'skip-reason',
  239 |         description: 'Catalog hiện tại không có SKU hết hàng khả dụng để kiểm chứng trên môi trường online.',
  240 |       },
  241 |     },
  242 |     async () => {}
  243 |   );
  244 |   test.skip(
  245 |     'PC-027: lưu cấu hình đã chọn vào tài khoản',
  246 |     {
  247 |       annotation: {
  248 |         type: 'skip-reason',
  249 |         description: 'UI Build PC hiện hành không có chức năng Lưu cấu hình vào tài khoản.',
  250 |       },
  251 |     },
  252 |     async () => {}
  253 |   );
  254 |   test.skip(
  255 |     'PC-028: mở lại cấu hình đã lưu',
  256 |     {
  257 |       annotation: {
  258 |         type: 'skip-reason',
  259 |         description: 'Phụ thuộc PC-027; UI Build PC hiện hành chưa hỗ trợ quản lý cấu hình đã lưu.',
  260 |       },
  261 |     },
  262 |     async () => {}
  263 |   );
  264 | });
  265 | 
```