# Kết quả thực thi Final Project — Group15 (phạm vi tích hợp hiện tại)

Run ID: final-20261116091132-17712. Bắt đầu: 2026-11-16T02:11:33.358Z. Thời gian: 22.54 giây.

**Phạm vi:** Các project PD/CP/RV của Trịnh Quang Thông được chọn trong lượt này. Không phải kết quả toàn nhóm. Không dùng lượt chạy lịch sử hoặc kiểm tra thủ công thay cho lượt chạy này.

Test runner nhận diện: 2; có kết quả: 2. Passed: 0; Failed: 2; Skipped: 0; Interrupted: 0.

Đã thực thi (Passed/Failed/timeout): 2; chưa có kết quả: 0. Tỷ lệ trên case đã thực thi: Passed 0%; Failed 100%. Skipped/Interrupted/chưa chạy không nằm trong mẫu số.

Suite cá nhân khai báo 28 PD, 25 CP, 29 RV; xem discovered và module thực sự chạy, không cộng kết quả lịch sử. Các test skip phải ghi rõ lý do.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pd | PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử | failed | 9.85 |
| pd | PRODUCT_DETAIL_ACTION_Buy_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử | failed | 9.77 |

## Các lỗi quan sát được

### pd: PRODUCT_DETAIL_ACTION_Add_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoBeTruthy[2m()[22m

Received: [31mfalse[39m

Call Log:
- Timeout 8000ms exceeded while waiting on the predicate
```

### pd: PRODUCT_DETAIL_ACTION_Buy_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoBeTruthy[2m()[22m

Received: [31mfalse[39m

Call Log:
- Timeout 8000ms exceeded while waiting on the predicate
```

Các thông báo trên là lỗi runner/assertion, chưa tự kết luận là lỗi sản phẩm hoặc flaky. Cần phân tích riêng và giữ kết quả baseline khi chạy lại.

HTML: index.html. Chi tiết máy đọc: results.json, execution-summary.json. Ảnh/log: thư mục lượt chạy tương ứng run ID.
