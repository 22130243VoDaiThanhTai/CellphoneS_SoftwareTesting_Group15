# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261114094331-17023. Bắt đầu: 2026-11-14T02:43:32.857Z. Thời gian: 1803.17 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 68; có kết quả: 68. Passed: 54; Failed: 10; Skipped: 4; Interrupted: 0.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| cp | PRODUCT_COMPARE_PAGE_Open_01 - mở bảng một sản phẩm | passed | 21.88 |
| cp | PRODUCT_COMPARE_LIST_Add_01 - thêm từ PDP | passed | 35.31 |
| cp | PRODUCT_COMPARE_SEARCH_Open_01 - mở hộp tìm | passed | 19.18 |
| cp | PRODUCT_COMPARE_SEARCH_Search_01 - tìm iPhone 17 | passed | 23.82 |
| cp | PRODUCT_COMPARE_LIST_Add_02 - thêm cùng hãng | passed | 25.96 |
| cp | PRODUCT_COMPARE_LIST_Add_03 - thêm khác hãng | passed | 30.14 |
| cp | PRODUCT_COMPARE_LIST_Add_04 - ba cột độc lập | failed | 34.61 |
| cp | PRODUCT_COMPARE_LIST_Limit_01 - thử thêm thứ tư trong khay | failed | 39.88 |
| cp | PRODUCT_COMPARE_LIST_Duplicate_01 - thêm lại cùng PDP | passed | 33.63 |
| cp | PRODUCT_COMPARE_LIST_Remove_01 - bỏ cột thứ hai | passed | 29.44 |
| cp | PRODUCT_COMPARE_LIST_Remove_02 - bỏ cột cuối | passed | 22.95 |
| cp | PRODUCT_COMPARE_LIST_Replace_01 - thêm lại ô đã bỏ | passed | 27.27 |
| cp | PRODUCT_COMPARE_SPECS_View_01 - tên hàng cơ bản | passed | 13.99 |
| cp | PRODUCT_COMPARE_SPECS_View_02 - dung lượng 256 GB | passed | 16.81 |
| cp | PRODUCT_COMPARE_SPECS_View_03 - giá trị cùng hàng Chipset | passed | 19.34 |
| cp | PRODUCT_COMPARE_SPECS_Open_01 - mở cấu hình chi tiết | passed | 15.17 |
| cp | PRODUCT_COMPARE_SEARCH_Search_02 - từ khóa không tồn tại | passed | 13.88 |
| cp | PRODUCT_COMPARE_SEARCH_Clear_01 - xóa từ khóa | passed | 19.36 |
| cp | PRODUCT_COMPARE_SEARCH_Input_01 - ba dấu cách | passed | 21.03 |
| cp | PRODUCT_COMPARE_SEARCH_Input_02 - ký tự đặc biệt | passed | 14.13 |
| cp | PRODUCT_COMPARE_SEARCH_Input_03 - tiếng Việt có dấu | passed | 27.38 |
| cp | PRODUCT_COMPARE_PAGE_Reload_01 - reload theo URL | passed | 16.76 |
| cp | PRODUCT_COMPARE_PAGE_Open_02 - tab mới từ URL | passed | 14.45 |
| cp | PRODUCT_COMPARE_PAGE_View_01 - chỉ kiểm tra href Mua ngay | passed | 18.70 |
| cp | PRODUCT_COMPARE_PAGE_Responsive_01 - viewport 390x844 | passed | 16.84 |
| rv | PRODUCT_REVIEW_SUMMARY_View_01 - tiêu đề khu vực | passed | 34.98 |
| rv | PRODUCT_REVIEW_SUMMARY_View_02 - điểm trung bình | passed | 34.66 |
| rv | PRODUCT_REVIEW_SUMMARY_View_03 - tổng lượt hiện tại | passed | 29.20 |
| rv | PRODUCT_REVIEW_SUMMARY_View_04 - phân bố năm sao | passed | 36.62 |
| rv | PRODUCT_REVIEW_SUMMARY_View_05 - điểm trải nghiệm | failed | 46.10 |
| rv | PRODUCT_REVIEW_FILTER_Select_01 - lọc 5 sao | passed | 42.69 |
| rv | PRODUCT_REVIEW_FILTER_Select_02 - nhánh rỗng 4 sao | passed | 58.55 |
| rv | PRODUCT_REVIEW_FILTER_Select_03 - nhánh rỗng 3 sao | passed | 36.74 |
| rv | PRODUCT_REVIEW_FILTER_Select_04 - nhánh rỗng 2 sao | passed | 27.06 |
| rv | PRODUCT_REVIEW_FILTER_Select_05 - nhánh rỗng 1 sao | passed | 28.41 |
| rv | PRODUCT_REVIEW_FILTER_Clear_01 - Tất cả sau 4 sao | passed | 39.59 |
| rv | PRODUCT_REVIEW_FILTER_Select_06 - Có hình ảnh nhánh rỗng | passed | 32.49 |
| rv | PRODUCT_REVIEW_FILTER_Select_07 - Đã mua hàng | passed | 36.55 |
| rv | PRODUCT_REVIEW_LIST_Open_01 - Xem tất cả đánh giá | timedOut | 69.01 |
| rv | PRODUCT_REVIEW_CONTENT_Validate_01 - Nội dung ngắn hơn hướng dẫn tối thiểu | skipped | 0.00 |
| rv | PRODUCT_REVIEW_CONTENT_Limit_01 - Nhập nội dung dài 1000 ký tự | skipped | 0.00 |
| rv | PRODUCT_REVIEW_CONTENT_Validate_02 - Nội dung chỉ có 15 dấu cách | skipped | 0.00 |
| pd | PRODUCT_DETAIL_INFO_Open_01 - mở URL sản phẩm cố định | timedOut | 30.81 |
| pd | PRODUCT_DETAIL_INFO_View_01 - hiển thị tên, giá, ảnh và thông số | passed | 20.86 |
| pd | PRODUCT_DETAIL_INFO_View_02 - giá bán và giá gốc đang hiển thị | passed | 27.65 |
| pd | PRODUCT_DETAIL_INFO_View_03 - không có nhãn phần trăm giảm cạnh giá | passed | 14.07 |
| pd | PRODUCT_DETAIL_VARIANT_Select_01 - chọn 256GB | passed | 10.16 |
| pd | PRODUCT_DETAIL_VARIANT_Select_02 - chọn 512GB | passed | 12.00 |
| pd | PRODUCT_DETAIL_VARIANT_Switch_01 - chuyển 512GB rồi về 256GB | passed | 16.77 |
| pd | PRODUCT_DETAIL_VARIANT_Open_01 - mở trực tiếp URL 512GB | passed | 15.93 |
| pd | PRODUCT_DETAIL_COLOR_Select_01 - chọn lần lượt các màu đang hiển thị | passed | 29.48 |
| pd | PRODUCT_DETAIL_COLOR_Select_02 - chọn Xanh Lá Xô Thơm và kiểm tra ảnh | failed | 48.92 |
| pd | PRODUCT_DETAIL_VARIANT_Switch_02 - giữ màu Tím khi đổi sang 512GB | passed | 23.25 |
| pd | PRODUCT_DETAIL_GALLERY_Select_01 - chọn ảnh thu nhỏ | failed | 23.03 |
| pd | PRODUCT_DETAIL_GALLERY_Navigate_01 - chuyển ảnh bằng Next | timedOut | 35.34 |
| pd | PRODUCT_DETAIL_GALLERY_Navigate_02 - Previous tại slide đầu | passed | 25.88 |
| pd | PRODUCT_DETAIL_GALLERY_Open_01 - mở ảnh lớn, Escape và đóng hộp thoại video | passed | 19.77 |
| pd | PRODUCT_DETAIL_INFO_View_04 - hiển thị khối Khuyến mãi đi kèm | passed | 45.50 |
| pd | PRODUCT_DETAIL_INFO_Open_02 - mở phần mô tả sản phẩm | passed | 45.31 |
| pd | PRODUCT_DETAIL_SPECS_View_01 - hiển thị các hàng thông số | passed | 28.53 |
| pd | PRODUCT_DETAIL_SPECS_Open_01 - mở bảng thông số mở rộng | passed | 24.72 |
| pd | PRODUCT_DETAIL_SPECS_Switch_01 - chuyển nhóm Màn hình | timedOut | 37.91 |
| pd | PRODUCT_DETAIL_COLOR_Switch_01 - đổi giữa hai màu | passed | 31.27 |
| pd | PRODUCT_DETAIL_ERROR_Open_01 - URL không tồn tại | passed | 13.17 |
| pd | PRODUCT_DETAIL_ERROR_Security_01 - URL chứa payload script | skipped | 0.00 |
| pd | PRODUCT_DETAIL_COMPAT_Reload_01 - tải lại vẫn giữ màu và URL | passed | 14.95 |
| pd | PRODUCT_DETAIL_COMPAT_Navigate_01 - Back rồi Forward | passed | 18.86 |
| pd | PRODUCT_DETAIL_COMPAT_View_01 - hiển thị ở viewport 390x844 | timedOut | 31.45 |

