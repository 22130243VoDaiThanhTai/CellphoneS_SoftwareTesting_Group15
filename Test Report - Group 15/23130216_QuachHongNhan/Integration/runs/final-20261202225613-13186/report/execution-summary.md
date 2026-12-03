# Kết quả thực thi Final Project — 23130216 Quách Hồng Nhân (Group 15)

Run ID: final-20261202225613-13186. Bắt đầu: 2026-12-02T15:56:14.823Z. Thời gian: 437.55 giây.

**Phạm vi:** Các project Build PC (`pc`), Sforum (`sf`), Store Locator (`st`) được chọn trong lượt này. Không phải Full Suite toàn nhóm.

Test runner nhận diện: 71; có kết quả: 71. Passed: 53; Failed: 15; Skipped: 3; Interrupted: 0.

Đã thực thi (Passed/Failed/timeout): 68; chưa chạy: 0. Tỷ lệ trên case đã thực thi: Passed 77.94%; Failed 22.06%.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pc | PC-001 PC-002 PC-023: trang và trạng thái rỗng | passed | 6.58 |
| pc | PC-003: từ danh mục máy tính tới Build PC | passed | 12.35 |
| pc | PC-004 PC-005: mở và đóng CPU không chọn | passed | 11.02 |
| pc | PC-006 PC-019: chọn CPU và tổng một linh kiện | passed | 10.95 |
| pc | PC-007..014: chọn đủ tám nhóm cốt lõi | passed | 26.76 |
| pc | PC-015 PC-021: thay CPU và tính chênh lệch | passed | 12.17 |
| pc | PC-016 PC-017 PC-022: thay/xóa RAM giữ SSD | passed | 12.53 |
| pc | PC-018 PC-020: ba linh kiện, cộng giá và reset | passed | 6.76 |
| pc | PC-025: tìm chính xác tên CPU trong popup trả về sản phẩm khớp ở kết quả đầu | failed | 14.58 |
| pc | PC-026: tìm chuỗi không khớp hiển thị trạng thái rỗng và xóa từ khóa khôi phục danh sách | passed | 7.75 |
| pc | PC-029: bấm Tải file cấu hình mở trang xem/xuất cấu hình | passed | 14.81 |
| pc | PC-030: nhấp đúp không thêm CPU trùng | passed | 2.57 |
| pc | PC-031: tăng/giảm số lượng và hủy xóa tại 1 | passed | 6.46 |
| pc | PC-032: tải lại trang (F5) vẫn giữ cấu hình đã chọn từ localStorage | passed | 4.20 |
| pc | PC-033: đồng bộ trạng thái cấu hình khi mở hai tab và Reset ở tab A | failed | 13.60 |
| pc | PC-034: nhấn phím Escape đóng popup chọn linh kiện | failed | 7.95 |
| pc | PC-035: tìm kiếm chỉ chứa khoảng trắng trong popup vẫn giữ danh sách sản phẩm | failed | 5.17 |
| pc | PC-036: giao diện Build PC trên màn hình mobile 390x844 không tràn ngang | passed | 3.13 |
| pc | PC-024: hành vi với sản phẩm hết hàng | skipped | 0.00 |
| pc | PC-027: lưu cấu hình đã chọn vào tài khoản | skipped | 0.00 |
| pc | PC-028: mở lại cấu hình đã lưu | skipped | 0.00 |
| sf | SF-001: trang chủ có logo và danh sách bài viết | passed | 0.86 |
| sf | SF-002: tìm iPhone bằng Enter và kiểm tra kết quả liên quan | passed | 1.88 |
| sf | SF-003: từ khóa không tồn tại hiển thị trạng thái rỗng | passed | 1.02 |
| sf | SF-004: mở bài từ kết quả tìm kiếm và đối chiếu tiêu đề, nội dung | passed | 2.17 |
| sf | SF-005: điều hướng danh mục Đánh giá | passed | 1.03 |
| sf | SF-006: logo đưa từ kết quả tìm kiếm về trang chủ Sforum | passed | 1.81 |
| sf | SF-007: mở trực tiếp bài viết từ trang chủ Sforum | passed | 1.90 |
| sf | SF-008: điều hướng danh mục Thủ thuật | passed | 1.56 |
| sf | SF-009: bấm Xem thêm tại trang tìm kiếm tải thêm bài viết không trùng lặp | passed | 2.86 |
| sf | SF-010: tìm kiếm tiếng Việt có dấu và không dấu đều trả về bài viết | passed | 2.67 |
| sf | SF-011: tìm kiếm không phân biệt chữ hoa và chữ thường | passed | 1.03 |
| sf | SF-012: nhấn Enter khi ô tìm kiếm trống giữ nguyên trang chủ | passed | 1.71 |
| sf | SF-013: nhập chuỗi chỉ chứa khoảng trắng và nhấn Enter không điều hướng lỗi | passed | 1.52 |
| sf | SF-014: tìm kiếm từ khóa kỹ thuật chứa ký tự đặc biệt (C#, C++) giữ nguyên từ khóa | failed | 6.10 |
| sf | SF-015: nhập thẻ HTML <b>test</b> vào tìm kiếm không render thẻ HTML (an toàn XSS) | passed | 0.73 |
| sf | SF-016: từ khóa biên tối thiểu 1 ký tự ("a") hoạt động không lỗi | passed | 0.70 |
| sf | SF-017: từ khóa biên vượt dài 300 ký tự vẫn hiển thị tiêu đề và thông báo kết quả rõ ràng | failed | 4.94 |
| sf | SF-018: mở URL bài viết không tồn tại trả về HTTP 404 và trang thông báo rõ ràng | passed | 0.89 |
| sf | SF-019: truy cập trực tiếp /sforum/search không có tham số trả trang không lỗi server | passed | 0.69 |
| sf | SF-020: truy cập /sforum/search?tim_kiem= rỗng phải hiển thị hướng dẫn nhập từ khóa hoặc không hiện tiêu đề cụt | failed | 2.65 |
| sf | SF-021: tải lại trang (F5) tại trang kết quả tìm kiếm vẫn giữ từ khóa và danh sách | passed | 2.07 |
| sf | SF-022: điều hướng Back và Forward giữa chi tiết bài viết và kết quả tìm kiếm | failed | 8.99 |
| sf | SF-023: mở hai tab Sforum độc lập tìm kiếm từ khóa khác nhau không xung đột | passed | 4.25 |
| sf | SF-024: mở Chủ đề hot #Black Friday hiển thị danh sách bài viết tương ứng | failed | 5.28 |
| sf | SF-025: giao diện Sforum trên màn hình mobile 390x844 không tràn ngang | passed | 1.40 |
| st | ST-001: mở trang và đối chiếu số cửa hàng hiển thị | passed | 2.88 |
| st | ST-002: lọc Hồ Chí Minh chỉ hiển thị địa chỉ cùng tỉnh | passed | 4.93 |
| st | ST-003: lọc Hồ Chí Minh + Quận 1 và đối chiếu địa chỉ | failed | 14.31 |
| st | ST-004: đổi tỉnh sang Hà Nội và reset quận về mặc định | passed | 4.79 |
| st | ST-005: cửa hàng bán lẻ đầu tiên có địa chỉ, giờ mở cửa và số điện thoại tel: hợp lệ | passed | 5.20 |
| st | ST-006: liên kết chỉ đường có đích Google Maps hợp lệ | passed | 4.13 |
| st | ST-007: lọc tỉnh miền Trung (Đà Nẵng) hiển thị đúng số lượng và địa chỉ | passed | 4.59 |
| st | ST-008: lọc tỉnh miền Tây (Cần Thơ) hiển thị cửa hàng thuộc Cần Thơ | passed | 4.48 |
| st | ST-009: vùng bản đồ Map4D hiển thị nội dung bản đồ và không treo spinner | passed | 4.00 |
| st | ST-010: mọi cửa hàng hiển thị khu vực Hà Nội đều có đủ liên kết SĐT tel: và Google Maps | failed | 4.79 |
| st | ST-011: không có bản ghi địa chỉ cửa hàng trùng lặp hoàn toàn trong Hồ Chí Minh | passed | 4.66 |
| st | ST-012: chọn lại mặc định "Chọn tỉnh/thành phố" khôi phục danh sách toàn quốc | failed | 27.57 |
| st | ST-013: danh sách tỉnh có đầy đủ dữ liệu (>50 tỉnh/thành) và dropdown quận cập nhật theo tỉnh | passed | 4.00 |
| st | ST-014: nhập từ khóa không tồn tại vào ô tìm kiếm cửa hàng phải lọc rỗng danh sách | failed | 5.86 |
| st | ST-015: nhập chuỗi chứa thẻ HTML <b>test</b> vào ô tìm kiếm cửa hàng không render HTML | passed | 4.44 |
| st | ST-016: nhập chuỗi khoảng trắng vào ô tìm kiếm không gây treo hoặc lộ lỗi backend | passed | 4.20 |
| st | ST-017: nhập ký tự đặc biệt vào ô tìm kiếm không gây crash giao diện | passed | 4.97 |
| st | ST-018: nhập từ khóa biên tối thiểu (1 ký tự) và dài (255 ký tự) không gây lỗi HTTP 500/trắng trang | passed | 6.23 |
| st | ST-019: toàn bộ liên kết số điện thoại tel: hiển thị trên Hồ Chí Minh có định dạng hợp lệ | passed | 4.27 |
| st | ST-020: tải lại trang (F5) sau khi chọn Hồ Chí Minh - Quận 1 vẫn giữ bộ lọc khu vực | failed | 9.86 |
| st | ST-021: điều hướng sang trang chủ rồi Back về Hệ thống cửa hàng vẫn hoạt động bình thường | passed | 6.85 |
| st | ST-022: đổi nhanh liên tiếp 3 tỉnh (Hồ Chí Minh -> Hà Nội -> Đà Nẵng) hiển thị đúng tỉnh cuối | passed | 5.46 |
| st | ST-023: mở hai tab Hệ thống cửa hàng lọc hai tỉnh khác nhau độc lập không xung đột | passed | 8.59 |
| st | ST-024: tải trang Hệ thống cửa hàng không phát sinh lỗi runtime JavaScript chưa bắt | failed | 8.99 |
| st | ST-025: giao diện Hệ thống cửa hàng trên màn hình mobile 390x844 không tràn ngang | passed | 8.81 |

## Các lỗi quan sát được

### pc: PC-025: tìm chính xác tên CPU trong popup trả về sản phẩm khớp ở kết quả đầu

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoContainText[2m([22m[32mexpected[39m[2m)[22m failed

Locator: locator('.product-info').filter({ has: locator('.button__select') }).first().getByRole('heading', { level: 3 })
Expected substring: [32m"CPU Intel Core i[7m5[27m 1[7m2400F[27m"[39m
Received string:    [31m"CPU Intel Core i[7m9[27m 1[7m4900KF (Tray)[27m"[39m
Timeout: 8000ms

Call log:
[2m  - Expect "toContainText" locator('.product-info').filter({ has: locator('.button__select') }).first().getByRole('heading', { level: 3 }) with timeout 8000ms[22m
[2m  - waiting for locator('.product-info').filter({ has: locator('.button__select') }).first().getByRole('heading', { level: 3 })[22m
[2m    19 × locator resolved to <h3>CPU Intel Core i9 14900KF (Tray)</h3>[22m
[2m       - unexpected value "CPU Intel Core i9 14900KF (Tray)"[22m

```

### pc: PC-033: đồng bộ trạng thái cấu hình khi mở hai tab và Reset ở tab A

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoHaveCount[2m([22m[32mexpected[39m[2m)[22m failed

Locator:  locator('.build-component-complete')
Expected: [32m0[39m
Received: [31m1[39m
Timeout:  4000ms

Call log:
[2m  - Expect "toHaveCount" locator('.build-component-complete') with timeout 4000ms[22m
[2m  - waiting for locator('.build-component-complete')[22m
[2m    11 × locator resolved to 1 element[22m
[2m       - unexpected value "1"[22m

```

### pc: PC-034: nhấn phím Escape đóng popup chọn linh kiện

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeHidden[2m([22m[2m)[22m failed

Locator:  getByRole('textbox', { name: 'Bạn cần tìm gì?', exact: true })
Expected: hidden
Received: visible
Timeout:  4000ms

Call log:
[2m  - Expect "toBeHidden" getByRole('textbox', { name: 'Bạn cần tìm gì?', exact: true }) with timeout 4000ms[22m
[2m  - waiting for getByRole('textbox', { name: 'Bạn cần tìm gì?', exact: true })[22m
[2m    7 × locator resolved to <input data-v-30f1c22b="" class="search-input" placeholder="Bạn cần tìm gì?"/>[22m
[2m      - unexpected value "visible"[22m
[2m    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler[22m
[2m    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden[22m
[2m    - interception handler has finished, continuing[22m
[2m    4 × locator resolved to <input data-v-30f1c22b="" class="search-input" placeholder="Bạn cần tìm gì?"/>[22m
[2m      - unexpected value "visible"[22m

```

### pc: PC-035: tìm kiếm chỉ chứa khoảng trắng trong popup vẫn giữ danh sách sản phẩm

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoBeGreaterThan[2m([22m[32mexpected[39m[2m)[22m

Expected: > [32m0[39m
Received:   [31m0[39m
```

### sf: SF-014: tìm kiếm từ khóa kỹ thuật chứa ký tự đặc biệt (C#, C++) giữ nguyên từ khóa

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoContainText[2m([22m[32mexpected[39m[2m)[22m failed

Locator: locator('h1')
Expected substring: [32m"C++"[39m
Received string:    [31m"Bạn đang tìm kiếm: C"[39m
Timeout: 4000ms

Call log:
[2m  - Expect "toContainText" locator('h1') with timeout 4000ms[22m
[2m  - waiting for locator('h1')[22m
[2m    12 × locator resolved to <h1 class="my-[20px] text-lg font-[500] w600:text-xl">…</h1>[22m
[2m       - unexpected value "Bạn đang tìm kiếm: C"[22m

```

### sf: SF-017: từ khóa biên vượt dài 300 ký tự vẫn hiển thị tiêu đề và thông báo kết quả rõ ràng

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoContainText[2m([22m[32mexpected[39m[2m)[22m failed

Locator: locator('h1').first()
Expected pattern: [32m/Bạn đang tìm kiếm/i[39m
Timeout: 4000ms
Error: element(s) not found

Call log:
[2m  - Expect "toContainText" locator('h1').first() with timeout 4000ms[22m
[2m  - waiting for locator('h1').first()[22m

```

### sf: SF-020: truy cập /sforum/search?tim_kiem= rỗng phải hiển thị hướng dẫn nhập từ khóa hoặc không hiện tiêu đề cụt

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoBe[2m([22m[32mexpected[39m[2m) // Object.is equality[22m

Expected: [32mfalse[39m
Received: [31mtrue[39m
```

### sf: SF-022: điều hướng Back và Forward giữa chi tiết bài viết và kết quả tìm kiếm

```text
Error: [2mexpect([22m[31mpage[39m[2m).[22mtoHaveURL[2m([22m[32mexpected[39m[2m)[22m failed

Expected pattern: [32m/\/sforum\/search\?tim_kiem=/i[39m
Received string:  [31m"https://cellphones.com.vn/sforum"[39m
Timeout: 8000ms

Call log:
[2m  - Expect "toHaveURL" with timeout 8000ms[22m
[2m    19 × locator resolved to <html lang="vi">…</html>[22m
[2m       - unexpected value "https://cellphones.com.vn/sforum"[22m

```

### sf: SF-024: mở Chủ đề hot #Black Friday hiển thị danh sách bài viết tương ứng

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeHidden[2m([22m[2m)[22m failed

Locator:  getByText('Không có bài viết nào.', { exact: true })
Expected: hidden
Received: visible
Timeout:  4000ms

Call log:
[2m  - Expect "toBeHidden" getByText('Không có bài viết nào.', { exact: true }) with timeout 4000ms[22m
[2m  - waiting for getByText('Không có bài viết nào.', { exact: true })[22m
[2m    12 × locator resolved to <span class="text-sm font-[500] text-textGray w600:text-base">Không có bài viết nào.</span>[22m
[2m       - unexpected value "visible"[22m

```

### st: ST-003: lọc Hồ Chí Minh + Quận 1 và đối chiếu địa chỉ

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoBe[2m([22m[32mexpected[39m[2m) // Object.is equality[22m

Expected: [32mtrue[39m
Received: [31mfalse[39m

Call Log:
- Timeout 8000ms exceeded while waiting on the predicate
```

### st: ST-010: mọi cửa hàng hiển thị khu vực Hà Nội đều có đủ liên kết SĐT tel: và Google Maps

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoEqual[2m([22m[32mexpected[39m[2m) // deep equality[22m

[32m- Expected  -  1[39m
[31m+ Received  + 12[39m

[32m- Array [][39m
[31m+ Array [[39m
[31m+   Object {[39m
[31m+     "addr": "CellphoneS Kho tổng Hà Nội",[39m
[31m+     "map": "",[39m
[31m+     "tel": "",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "addr": "CellphoneS Kho giao hàng Online",[39m
[31m+     "map": "",[39m
[31m+     "tel": "",[39m
[31m+   },[39m
[31m+ ][39m
```

### st: ST-012: chọn lại mặc định "Chọn tỉnh/thành phố" khôi phục danh sách toàn quốc

```text
TimeoutError: locator.selectOption: Timeout 20000ms exceeded.
Call log:
[2m  - waiting for locator('select.button__search-province')[22m
[2m    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler[22m
[2m    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden[22m
[2m    - interception handler has finished, continuing[22m
[2m    - locator resolved to <select id="boxSearchProvince" class="button__search-province">…</select>[22m
[2m  - attempting select option action[22m
[2m    2 × waiting for element to be visible and enabled[22m
[2m      - option being selected is not enabled[22m
[2m    - retrying select option action[22m
[2m    - waiting 20ms[22m
[2m    2 × waiting for element to be visible and enabled[22m
[2m      - option being selected is not enabled[22m
[2m    - retrying select option action[22m
[2m      - waiting 100ms[22m
[2m    38 × waiting for element to be visible and enabled[22m
[2m       - option being selected is not enabled[22m
[2m     - retrying select option action[22m
[2m       - waiting 500ms[22m

```

### st: ST-014: nhập từ khóa không tồn tại vào ô tìm kiếm cửa hàng phải lọc rỗng danh sách

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoBeLessThan[2m([22m[32mexpected[39m[2m)[22m

Expected: < [32m51[39m
Received:   [31m51[39m
```

### st: ST-020: tải lại trang (F5) sau khi chọn Hồ Chí Minh - Quận 1 vẫn giữ bộ lọc khu vực

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoBe[2m([22m[32mexpected[39m[2m) // Object.is equality[22m

Expected: [32m5[39m
Received: [31m186[39m
```

### st: ST-024: tải trang Hệ thống cửa hàng không phát sinh lỗi runtime JavaScript chưa bắt

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoEqual[2m([22m[32mexpected[39m[2m) // deep equality[22m

[32m- Expected  - 1[39m
[31m+ Received  + 3[39m

[32m- Array [][39m
[31m+ Array [[39m
[31m+   "Uncaught TypeError: Cannot read properties of null (reading 'clientWidth')",[39m
[31m+ ][39m
```

Các lỗi trên là quan sát từ runner/assertion; cần phân loại lỗi script, môi trường hay defect sản phẩm trước khi kết luận.
