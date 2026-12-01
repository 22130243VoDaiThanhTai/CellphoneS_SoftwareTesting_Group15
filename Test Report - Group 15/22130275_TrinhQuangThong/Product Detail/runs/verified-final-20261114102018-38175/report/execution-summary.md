# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261114102018-38175. Bắt đầu: 2026-11-14T03:20:19.256Z. Thời gian: 258.62 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 14; có kết quả: 1. Passed: 0; Failed: 1; Skipped: 0; Interrupted: 0.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pd | PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử | failed | 0.89 |

## Các lỗi quan sát được

### pd: PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  240000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 240000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    387 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m        - unexpected value "hidden"[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
