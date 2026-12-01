# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261116084857-15160. Bắt đầu: 2026-11-16T01:48:58.223Z. Thời gian: 911.77 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 14; có kết quả: 1. Passed: 0; Failed: 1; Skipped: 0; Interrupted: 0.

Đã thực thi (Passed/Failed/timeout): 1; chưa có kết quả: 13. Tỷ lệ trên case đã thực thi: Passed 0%; Failed 100%. Skipped/Interrupted/chưa chạy không nằm trong mẫu số.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pd | PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử | failed | 0.58 |

## Các lỗi quan sát được

### pd: PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  600000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 600000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    2 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m      - unexpected value "hidden"[22m
[2m    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler[22m
[2m    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden[22m
[2m    - interception handler has finished, continuing[22m
[2m    1022 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m         - unexpected value "hidden"[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
