# Test Execution Report — Lê Quang Huy (22130100), Group 15

**Hệ thống kiểm thử:** CellphoneS & Smember (`https://cellphones.com.vn`, `https://smember.com.vn`)  
**Phạm vi cá nhân (03 chức năng – 81 Test Cases):**
1. **`AccountManagement` (`ACC`)** – Thông tin cá nhân & Đổi mật khẩu (26 Test Cases)
2. **`AddressBook` (`ADDR`)** – Sổ địa chỉ giao hàng (24 Test Cases)
3. **`StoreLocator` (`SL`)** – Tìm địa chỉ cửa hàng (31 Test Cases)

---

## 1. Tổng Hợp Kết Quả Thực Thi (81 Test Cases)

| STT | Chức năng | Tổng TC | Passed | Failed | Skipped | Tỷ lệ PASS (Executed) | Báo cáo chi tiết |
|:---:|---|---:|---:|---:|---:|---:|---|
| 1 | **AccountManagement (`ACC`)** | 26 | 17 | 1 | 8 | 94.44% | [HTML](AccountManagement/AccountManagement_Test_Report.html) / [CSV](AccountManagement/AccountManagement_Test_Report.csv) |
| 2 | **AddressBook (`ADDR`)** | 24 | 19 | 2 | 3 | 90.48% | [HTML](AddressBook/AddressBook_Test_Report.html) / [CSV](AddressBook/AddressBook_Test_Report.csv) |
| 3 | **StoreLocator (`SL`)** | 31 | 10 | 20 | 1 | 33.33% | [HTML](StoreLocator/StoreLocator_Test_Report.html) / [CSV](StoreLocator/StoreLocator_Test_Report.csv) |
| — | **TỔNG CỘNG (3 Modules)** | **81** | **46** | **23** | **12** | **66.67%** | [Workbook 81 TC](Group15_22130100_LeQuangHuy.xlsx) |

*(Tỷ lệ PASS = `Passed / (Passed + Failed)`. Mọi số liệu phản ánh đúng kết quả chạy thực tế trên website CellphoneS/Smember, không chỉnh sửa Expected để hợp thức hóa lỗi).*

---

## 2. Phân Tích Chi Tiết Kết Quả Theo Từng Module

### 2.1. AccountManagement (17 Passed, 1 Failed, 8 Skipped)
- **Phương thức triển khai:** Bộ Test Case ghi nhận qua **Ghost Inspector** (`AccountManagement_Json/` — 17 file `.json`, ảnh minh chứng tại `Envidence/.../AccountManagement/Screenshot/`) kết hợp **Python Playwright** (`test_account_management.py`) tái hiện 7 Defect (`DEF-01`..`DEF-07`).
- **Failed (`PI-09` → `DEF-01`):** Ô Họ và tên chấp nhận chuỗi vượt quá 100 ký tự mà không chặn hoặc báo lỗi validation.
- **Skipped (8 cases):** 3 case OTP (`CP-03..05`) do đổi mật khẩu khi đã đăng nhập thực tế không yêu cầu OTP SMS; 5 case còn lại (`PI-04`, `PI-10`, `PI-11`, `PI-15`, `CP-11`) gộp chung kiểm chứng qua các kịch bản tương ứng.

### 2.2. AddressBook (19 Passed, 2 Failed, 3 Skipped)
- **Phương thức triển khai:** Bộ Test Case ghi nhận qua **Ghost Inspector** (`AddressBook_Json/` — 20 file `.json`, ảnh minh chứng tại `Envidence/.../AddressBook/Screenshot/`) kết hợp **Python Playwright** (`test_address_book.py`) tái hiện 3 Defect (`DEF-08`..`DEF-10`).
- **Failed (`ADDR-14` → `DEF-08`):** Hệ thống cho phép thêm mới 2 bản ghi địa chỉ trùng lặp hoàn toàn mà không cảnh báo.
- **Failed (`ADDR-20` → `DEF-09`):** Nút thiết lập địa chỉ mặc định không cập nhật ngay DOM hoặc bị trễ đồng bộ khi reload.
- **Skipped (3 cases):** `ADDR-7`, `ADDR-10`, `ADDR-15` đã gộp chung luồng hoặc kiểm tra tuần tự dropdown.

