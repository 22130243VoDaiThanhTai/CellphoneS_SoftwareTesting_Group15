# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261116084346-11951. Bắt đầu: 2026-11-16T01:43:47.077Z. Thời gian: 64.02 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 4; có kết quả: 4. Passed: 3; Failed: 1; Skipped: 0; Interrupted: 0.

Đã thực thi (Passed/Failed/timeout): 4; chưa có kết quả: 0. Tỷ lệ trên case đã thực thi: Passed 75%; Failed 25%. Skipped/Interrupted/chưa chạy không nằm trong mẫu số.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pd | PRODUCT_DETAIL_INFO_Open_01 - mở URL sản phẩm cố định | passed | 14.22 |
| pd | PRODUCT_DETAIL_GALLERY_Navigate_01 - chuyển ảnh bằng Next | failed | 26.70 |
| pd | PRODUCT_DETAIL_SPECS_Switch_01 - chuyển nhóm Màn hình | passed | 9.19 |
| pd | PRODUCT_DETAIL_COMPAT_View_01 - hiển thị ở viewport 390x844 | passed | 8.12 |

## Các lỗi quan sát được

### pd: PRODUCT_DETAIL_GALLERY_Navigate_01 - chuyển ảnh bằng Next

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoHaveAttribute[2m([22m[32mexpected[39m[2m)[22m failed

Locator: locator('.swiper-slide-active a.spotlight img')
Expected: [32m"iPhone 17 512GB | Chính hãng - 1"[39m
Timeout: 8000ms
Error: element(s) not found

Call log:
[2m  - Expect "toHaveAttribute" locator('.swiper-slide-active a.spotlight img') with timeout 8000ms[22m
[2m  - waiting for locator('.swiper-slide-active a.spotlight img')[22m
[2m    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler[22m
[2m    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden[22m
[2m    - interception handler has finished, continuing[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
