# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261114101538-35655. Bắt đầu: 2026-11-14T03:15:39.603Z. Thời gian: 249.31 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 11; có kết quả: 4. Passed: 0; Failed: 3; Skipped: 0; Interrupted: 1.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| cp | PRODUCT_COMPARE_LIST_Add_04 - ba cột độc lập | timedOut | 76.13 |
| cp | PRODUCT_COMPARE_LIST_Limit_01 - thử thêm thứ tư trong khay | timedOut | 62.06 |
| rv | PRODUCT_REVIEW_SUMMARY_View_05 - điểm trải nghiệm | timedOut | 62.77 |
| rv | PRODUCT_REVIEW_LIST_Open_01 - Xem tất cả đánh giá | interrupted | 39.36 |

## Các lỗi quan sát được

### cp: PRODUCT_COMPARE_LIST_Add_04 - ba cột độc lập

```text
[31mTest timeout of 60000ms exceeded.[39m
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoHaveCount[2m([22m[32mexpected[39m[2m)[22m failed

Locator:  locator('.modal.is-active').filter({ has: getByPlaceholder('Nhập tên sản phẩm muốn so sánh') }).locator('.product-item').filter({ has: locator('.product-name').filter({ hasText: /^iPhone 17 Pro 256GB \| Chính hãng$/ }) })
Expected: [32m1[39m
Received: [31m0[39m
Timeout:  8000ms

Call log:
[2m  - Expect "toHaveCount" locator('.modal.is-active').filter({ has: getByPlaceholder('Nhập tên sản phẩm muốn so sánh') }).locator('.product-item').filter({ has: locator('.product-name').filter({ hasText: /^iPhone 17 Pro 256GB \| Chính hãng$/ }) }) with timeout 8000ms[22m
[2m  - waiting for locator('.modal.is-active').filter({ has: getByPlaceholder('Nhập tên sản phẩm muốn so sánh') }).locator('.product-item').filter({ has: locator('.product-name').filter({ hasText: /^iPhone 17 Pro 256GB \| Chính hãng$/ }) })[22m
[2m    5 × locator resolved to 0 elements[22m
[2m      - unexpected value "0"[22m
[2m    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler[22m
[2m    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden[22m
[2m    - interception handler has finished, continuing[22m
[2m    9 × locator resolved to 0 elements[22m
[2m      - unexpected value "0"[22m

```

### cp: PRODUCT_COMPARE_LIST_Limit_01 - thử thêm thứ tư trong khay

```text
[31mTest timeout of 60000ms exceeded.[39m
Error: [2mexpect([22m[31mlocator[39m[2m).not.[22mtoContainText[2m([22m[32mexpected[39m[2m)[22m failed

Locator: locator('button.button__change-province')
Expected pattern: not [32m/Đang tải/[39m
Received string: [31m"    Xem giá tại[39m
[31m    [7mĐang tải[27m...[39m
[31m   "[39m

Call log:
[2m  - Expect "not toContainText" locator('button.button__change-province') with timeout 30000ms[22m
[2m  - waiting for locator('button.button__change-province')[22m
[2m    58 × locator resolved to <button class="navbar__item button__change-province">…</button>[22m
[2m       - unexpected value "    Xem giá tại[22m
[2m    Đang tải...[22m
[2m   "[22m
[2m  - Test timeout of 60000ms exceeded.[22m

```

### rv: PRODUCT_REVIEW_SUMMARY_View_05 - điểm trải nghiệm

```text
[31mTest timeout of 60000ms exceeded.[39m
```

### rv: PRODUCT_REVIEW_LIST_Open_01 - Xem tất cả đánh giá

```text
TimeoutError: page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "https://cellphones.com.vn/iphone-17-256gb.html", waiting until "domcontentloaded"[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
