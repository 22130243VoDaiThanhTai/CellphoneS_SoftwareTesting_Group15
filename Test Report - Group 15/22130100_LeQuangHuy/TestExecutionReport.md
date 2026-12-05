# Test Execution Report — Lê Quang Huy (22130100), Group 15

**Hệ thống kiểm thử:** CellphoneS & Smember (`https://cellphones.com.vn`, `https://smember.com.vn`)  
**Phạm vi cá nhân (03 chức năng – 81 Test Cases):**
1. **`AccountManagement` (`ACC`)** – Thông tin cá nhân & Đổi mật khẩu (26 Test Cases)
2. **`AddressBook` (`ADDR`)** – Sổ địa chỉ giao hàng (24 Test Cases)
3. **`Promotions` (`PROMO`)** – Danh sách Khuyến mãi (31 Test Cases)

---

## 1. Tổng Hợp Kết Quả Thực Thi (81 Test Cases)

| STT | Chức năng | Tổng TC | Passed | Failed | Skipped | Tỷ lệ PASS (Executed) | Báo cáo chi tiết |
|:---:|---|---:|---:|---:|---:|---:|---|
| 1 | **AccountManagement (`ACC`)** | 26 | 17 | 1 | 8 | 94.44% | [HTML](AccountManagement/AccountManagement_Test_Report.html) / [CSV](AccountManagement/AccountManagement_Test_Report.csv) |
| 2 | **AddressBook (`ADDR`)** | 24 | 19 | 2 | 3 | 90.48% | [HTML](AddressBook/AddressBook_Test_Report.html) / [CSV](AddressBook/AddressBook_Test_Report.csv) |
| 3 | **Promotions (`PROMO`)** | 31 | 29 | 2 | 0 | 93.55% | [HTML](Promotions/Promotions_Test_Report.html) / [CSV](Promotions/Promotions_Test_Report.csv) |
| — | **TỔNG CỘNG (3 Modules)** | **81** | **65** | **5** | **11** | **92.86%** | [Workbook 81 TC](Group15_22130100_LeQuangHuy.xlsx) |

*(Tỷ lệ PASS = `Passed / (Passed + Failed)`. Mọi số liệu phản ánh đúng kết quả chạy thực tế trên website CellphoneS/Smember, không chỉnh sửa Expected để hợp thức hóa lỗi).*

---

## 2. Phân Tích Chi Tiết Kết Quả Theo Từng Module

### 2.1. AccountManagement (17 Passed, 1 Failed, 8 Skipped)
- **Phương thức triển khai:** Bộ Test Case ghi nhận qua **Ghost Inspector** (`AccountManagement_Json/` — 17 file `.json` & `.mp4`, ảnh minh chứng tại `Envidence/.../AccountManagement/Screenshot/`) kết hợp **Python Playwright** (`test_account_management.py`) tái hiện 7 Defect (`DEF-01`..`DEF-07`).
- **Failed (`PI-09` → `DEF-01`):** Ô Họ và tên chấp nhận chuỗi vượt quá 100 ký tự mà không chặn hoặc báo lỗi validation.
- **Skipped (8 cases):** 3 case OTP (`CP-03..05`) do đổi mật khẩu khi đã đăng nhập thực tế không yêu cầu OTP SMS; 5 case còn lại (`PI-04`, `PI-10`, `PI-11`, `PI-15`, `CP-11`) gộp chung kiểm chứng qua các kịch bản tương ứng.

### 2.2. AddressBook (19 Passed, 2 Failed, 3 Skipped)
- **Phương thức triển khai:** Bộ Test Case ghi nhận qua **Ghost Inspector** (`AddressBook_Json/` — 20 file `.json` & `.mp4`, ảnh minh chứng tại `Envidence/.../AddressBook/Screenshot/`) kết hợp **Python Playwright** (`test_address_book.py`) tái hiện 3 Defect (`DEF-08`..`DEF-10`).
- **Failed (`ADDR-14` → `DEF-08`):** Hệ thống cho phép thêm mới 2 bản ghi địa chỉ trùng lặp hoàn toàn mà không cảnh báo.
- **Failed (`ADDR-20` → `DEF-09`):** Nút thiết lập địa chỉ mặc định không cập nhật ngay DOM hoặc bị trễ đồng bộ khi reload.
- **Skipped (3 cases):** `ADDR-7`, `ADDR-10`, `ADDR-15` đã gộp chung luồng hoặc kiểm tra tuần tự dropdown.