## Các lỗi quan sát được

### cp: PRODUCT_COMPARE_LIST_Add_04 - ba cột độc lập

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator: locator('.modal.is-active').filter({ has: getByPlaceholder('Nhập tên sản phẩm muốn so sánh') })
Expected: visible
Timeout: 8000ms
Error: element(s) not found

Call log:
[2m  - Expect "toBeVisible" locator('.modal.is-active').filter({ has: getByPlaceholder('Nhập tên sản phẩm muốn so sánh') }) with timeout 8000ms[22m
[2m  - waiting for locator('.modal.is-active').filter({ has: getByPlaceholder('Nhập tên sản phẩm muốn so sánh') })[22m
[2m    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler[22m
[2m    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden[22m
[2m    - interception handler has finished, continuing[22m

```

### cp: PRODUCT_COMPARE_LIST_Limit_01 - thử thêm thứ tư trong khay

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator: locator('.popup-select-product.show #select-product-to-compare')
Expected: visible
Timeout: 8000ms
Error: element(s) not found

Call log:
[2m  - Expect "toBeVisible" locator('.popup-select-product.show #select-product-to-compare') with timeout 8000ms[22m
[2m  - waiting for locator('.popup-select-product.show #select-product-to-compare')[22m
[2m    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler[22m
[2m    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden[22m
[2m    - interception handler has finished, continuing[22m

```

### rv: PRODUCT_REVIEW_SUMMARY_View_05 - điểm trải nghiệm

```text
Error: [2mexpect([22m[31mlocator[39m[2m).not.[22mtoContainText[2m([22m[32mexpected[39m[2m)[22m failed

Locator: locator('button.button__change-province')
Expected pattern: not [32m/Đang tải/[39m
Received string: [31m"    Xem giá tại[39m
[31m    [7mĐang tải[27m...[39m
[31m   "[39m
Timeout: 30000ms

Call log:
[2m  - Expect "not toContainText" locator('button.button__change-province') with timeout 30000ms[22m
[2m  - waiting for locator('button.button__change-province')[22m
[2m    58 × locator resolved to <button class="navbar__item button__change-province">…</button>[22m
[2m       - unexpected value "    Xem giá tại[22m
[2m    Đang tải...[22m
[2m   "[22m

```

### rv: PRODUCT_REVIEW_LIST_Open_01 - Xem tất cả đánh giá

```text
[31mTest timeout of 60000ms exceeded.[39m
```

### pd: PRODUCT_DETAIL_INFO_Open_01 - mở URL sản phẩm cố định

```text
[31mTest timeout of 30000ms exceeded.[39m
TimeoutError: page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "https://cellphones.com.vn/iphone-17-256gb.html", waiting until "domcontentloaded"[22m

```

### pd: PRODUCT_DETAIL_COLOR_Select_02 - chọn Xanh Lá Xô Thơm và kiểm tra ảnh

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('.gallery-product-detail .gallery-top .swiper-slide-active a.spotlight img')
Expected: visible
Received: hidden
Timeout:  15000ms

Call log:
[2m  - Expect "toBeVisible" locator('.gallery-product-detail .gallery-top .swiper-slide-active a.spotlight img') with timeout 15000ms[22m
[2m  - waiting for locator('.gallery-product-detail .gallery-top .swiper-slide-active a.spotlight img')[22m
[2m    - locator resolved to <img alt="Xanh Lá Xô Thơm" title="Xanh Lá Xô Thơm" src="https://cdn2.cellphones.com.vn/358x/media/catalog/product/i/p/iphone_17_sage_pdp_image_position_1_sage_color__vn-vi_1.jpg"/>[22m
[2m    - unexpected value "hidden"[22m

```

### pd: PRODUCT_DETAIL_GALLERY_Select_01 - chọn ảnh thu nhỏ

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('#spotlight .spl-pane').nth(1).locator('img')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('#spotlight .spl-pane').nth(1).locator('img') with timeout 8000ms[22m
[2m  - waiting for locator('#spotlight .spl-pane').nth(1).locator('img')[22m
[2m    18 × locator resolved to <img src="https://cdn2.cellphones.com.vn/x/media/catalog/product/i/p/iphone-17-256gb.jpg"/>[22m
[2m       - unexpected value "hidden"[22m

```

### pd: PRODUCT_DETAIL_GALLERY_Navigate_01 - chuyển ảnh bằng Next

```text
[31mTest timeout of 30000ms exceeded.[39m
TimeoutError: page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "https://cellphones.com.vn/iphone-17-512gb.html", waiting until "domcontentloaded"[22m

```

### pd: PRODUCT_DETAIL_SPECS_Switch_01 - chuyển nhóm Màn hình

```text
[31mTest timeout of 30000ms exceeded.[39m
```

### pd: PRODUCT_DETAIL_COMPAT_View_01 - hiển thị ở viewport 390x844

```text
[31mTest timeout of 30000ms exceeded.[39m
Error: locator.scrollIntoViewIfNeeded: Test timeout of 30000ms exceeded.
Call log:
[2m  - waiting for locator('.box-product-promotion')[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
