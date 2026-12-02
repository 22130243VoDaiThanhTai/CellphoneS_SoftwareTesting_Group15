# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Build PC/BuildPC.spec.mjs >> Build PC — Xây dựng và quản lý cấu hình PC >> PC-025: tìm chính xác tên CPU trong popup trả về sản phẩm khớp ở kết quả đầu
- Location: Build PC/BuildPC.spec.mjs:97:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.product-info').filter({ has: locator('.button__select') }).first().getByRole('heading', { level: 3 })
Expected substring: "CPU Intel Core i5 12400F"
Received string:    "CPU Intel Core i9 14900KF (Tray)"
Timeout: 8000ms

Call log:
  - Expect "toContainText" locator('.product-info').filter({ has: locator('.button__select') }).first().getByRole('heading', { level: 3 }) with timeout 8000ms
  - waiting for locator('.product-info').filter({ has: locator('.button__select') }).first().getByRole('heading', { level: 3 })
    19 × locator resolved to <h3>CPU Intel Core i9 14900KF (Tray)</h3>
       - unexpected value "CPU Intel Core i9 14900KF (Tray)"

```

```yaml
- heading "CPU Intel Core i9 14900KF (Tray)" [level=3]
```

# Test source

```ts
  10  |   test('PC-001 PC-002 PC-023: trang và trạng thái rỗng', async ({ page }) => {
  11  |     await new BuildPcPage(page).assertEmpty();
  12  |   });
  13  | 
  14  |   test('PC-003: từ danh mục máy tính tới Build PC', async ({ page }) => {
  15  |     await page.getByRole('link', { name: 'Máy tính để bàn', exact: true }).first().click();
  16  |     await page.getByRole('link', { name: 'Build PC', exact: true }).first().click();
  17  |     await expect(page).toHaveURL(new RegExp(BUILD_PC_PATH.replaceAll('.', '\\.')));
  18  |     await expect(page.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
  19  |   });
  20  | 
  21  |   test('PC-004 PC-005: mở và đóng CPU không chọn', async ({ page }) => {
  22  |     const pc = new BuildPcPage(page);
  23  |     await pc.openGroup('CPU');
  24  |     await expect(pc.cards.first().getByRole('heading', { level: 3 })).toContainText(/CPU/i);
  25  |     await pc.closeGroup();
  26  |     await pc.assertEmpty();
  27  |   });
  28  | 
  29  |   test('PC-006 PC-019: chọn CPU và tổng một linh kiện', async ({ page }) => {
  30  |     const pc = new BuildPcPage(page);
  31  |     const product = await pc.choose('CPU');
  32  |     await expect(pc.selected).toHaveCount(1);
  33  |     expect(await pc.total()).toBe(product.price);
  34  |   });
  35  | 
  36  |   test('PC-007..014: chọn đủ tám nhóm cốt lõi', async ({ page }, testInfo) => {
  37  |     test.setTimeout(150000);
  38  |     const pc = new BuildPcPage(page);
  39  |     const selected = [];
  40  |     for (const group of [
  41  |       'CPU',
  42  |       'Mainboard',
  43  |       'RAM',
  44  |       'Ổ cứng SSD',
  45  |       'Card màn hình',
  46  |       'Nguồn máy tính',
  47  |       'Case máy tính',
  48  |       'Tản nhiệt CPU',
  49  |     ]) {
  50  |       selected.push(await pc.choose(group));
  51  |       await expect(pc.selected).toHaveCount(selected.length);
  52  |       expect((await pc.items()).map(x => x.name)).toEqual(
  53  |         expect.arrayContaining(selected.map(x => x.name))
  54  |       );
  55  |       await pc.assertTotal();
  56  |     }
  57  |     await testInfo.attach('products.json', {
  58  |       body: JSON.stringify(selected, null, 2),
  59  |       contentType: 'application/json',
  60  |     });
  61  |   });
  62  | 
  63  |   test('PC-015 PC-021: thay CPU và tính chênh lệch', async ({ page }) => {
  64  |     const pc = new BuildPcPage(page);
  65  |     const a = await pc.choose('CPU');
  66  |     const ram = await pc.choose('RAM');
  67  |     const previous = await pc.total();
  68  |     const b = await pc.choose('CPU', { exclude: a.name });
  69  |     await expect(pc.selected).toHaveCount(2);
  70  |     await expect(pc.row('RAM').getByRole('heading', { name: ram.name, exact: true })).toBeVisible();
  71  |     expect(await pc.total()).toBe(previous - a.price + b.price);
  72  |   });
  73  | 
  74  |   test('PC-016 PC-017 PC-022: thay/xóa RAM giữ SSD', async ({ page }) => {
  75  |     const pc = new BuildPcPage(page);
  76  |     await pc.choose('CPU');
  77  |     const ramA = await pc.choose('RAM');
  78  |     const ssd = await pc.choose('Ổ cứng SSD');
  79  |     const ramB = await pc.choose('RAM', { exclude: ramA.name });
  80  |     await expect(pc.row('Ổ cứng SSD').getByRole('heading', { name: ssd.name, exact: true })).toBeVisible();
  81  |     await pc.assertTotal();
  82  |     const previous = await pc.total();
  83  |     await pc.remove('RAM');
  84  |     expect(await pc.total()).toBe(previous - ramB.price);
  85  |     await expect(pc.row('Ổ cứng SSD').getByRole('heading', { name: ssd.name, exact: true })).toBeVisible();
  86  |   });
  87  | 
  88  |   test('PC-018 PC-020: ba linh kiện, cộng giá và reset', async ({ page }) => {
  89  |     const pc = new BuildPcPage(page);
  90  |     for (const group of ['CPU', 'RAM', 'Ổ cứng SSD']) await pc.choose(group);
  91  |     await expect(pc.selected).toHaveCount(3);
  92  |     await pc.assertTotal();
  93  |     await pc.reset();
  94  |   });
  95  | 
  96  |   // Acceptance giữ đúng Expected (không hạ tiêu chuẩn để ép Pass): khớp Defect G15_23130216_PC_001.
  97  |   test('PC-025: tìm chính xác tên CPU trong popup trả về sản phẩm khớp ở kết quả đầu', async ({ page }) => {
  98  |     const pc = new BuildPcPage(page);
  99  |     await pc.openGroup('CPU');
  100 |     const name = (await pc.cards.first().getByRole('heading', { level: 3 }).innerText()).trim();
  101 |     const response = page.waitForResponse(r => {
  102 |       if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
  103 |       const query = r.request().postDataJSON()?.query || '';
  104 |       return query.includes('query ProductBuildPC') && query.includes(JSON.stringify(name));
  105 |     });
  106 |     await pc.search.fill(name);
  107 |     const res = await response;
  108 |     expect(res.status()).toBe(200);
  109 |     await res.finished();
> 110 |     await expect(pc.cards.first().getByRole('heading', { level: 3 })).toContainText(name);
      |                                                                       ^ Error: expect(locator).toContainText(expected) failed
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
  206 |     await expect(pc.search).toBeHidden({ timeout: 4000 });
  207 |   });
  208 | 
  209 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_PC_004 (nhập khoảng trắng làm rỗng danh sách CPU).
  210 |   test('PC-035: tìm kiếm chỉ chứa khoảng trắng trong popup vẫn giữ danh sách sản phẩm', async ({ page }) => {
```