### 2.3. Promotions – Thực thi ngày 05/12/2026 (29 Passed, 2 Failed, 0 Skipped | Thời gian: 215.5s)
- **Phương thức triển khai:** Chuyển sang viết code **Python Playwright (`test_promotions.py`)** chạy toàn bộ 31 kịch bản trên `https://cellphones.com.vn/danh-sach-khuyen-mai` do **Ghost Inspector hết hạn trial**. Kiểm thử đồng thời giao diện Desktop (`1280x800`), Mobile (`390x844`), đa tab, F5/Back-Forward, phiên đăng nhập Smember (`.env`) và chụp đủ 31 ảnh minh chứng.
- **29 Passed:**
  - Bộ lọc nhóm ngành chính (`Phụ kiện, PC`, `Gia dụng, Điện máy`, `Điện thoại, Tablet`), lọc danh mục con (`LAPTOP` 20 SP, `ĐIỆN THOẠI` 20 SP, `MÁY TÍNH BẢNG` 20 SP, khôi phục `TẤT CẢ`), bộ sưu tập deal & ngành hàng lớn (`PROMO-01`..`PROMO-08`).
  - Sắp xếp giá `Giá Thấp - Cao` / `Giá Cao - Thấp` đúng thứ tự số nguyên ở cả 2 khối (`PROMO-09`, `PROMO-10`), `Khuyến mãi HOT` / `Phổ biến` (`PROMO-11`), logic giá mới < giá cũ & badge % (`PROMO-12`), 4 tab Ưu đãi thanh toán (`PROMO-13`), điều hướng chi tiết sản phẩm (`PROMO-14`).
  - Validation nhập liệu form `ĐĂNG KÝ NGAY` (`PROMO-15`..`PROMO-20`), Hỏi đáp (`PROMO-22`), Bình luận & Lên đầu (`PROMO-23`), State Management (`PROMO-24`..`PROMO-27` F5, Back/Forward, Race Condition, đa tab), Auth (`PROMO-28`), Mobile `390x844` (`PROMO-29`) và không trùng lặp sản phẩm (`PROMO-30`).
- **2 Failed thực tế:**
  - **`PROMO-21` → `DEF-11`:** Dù bỏ tick checkbox đồng ý Chính sách bảo mật trong form `ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI`, bấm `ĐĂNG KÝ NGAY` vẫn gửi API request lên backend (trả toast từ server) thay vì chặn bắt buộc tại client.
  - **`PROMO-31` → `DEF-12`:** Khi mở trang ở phiên khách sạch, Console trình duyệt ghi nhận `45` lỗi (CORS policy chặn `https://api.smember.com.vn/sso/v1/auth/guest-token` và các response `HTTP 401` nền từ `api.cellphones.com.vn`).

---

## 3. Tổng Hợp Defect & Tách Bạch Kịch Bản Mô Phỏng

Chi tiết xem tại [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx) và [22130100_LeQuangHuy_Defect_Report.md](22130100_LeQuangHuy_Defect_Report.md):
- **Defect Thật (`Verified`, có ảnh & log minh chứng):** **12 Defects** (`DEF-01`..`DEF-07` ở AccountManagement, `DEF-08`..`DEF-10` ở AddressBook, và `DEF-11`, `DEF-12` ở Promotions).
- **Kịch bản Mô phỏng Rủi ro (`Pending Verification - Simulated`, CHƯA xác minh):** **8 kịch bản** (`PROMO-SIM-01`..`PROMO-SIM-08`) tách riêng tại sheet `Promotions_Simulated`, không gộp chung với số liệu Defect thật.

---

## 4. Liên Kết Minh Chứng (Envidence - Group15)
- `AccountManagement`: [Ảnh, Video & DEF](../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement)
- `AddressBook`: [Ảnh, Video & DEF](../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook)
- `Promotions`: [31 ảnh PROMOTIONS_* & DEF-11/DEF-12](../../Envidence%20-%20Group15/22130100_LeQuangHuy/Promotions)
