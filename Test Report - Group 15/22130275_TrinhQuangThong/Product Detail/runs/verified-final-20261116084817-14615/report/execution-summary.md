# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261116084817-14615. Bắt đầu: 2026-11-16T01:48:18.280Z. Thời gian: 11.32 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 1; có kết quả: 1. Passed: 0; Failed: 1; Skipped: 0; Interrupted: 0.

Đã thực thi (Passed/Failed/timeout): 1; chưa có kết quả: 0. Tỷ lệ trên case đã thực thi: Passed 0%; Failed 100%. Skipped/Interrupted/chưa chạy không nằm trong mẫu số.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pd | PRODUCT_DETAIL_GALLERY_Navigate_01 - chuyển ảnh bằng Next | failed | 8.73 |

## Các lỗi quan sát được

### pd: PRODUCT_DETAIL_GALLERY_Navigate_01 - chuyển ảnh bằng Next

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator: locator('.gallery-product-detail').locator('.gallery-top #v2Gallery.swiper-slide-active').getByText('Tính năng nổi bật', { exact: true })
Expected: visible
Error: strict mode violation: locator('.gallery-product-detail').locator('.gallery-top #v2Gallery.swiper-slide-active').getByText('Tính năng nổi bật', { exact: true }) resolved to 2 elements:
    1) <p class="title desktop">Tính năng nổi bật</p> aka locator('#v2Gallery').getByRole('paragraph')
    2) <p class="title">Tính năng nổi bật</p> aka getByText('Tính năng nổi bật').nth(1)

Call log:
[2m  - Expect "toBeVisible" locator('.gallery-product-detail').locator('.gallery-top #v2Gallery.swiper-slide-active').getByText('Tính năng nổi bật', { exact: true }) with timeout 8000ms[22m
[2m  - waiting for locator('.gallery-product-detail').locator('.gallery-top #v2Gallery.swiper-slide-active').getByText('Tính năng nổi bật', { exact: true })[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
