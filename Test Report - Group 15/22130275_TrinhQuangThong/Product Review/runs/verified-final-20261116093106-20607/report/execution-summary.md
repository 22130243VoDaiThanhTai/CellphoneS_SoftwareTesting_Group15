# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261116093106-20607. Bắt đầu: 2026-11-16T02:31:07.900Z. Thời gian: 164.77 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 12; có kết quả: 12. Passed: 0; Failed: 12; Skipped: 0; Interrupted: 0.

Đã thực thi (Passed/Failed/timeout): 12; chưa có kết quả: 0. Tỷ lệ trên case đã thực thi: Passed 0%; Failed 100%. Skipped/Interrupted/chưa chạy không nằm trong mẫu số.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| rv | PRODUCT_REVIEW_FORM_Open_01 - form đã đăng nhập, không gửi | failed | 12.75 |
| rv | PRODUCT_REVIEW_FORM_View_01 - form đã đăng nhập, không gửi | failed | 12.11 |
| rv | PRODUCT_REVIEW_RATING_Select_01 - form đã đăng nhập, không gửi | failed | 11.93 |
| rv | PRODUCT_REVIEW_RATING_Switch_01 - form đã đăng nhập, không gửi | failed | 12.24 |
| rv | PRODUCT_REVIEW_CONTENT_View_01 - form đã đăng nhập, không gửi | failed | 12.26 |
| rv | PRODUCT_REVIEW_CONTENT_Clear_01 - form đã đăng nhập, không gửi | failed | 12.11 |
| rv | PRODUCT_REVIEW_ATTACHMENT_View_01 - form đã đăng nhập, không gửi | failed | 12.05 |
| rv | PRODUCT_REVIEW_CONTENT_Input_01 - form đã đăng nhập, không gửi | failed | 14.21 |
| rv | PRODUCT_REVIEW_CONTENT_Input_02 - form đã đăng nhập, không gửi | failed | 11.65 |
| rv | PRODUCT_REVIEW_CONTENT_Input_03 - form đã đăng nhập, không gửi | failed | 11.95 |
| rv | PRODUCT_REVIEW_CONTENT_Input_04 - form đã đăng nhập, không gửi | failed | 11.99 |
| rv | PRODUCT_REVIEW_CONTENT_Security_01 - form đã đăng nhập, không gửi | failed | 12.55 |

## Các lỗi quan sát được

### rv: PRODUCT_REVIEW_FORM_Open_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_FORM_View_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_RATING_Select_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_RATING_Switch_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_CONTENT_View_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_CONTENT_Clear_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    17 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_ATTACHMENT_View_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_CONTENT_Input_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_CONTENT_Input_02 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_CONTENT_Input_03 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_CONTENT_Input_04 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

### rv: PRODUCT_REVIEW_CONTENT_Security_01 - form đã đăng nhập, không gửi

```text
Error: [2mexpect([22m[31mlocator[39m[2m).[22mtoBeVisible[2m([22m[2m)[22m failed

Locator:  locator('form.modal-review-content')
Expected: visible
Received: hidden
Timeout:  8000ms

Call log:
[2m  - Expect "toBeVisible" locator('form.modal-review-content') with timeout 8000ms[22m
[2m  - waiting for locator('form.modal-review-content')[22m
[2m    16 × locator resolved to <form enctype="multipart/form-data" class="modal-review-content p-4">…</form>[22m
[2m       - unexpected value "hidden"[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