### 2.3. StoreLocator – Thực thi ngày 02/12/2026 (10 Passed, 20 Failed, 1 Skipped | Thời gian: 283.6s)
- **Phương thức triển khai:** Chuyển sang viết code **Python Playwright (`test_store_locator.py`)** chạy toàn bộ 31 kịch bản do **Ghost Inspector hết hạn trial**. Tự động mở trình duyệt, kiểm thử đa tab, đăng nhập/đăng xuất Smember bằng `.env`, giả lập Geolocation, kiểm tra giỏ hàng (không đặt đơn, tự dọn giỏ), kiểm tra mobile `390x844` và chụp đủ 31 ảnh minh chứng.
- **10 Passed:**
  - An toàn nhập liệu & biên chuỗi dài (`SL-09` khoảng trắng, `SL-10` ký tự đặc biệt, `SL-11` giữ nguyên text `<b>test</b>` không render HTML, `SL-13` nhập 255 & 1000 ký tự `'a'` không gây HTTP 500/trắng trang).
  - Liên kết số điện thoại `tel:` (`SL-20`: 16 liên kết hợp lệ).
  - Điều hướng Back/Forward (`SL-22`), 2 tab độc lập (`SL-24`), đồng nhất trước/sau đăng nhập bằng tài khoản `.env` (`SL-25`), đăng xuất tab khác không bị văng hay vòng lặp (`SL-26`), và giao diện Mobile `390x844` không tràn khung (`SL-29`).
- **20 Failed (cùng nguyên nhân gốc thực tế – `DEF-11`):**
  - Toàn bộ 20 case phụ thuộc vào danh sách cửa hàng render từ `boxMap-stores`, dropdown `#boxSearchProvince` / `#boxSearchDistrict`, chi tiết cửa hàng, bản đồ và định vị (`SL-01`..`SL-08`, `SL-12`, `SL-14`..`SL-19`, `SL-21`, `SL-23`, `SL-27`, `SL-30`, `SL-31`) đều thất bại trên hệ thống thực tế tại thời điểm chạy (02/12/2026).
  - **Nguyên nhân kỹ thuật quan sát được:** API GraphQL `LIST_PROVINCE` và `GetDataMap4d` (186 cửa hàng) đều trả HTTP `200 OK`, nhưng SDK bản đồ bên thứ ba (`https://api.map4d.vn/sdk/map/js`) bị `net::ERR_CONNECTION_TIMED_OUT`. Do `initMap()` trong `0ce44b1.js` gọi `new map4d.Map(...)` không kiểm tra ngoại lệ, `mounted()` ném `ReferenceError: map4d is not defined` và bị ngắt trước khi gọi `getNearStore()`, `getListProvince()` và `isLoading = false`, làm danh sách treo spinner `.lds-ring` vĩnh viễn và dropdown tỉnh rỗng.
- **1 Skipped (`SL-28`):** Đã mở trang `/cart` (không đặt đơn thật và đã dọn giỏ), nhưng bỏ qua bước đối chiếu với `/dia-chi-cua-hang` vì trang gốc bị lỗi `DEF-11` không tải được danh sách cửa hàng.

---

## 3. Tổng Hợp Defect & Tách Bạch Kịch Bản Mô Phỏng

Chi tiết xem tại [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx) và [22130100_LeQuangHuy_Defect_Report.md](22130100_LeQuangHuy_Defect_Report.md):
- **Defect Thật (`Verified`, có ảnh & log minh chứng):** **11 Defects** (`DEF-01`..`DEF-07` ở AccountManagement, `DEF-08`..`DEF-10` ở AddressBook, và `DEF-11` ở StoreLocator).
- **Kịch bản Mô phỏng Rủi ro (`Pending Verification - Simulated`, CHƯA xác minh):** **10 kịch bản** (`SL-SIM-01`..`SL-SIM-10`) tách riêng tại sheet `StoreLocator_Simulated`, không gộp chung với số liệu Defect thật.

---

## 4. Liên Kết Minh Chứng (Envidence - Group15)
- `AccountManagement`: [Ảnh & DEF](../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement)
- `AddressBook`: [Ảnh & DEF](../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook)
- `StoreLocator`: [31 ảnh STORE_LOCATOR_<Action>_01..31](../../Envidence%20-%20Group15/22130100_LeQuangHuy/StoreLocator/Screenshot)
