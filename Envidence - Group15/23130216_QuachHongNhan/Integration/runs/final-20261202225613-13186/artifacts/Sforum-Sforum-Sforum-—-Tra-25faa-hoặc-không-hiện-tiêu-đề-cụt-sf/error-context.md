# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sforum/Sforum.spec.cjs >> Sforum — Trang tin tức công nghệ >> SF-020: truy cập /sforum/search?tim_kiem= rỗng phải hiển thị hướng dẫn nhập từ khóa hoặc không hiện tiêu đề cụt
- Location: Sforum/Sforum.spec.cjs:182:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - banner [ref=f1e2]:
    - navigation [ref=f1e3]:
      - link [ref=f1e5] [cursor=pointer]:
        - /url: /sforum
        - img "logo sforum" [ref=f1e6]
      - generic [ref=f1e9]:
        - img [ref=f1e10] [cursor=pointer]
        - textbox "Tìm kiếm" [ref=f1e12]
      - generic [ref=f1e13]: Đăng nhập
  - main [ref=f1e18]:
    - generic [ref=f1e21]:
      - generic [ref=f1e24]:
        - generic [ref=f1e25]: ‌
        - generic [ref=f1e28]: ‌
      - generic [ref=f1e33]:
        - generic [ref=f1e34]: ‌
        - generic [ref=f1e37]: ‌
      - generic [ref=f1e42]:
        - generic [ref=f1e43]: ‌
        - generic [ref=f1e46]: ‌
      - generic [ref=f1e51]:
        - generic [ref=f1e52]: ‌
        - generic [ref=f1e55]: ‌
      - generic [ref=f1e60]:
        - generic [ref=f1e61]: ‌
        - generic [ref=f1e64]: ‌
      - generic [ref=f1e69]:
        - generic [ref=f1e70]: ‌
        - generic [ref=f1e73]: ‌
      - generic [ref=f1e78]:
        - generic [ref=f1e79]: ‌
        - generic [ref=f1e82]: ‌
      - generic [ref=f1e87]:
        - generic [ref=f1e88]: ‌
        - generic [ref=f1e91]: ‌
      - generic [ref=f1e96]:
        - generic [ref=f1e97]: ‌
        - generic [ref=f1e100]: ‌
      - generic [ref=f1e105]:
        - generic [ref=f1e106]: ‌
        - generic [ref=f1e109]: ‌
    - main [ref=f1e113]:
      - generic [ref=f1e114]:
        - generic [ref=f1e116]:
          - link "Trang chủ" [ref=f1e117] [cursor=pointer]:
            - /url: /sforum
          - generic [ref=f1e126]: "Tìm kiếm :"
        - heading "Bạn đang tìm kiếm:" [level=1] [ref=f1e127]:
          - text: "Bạn đang tìm kiếm:"
          - strong
        - generic [ref=f1e129]:
          - generic [ref=f1e130]:
            - generic [ref=f1e131]:
              - generic [ref=f1e132]: ‌
              - generic [ref=f1e135]:
                - generic [ref=f1e138]:
                  - generic [ref=f1e139]: ‌
                  - generic [ref=f1e140]: ‌
                - generic [ref=f1e141]: ‌
            - generic [ref=f1e145]:
              - generic [ref=f1e146]: ‌
              - generic [ref=f1e149]:
                - generic [ref=f1e152]:
                  - generic [ref=f1e153]: ‌
                  - generic [ref=f1e154]: ‌
                - generic [ref=f1e155]: ‌
            - generic [ref=f1e159]:
              - generic [ref=f1e160]: ‌
              - generic [ref=f1e163]:
                - generic [ref=f1e166]:
                  - generic [ref=f1e167]: ‌
                  - generic [ref=f1e168]: ‌
                - generic [ref=f1e169]: ‌
            - generic [ref=f1e173]:
              - generic [ref=f1e174]: ‌
              - generic [ref=f1e177]:
                - generic [ref=f1e180]:
                  - generic [ref=f1e181]: ‌
                  - generic [ref=f1e182]: ‌
                - generic [ref=f1e183]: ‌
            - generic [ref=f1e187]:
              - generic [ref=f1e188]: ‌
              - generic [ref=f1e191]:
                - generic [ref=f1e194]:
                  - generic [ref=f1e195]: ‌
                  - generic [ref=f1e196]: ‌
                - generic [ref=f1e197]: ‌
            - generic [ref=f1e201]:
              - generic [ref=f1e202]: ‌
              - generic [ref=f1e205]:
                - generic [ref=f1e208]:
                  - generic [ref=f1e209]: ‌
                  - generic [ref=f1e210]: ‌
                - generic [ref=f1e211]: ‌
          - button [disabled] [ref=f1e216]:
            - img "loading" [ref=f1e217]
  - contentinfo [ref=f1e220]:
    - generic [ref=f1e222]:
      - generic [ref=f1e223]:
        - link [ref=f1e224] [cursor=pointer]:
          - /url: /sforum
          - img "logo sforum" [ref=f1e225]
        - paragraph [ref=f1e226]: KẾT NỐI VỚI SFORUM
        - generic [ref=f1e227]:
          - link [ref=f1e228] [cursor=pointer]:
            - /url: https://www.facebook.com/SforumTech
            - img "sforum facebook logo" [ref=f1e229]
          - link [ref=f1e230] [cursor=pointer]:
            - /url: https://www.facebook.com/groups/sforum28
            - img "sforum facebook group logo" [ref=f1e231]
          - link [ref=f1e232] [cursor=pointer]:
            - /url: https://www.tiktok.com/@sforum.vn
            - img "sforum tiktok logo" [ref=f1e233]
          - link [ref=f1e234] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCjxjHD44GP4EZWgLyV-NnWg
            - img "sforum youtube logo" [ref=f1e235]
      - generic [ref=f1e236]:
        - paragraph [ref=f1e237]: Giới thiệu công ty
        - link "Giới thiệu Sforum" [ref=f1e238] [cursor=pointer]:
          - /url: /sforum/gioi-thieu
        - link "Chính sách bảo mật thông tin người sử dụng" [ref=f1e239] [cursor=pointer]:
          - /url: /sforum/chinh-sach-bao-mat-thong-tin-nguoi-su-dung
        - link "Thỏa thuận cung cấp và sử dụng dịch vụ" [ref=f1e240] [cursor=pointer]:
          - /url: /sforum/thoa-thuan-cung-cap-va-su-dung-dich-vu
        - link "Liên hệ" [ref=f1e241] [cursor=pointer]:
          - /url: /sforum/gioi-thieu#contact
      - generic [ref=f1e242]:
        - paragraph [ref=f1e243]: WEBSITE THÀNH VIÊN
        - generic [ref=f1e244]:
          - generic [ref=f1e245]:
            - paragraph [ref=f1e246]: Hệ thống bán lẻ di động toàn quốc.
            - link [ref=f1e247] [cursor=pointer]:
              - /url: https://cellphones.com.vn/
              - img "cellphones logo" [ref=f1e248]
          - generic [ref=f1e249]:
            - paragraph [ref=f1e250]: Hệ thống bảo hành sửa chữa Điện thoại - Máy tính.
            - link [ref=f1e251] [cursor=pointer]:
              - /url: https://dienthoaivui.com.vn/
              - img "dienthoaivui logo" [ref=f1e252]
          - generic [ref=f1e253]:
            - paragraph [ref=f1e254]: Kênh thông tin giải trí công nghệ cho giới trẻ
            - link [ref=f1e255] [cursor=pointer]:
              - /url: https://schannel.vn/
              - img "shannel logo" [ref=f1e256]
          - generic [ref=f1e257]:
            - paragraph [ref=f1e258]: Trung tâm bảo hành uỷ quyền Apple
            - link [ref=f1e259] [cursor=pointer]:
              - /url: https://cares.vn/
              - img "cares logo" [ref=f1e260]
    - generic [ref=f1e262]:
      - paragraph [ref=f1e263]: "© Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 do sở KH & ĐT TP. HCM cấp ngày 02/03/2020 - Giấy phép thiết lập MXH số 497/GP-BTTTT do Bộ Thông tin và Truyền thông cấp ngày 17/7/2021 - Địa chỉ: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh - Điện thoại: 028.7108.9666."
      - paragraph [ref=f1e264]: Bản quyền nội dung thuộc về Sforum (hoặc Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC). Không được sao chép khi chưa được chấp thuận bằng văn bản.
    - link [ref=f1e266] [cursor=pointer]:
      - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&refurl=https://cellphones.com.vn/sforum/
      - img "DMCA Protected Status" [ref=f1e267]
  - generic [ref=f1e268]:
    - generic [ref=f1e269] [cursor=pointer]
    - generic [ref=f1e272]:
      - generic [ref=f1e273]: Sforum App
      - paragraph [ref=f1e274]: Mời bạn cài app Sforum để truy cập nhanh hơn, cập nhật tin công nghệ mới nhất!
    - button "Cài đặt" [ref=f1e275] [cursor=pointer]
  - generic [ref=f1e277]:
    - generic [ref=f1e278]:
      - img "Cookie Icon" [ref=f1e279]
      - generic [ref=f1e280]: Cookie & trải nghiệm CellphoneS
    - paragraph [ref=f1e282]: Cookies được sử dụng nhằm ghi nhận các thiết lập cần thiết để website hoạt động ổn định và hỗ trợ trải nghiệm mua sắm thuận tiện hơn.
    - generic [ref=f1e283]:
      - generic [ref=f1e284]: Danh sách Cookies
      - paragraph [ref=f1e285]: Việc từ chối một số loại cookie sẽ có thể ảnh hưởng đến hoạt động của một số chức năng trên website
    - generic [ref=f1e286]:
      - generic [ref=f1e287]:
        - generic [ref=f1e288]: Ghi nhớ cài đặt và tùy chọn cá nhân
        - switch [checked] [ref=f1e289] [cursor=pointer]
      - generic [ref=f1e291]:
        - generic [ref=f1e292]: Nâng cao chất lượng dịch vụ và cá nhân hóa trải nghiệm
        - switch [checked] [ref=f1e293] [cursor=pointer]
      - generic [ref=f1e295]:
        - generic [ref=f1e296]: Cung cấp thông tin sản phẩm, dịch vụ, khuyến mại và quảng cáo phù hợp với sở thích của bạn
        - switch [checked] [ref=f1e297] [cursor=pointer]
    - paragraph [ref=f1e299]:
      - text: Tìm hiểu thêm tại
      - link "Chính sách thu thập và xử lý dữ liệu cá nhân" [ref=f1e300] [cursor=pointer]:
        - /url: https://cellphones.com.vn/tos?part=privacy-policy
      - text: .
    - generic [ref=f1e301]:
      - button "Từ chối" [ref=f1e302] [cursor=pointer]
      - button "Xác nhận tất cả" [ref=f1e303] [cursor=pointer]
  - alert [ref=f1e304]
```

# Test source

```ts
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
  165 |       await expect(page.locator('h1').first()).toContainText(/Bạn đang tìm kiếm/i, { timeout: 4000 });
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
> 189 |     expect(h1 === 'Bạn đang tìm kiếm:' && articleCount === 0 && promptCount === 0).toBe(false);
      |                                                                                    ^ Error: expect(received).toBe(expected) // Object.is equality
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