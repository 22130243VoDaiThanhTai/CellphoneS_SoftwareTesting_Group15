# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261114095703-24525. Bắt đầu: 2026-11-14T02:57:04.464Z. Thời gian: 24.42 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 14; có kết quả: 1. Passed: 0; Failed: 1; Skipped: 0; Interrupted: 0.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pd | PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử | failed | 1.06 |

## Các lỗi quan sát được

### pd: PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử

```text
TimeoutError: page.goto: Timeout 15000ms exceeded.
Call log:
[2m  - navigating to "https://cellphones.com.vn/iphone-17-256gb.html", waiting until "domcontentloaded"[22m

```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
