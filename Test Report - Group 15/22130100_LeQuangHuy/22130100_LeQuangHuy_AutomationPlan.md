# Automation Test Plan — Lê Quang Huy (22130100), Group 15

## 1. Mục tiêu và Phạm vi
Kế hoạch Automation Testing cho **03 chức năng cá nhân (81 Test Cases)** trên hệ thống CellphoneS & Smember (`https://cellphones.com.vn`):
1. **`AccountManagement` (`ACC`)**: 26 Test Cases (`PI-01`..`PI-15`, `CP-01`..`CP-11`) — kiểm thử tại `https://smember.com.vn/user-info`.
2. **`AddressBook` (`ADDR`)**: 24 Test Cases (`ADDR-1`..`ADDR-24`) — kiểm thử tại Sổ địa chỉ `https://smember.com.vn/user-info`.
3. **`Promotions` (`PROMO`)**: 31 Test Cases (`PROMO-01`..`PROMO-31`) — kiểm thử tại `https://cellphones.com.vn/danh-sach-khuyen-mai`.

---

## 2. Công cụ, Chiến lược Triển khai (Ghost Inspector → Playwright) & Thư mục
- **Giai đoạn 1 (`AccountManagement` & `AddressBook`):**
  - Thiết kế và chạy bộ Test Case bằng **Ghost Inspector** (xuất 17 kịch bản `.json`/`.mp4` ở `AccountManagement` và 20 kịch bản `.json`/`.mp4` ở `AddressBook`, đã thay thế thông tin tài khoản bằng placeholder `${CELLPHONES_PHONE}`, `${CELLPHONES_PASSWORD}`).
  - Xây dựng thêm script **Python + Playwright** (`test_account_management.py`, `test_address_book.py`) để tự động tái hiện chuyên sâu 10 Defect (`DEF-01`..`DEF-10`), chụp ảnh bước thực thi và sinh log ảnh.
- **Giai đoạn 2 (`Promotions` – Chức năng thứ 3):**
  - Do **Ghost Inspector hết hạn dùng thử (trial expired)**, toàn bộ 31 Test Cases `PROMO-01`..`PROMO-31` được triển khai trực tiếp bằng **Python 3.13 + Playwright (`playwright.sync_api`)** trong `Promotions/test_promotions.py` (kèm script demo nhanh `Promotions/demo_live_test.py`).
- **Công cụ hỗ trợ báo cáo:** `openpyxl`, `Pillow` (sinh báo cáo HTML/CSV/JSON, cập nhật Excel 81 cases, nhúng ảnh preview minh chứng).
- **Trình duyệt:** Chromium (viewport mặc định `1280x800`; riêng case responsive/mobile `PROMO-29` chạy trên `390x844`).
- **Tổ chức Test Scripts & Output (tuân thủ cấu trúc Group 15):**
  - Scripts chạy tự động: `Automation Testing Project - Group 15/22130100_LeQuangHuy/<ChucNang>/`
  - Minh chứng ảnh & log: `Envidence - Group15/22130100_LeQuangHuy/<ChucNang>/Screenshot/` và `DEF/`
  - Báo cáo thực thi (`.html`, `.csv`, `.json`) & Excel tổng hợp: `Test Report - Group 15/22130100_LeQuangHuy/`

---

## 3. Quản lý Test Data & Quy tắc An toàn
- **Bảo mật tài khoản:** Thông tin đăng nhập cá nhân (`CELLPHONES_PHONE`, `CELLPHONES_PASSWORD`) lưu riêng trong file `.env` cục bộ, được `.gitignore` loại trừ hoàn toàn trước khi commit/push. Các file `.json` xuất bản chỉ dùng placeholder `${CELLPHONES_PHONE}` / `${CELLPHONES_PASSWORD}`.
- **Dữ liệu an toàn trên web thật:**
  - Chỉ sử dụng duy nhất 01 tài khoản test cá nhân cho `ACC`, `ADDR`, và `PROMO-28`.
  - Mật khẩu trong kịch bản đổi mật khẩu chỉ hoán đổi qua lại giữa 2 mật khẩu quen thuộc, luôn khôi phục về trạng thái ban đầu.
  - Ở `PROMO-15..21`, không gửi spam đăng ký thật hay tạo đơn hàng thật trên hệ thống.
  - Không thực hiện brute-force hoặc tấn công chủ động (SQL injection/XSS thực thi).

---

