# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261114103832-44851. Bắt đầu: 2026-11-14T03:38:33.430Z. Thời gian: 26.37 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 1; có kết quả: 1. Passed: 0; Failed: 1; Skipped: 0; Interrupted: 0.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pd | PRODUCT_DETAIL_GALLERY_Open_01 - Escape đóng ảnh, không tự mở video | failed | 24.23 |

## Các lỗi quan sát được

### pd: PRODUCT_DETAIL_GALLERY_Open_01 - Escape đóng ảnh, không tự mở video

```text
Error: Escape không được tự mở video khi đang xem ảnh tĩnh — G15_22130275_PD_001

[2mexpect([22m[31mlocator[39m[2m).[22mtoBeHidden[2m([22m[2m)[22m failed

Locator:  locator('.teleport-modal-boxProductTvc button[aria-label="close"]')
Expected: hidden
Received: visible
Timeout:  8000ms

Call log:
[2m  - Escape không được tự mở video khi đang xem ảnh tĩnh — G15_22130275_PD_001 locator('.teleport-modal-boxProductTvc button[aria-label="close"]') with timeout 8000ms[22m
[2m  - waiting for locator('.teleport-modal-boxProductTvc button[aria-label="close"]')[22m
[2m    19 × locator resolved to <button aria-label="close" class="modal-close modal__button is-large">X</button>[22m
[2m       - unexpected value "visible"[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