## 4. Chiến lược Thu thập Screenshot, Logs và Reports
- Mỗi Test Case tự động chụp ảnh trạng thái giao diện kết quả lưu vào `Envidence - Group15/22130100_LeQuangHuy/<ChucNang>/Screenshot/<TC_ID>.png`.
- Mỗi kịch bản tái hiện Defect lưu đủ ảnh bước thực hiện (`_step1_ui.png`, `_step2_ui.png`, `_result_ui.png`) và terminal log (`_log.txt`, `_log.png`) gắn tiền tố `DEF-XX` đồng nhất, đồng thời nhúng ảnh preview trực tiếp vào `22130100_LeQuangHuy_Defects.xlsx`.
- Sau mỗi lượt chạy chức năng, sinh tự động 3 định dạng báo cáo (`*_Test_Report.html`, `*_Test_Report.csv`, `*_results.json`) có liên kết trực tiếp tới ảnh chụp trong `Envidence - Group15`, sau đó tổng hợp vào `Group15_22130100_LeQuangHuy.xlsx` và `TestExecutionReport.md`.

---

## 5. Phân loại Khả năng Tự động hóa (81 Test Cases)

### 5.1. Module `AccountManagement` (26 Test Cases)
| TC ID | Automation | Ghi chú thực thi / Điều kiện |
|---|---|---|
| `PI-01`, `PI-02`, `PI-03` | Yes | Kiểm tra hiển thị hồ sơ, redirect chưa đăng nhập, trường khóa read-only |
| `PI-04` | No (Skipped) | Đã được bao phủ chung trong luồng cập nhật họ tên `PI-05` |
| `PI-05`..`PI-09` | Yes | Nhập liệu họ tên hợp lệ, rỗng, số, ký tự đặc biệt, biên >100 ký tự (`PI-09` phát hiện `DEF-01`) |
| `PI-10`, `PI-11`, `PI-15` | No (Skipped) | Trùng hành vi xử lý khoảng trắng/xóa trắng với `PI-06`, `PI-09` hoặc yêu cầu snapshot thủ công |
| `PI-12`, `PI-13`, `PI-14` | Yes | Đổi giới tính, sửa đồng thời, đăng xuất/đăng nhập lại kiểm tra lưu trữ |
| `CP-01`, `CP-02`, `CP-06`..`CP-10` | Yes | Mở modal và kiểm tra validation/luồng đổi mật khẩu bằng tài khoản `.env` |
| `CP-03`..`CP-05`, `CP-11` | No (Skipped) | Luồng đổi mật khẩu khi đã đăng nhập thực tế không yêu cầu OTP SMS; `CP-11` gộp chung `CP-02`/`CP-06` |

### 5.2. Module `AddressBook` (24 Test Cases)
| TC ID | Automation | Ghi chú thực thi / Điều kiện |
|---|---|---|
| `ADDR-1`..`ADDR-6` | Yes | Kiểm tra trạng thái rỗng/nhiều địa chỉ, redirect login, mở form, thêm hợp lệ & mặc định đầu |
| `ADDR-7`, `ADDR-10`, `ADDR-15` | No (Skipped) | Gộp chung lượt chạy hoặc trùng validation tuần tự Tỉnh → Quận → Phường |
| `ADDR-8`, `ADDR-9`, `ADDR-11`..`ADDR-14` | Yes | Kiểm tra bỏ trống, cascading dropdown, số nhà, khoảng trắng và địa chỉ trùng (`ADDR-14` → `DEF-08`) |
| `ADDR-16`..`ADDR-24` | Yes | Sửa, hủy sửa, đặt mặc định (`ADDR-20` → `DEF-09`), xóa/hủy xóa, chặn xóa mặc định, đồng bộ phiên |

### 5.3. Module `Promotions` (31 Test Cases)
| TC ID | Automation | Ghi chú thực thi / Điều kiện |
|---|---|---|
| `PROMO-01`..`PROMO-08` | Yes | Mở trang `/danh-sach-khuyen-mai`, chuyển 3 nhóm đầu trang, lọc `LAPTOP`/`ĐIỆN THOẠI`/`MÁY TÍNH BẢNG`/`TẤT CẢ`, 4 bộ sưu tập và 3 ngành lớn |
| `PROMO-09`..`PROMO-14` | Yes | Sắp xếp `Giá Thấp - Cao`, `Giá Cao - Thấp`, `Khuyến mãi HOT`, `Phổ biến`, đối chiếu logic `% giảm`, 4 tab thanh toán và điều hướng chi tiết SP |
| `PROMO-15`..`PROMO-23` | Yes | Validation form nhận tin KM (trống, Email sai, SĐT sai, `<b>test</b>`, biên 255 ký tự, khoảng trắng, bỏ tick điều khoản `PROMO-21` → `DEF-11`), Hỏi đáp & Lên đầu |
| `PROMO-24`..`PROMO-27` | Yes | Kiểm tra State Management: F5 reload, Back/Forward, click chuyển tab nhanh 200ms (Race Condition), 2 tab độc lập |
| `PROMO-28`..`PROMO-31` | Yes | Auth trước/sau đăng nhập bằng `.env`, Mobile `390x844`, chống trùng sản phẩm và audit Console/Network (`PROMO-31` → `DEF-12`) |
