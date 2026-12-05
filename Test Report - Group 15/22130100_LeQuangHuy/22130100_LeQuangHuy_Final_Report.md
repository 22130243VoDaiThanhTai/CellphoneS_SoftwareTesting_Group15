# BÁO CÁO TỔNG HỢP ĐỒ ÁN KIỂM THỬ TỰ ĐỘNG (PHIÊN BẢN CẬP NHẬT MỚI NHẤT)

**Đề tài:** Kiểm thử tự động hệ thống thương mại điện tử CellphoneS & Smember  
**Sinh viên thực hiện:** Lê Quang Huy — MSSV: `22130100` (Thành viên Nhóm 15)  
**Nhóm thực hiện:** Nhóm 15 (05 thành viên — Nhóm trưởng: Võ Đại Thành Tài `22130243`)  
**Giảng viên hướng dẫn:** Cô Trần Thị Thanh Nga — Bộ môn Kiểm thử phần mềm (NLU)  
**Ngày cập nhật:** 05/12/2026 (Hoàn tất chuyển đổi chức năng thứ 3 sang `Promotions`, đồng bộ toàn bộ 22 slide PPTX, video 2x, Excel, minh chứng và báo cáo)

---

## MỤC 1. GIỚI THIỆU DỰ ÁN & MỤC TIÊU

- **Mục tiêu:** Áp dụng trọn vẹn quy trình QA & Automation Testing trên website sản xuất thực tế `https://cellphones.com.vn` và cổng tài khoản thành viên `https://smember.com.vn`:
  1. Phân tích nghiệp vụ (Input, Output, Business Rules, Ngoại lệ) và thiết kế ma trận Test Scenarios theo chuẩn 8 kỹ thuật kiểm thử.
  2. Xây dựng bộ Test Cases chuẩn hóa (`14` cột Excel) có liên kết truy vết từ yêu cầu → TestDesign → Test Case → Evidence.
  3. Triển khai Automation Testing kết hợp **Ghost Inspector** và **Python Playwright**, đảm bảo an toàn trên web thật (dữ liệu `.env`, `.gitignore`, không tạo đơn hàng/spam thật).
  4. Thực thi trung thực, thống kê kết quả (`Passed`, `Failed`, `Skipped`), phân tích nguyên nhân gốc rễ (`Root Cause`) của Defect và đề xuất hướng khắc phục.

---

## MỤC 2. TỔNG QUAN HỆ THỐNG & PHẠM VI PHỤ TRÁCH (03 CHỨC NĂNG ĐỘC LẬP)

Phần việc cá nhân của **Lê Quang Huy (`22130100`)** gồm **03 chức năng độc lập (tổng 81 Test Cases)** trên 2 cổng chính của CellphoneS (không trùng lặp với bất kỳ thành viên nào khác trong Nhóm 15):

| STT | Module / Chức năng | Mã | URL mục tiêu | Số TC | Công cụ triển khai chính |
|:---:|---|---|---|---:|---|
| 1 | **AccountManagement** *(Thông tin cá nhân & Đổi mật khẩu)* | `ACC` | `https://smember.com.vn/user-info` | 26 | Ghost Inspector (`17` kịch bản `.json`/`.mp4`) + Python Playwright (`DEF-01`..`DEF-07`) |
| 2 | **AddressBook** *(Sổ địa chỉ giao hàng)* | `ADDR` | `https://smember.com.vn/user-info` | 24 | Ghost Inspector (`20` kịch bản `.json`/`.mp4`) + Python Playwright (`DEF-08`..`DEF-10`) |
| 3 | **Promotions** *(Danh sách Khuyến mãi — thay thế StoreLocator)* | `PROMO` | `https://cellphones.com.vn/danh-sach-khuyen-mai` | 31 | Python Playwright (`test_promotions.py` & `demo_live_test.py`) |
| — | **TỔNG PHẠM VI CÁ NHÂN** | **3 Modules** | **CellphoneS & Smember** | **81** | **Ghost Inspector → Python Playwright** |

---

## MỤC 3. BẢNG ĐỒNG BỘ SỐ LIỆU TOÀN NHÓM 15 (CẬP NHẬT THEO `CellphoneS_Group15_Final_Presentation.pptx`)

Sau khi chuyển module thứ 3 của Lê Quang Huy từ `StoreLocator` sang `Promotions`, **15 module của 5 thành viên Nhóm 15 bao phủ 15 phân hệ hoàn toàn độc lập**:

| MSSV | Thành viên | 3 Module phụ trách | Tổng TC | Đã chạy | Passed | Failed | Skipped / Untested | Tỷ lệ Pass (Exec) | Defects |
|:---:|---|---|---:|---:|---:|---:|---:|---:|---:|
| `22130243` | **Võ Đại Thành Tài** *(NT)* | Installment (30), Trade-In (30), Checkout Form (30) | 90 | 86 | 86 | 0 | 4 | **100,00%** | 36 |
| `23130216` | **Quách Hồng Nhân** | Build PC (36), Sforum (25), Store Locator (25) | 86 | 83 | 71 | 12 | 3 | **85,54%** | 12 |
| `22130275` | **Trịnh Quang Thông** | Product Detail (28), Comparison (25), Review (30) | 83 | 82 | 81 | 1 | 1 | **98,78%** | 10 |
| `22130100` | **Lê Quang Huy** | Account Mgmt (26), Address Book (24), **Promotions (31)** | **81** | **70** | **65** | **5** | **11** | **92,86%** | **12\*** |
| `22130326` | **Phạm Vũ Tiến Vinh** | Search & Filter (23), Cart (20), Smember (20) | 63 | 63 | 61 | 2 | 0 | **96,83%** | 10\*\* |
| **TỔNG** | **Nhóm 15 (5 Thành viên)** | **15 Module độc lập (không trùng phân hệ)** | **403** | **384** | **364** | **20** | **19** | **94,79%** | **80** |

> *Ghi chú minh bạch:* **(\*) Huy:** `12` Defect thật đã xác minh (`Verified`), tách bạch hoàn toàn khỏi `8` kịch bản mô phỏng của `Promotions` (`PROMO-SIM-01`..`PROMO-SIM-08`). **(\*\*) Vinh:** `10` mục trong workbook Defects (gồm `9` mục chính thức + mục `#7` ghi chú minh họa chưa xác minh). Toàn nhóm đạt độ phủ thực thi **95,29% (`384/403`)**, tổng **80** bản ghi Defect (`32 High [40,0%] | 39 Medium [48,8%] | 9 Low [11,2%]`).

---

## MỤC 4. PHÂN TÍCH CHỨC NĂNG & QUY TẮC NGHIỆP VỤ (BUSINESS RULES)

Chi tiết đầy đủ xem tại [22130100_LeQuangHuy_FunctionAnalysis.md](22130100_LeQuangHuy_FunctionAnalysis.md) và sheet `Function Analysis` trong [Group15_22130100_LeQuangHuy.xlsx](Group15_22130100_LeQuangHuy.xlsx).

### 4.1. `AccountManagement` (`ACC` — 26 TC)
- **Luồng chính:** Truy cập `/user-info` (chưa đăng nhập redirect login) → xem hồ sơ → mở modal `Cập nhật` họ tên/giới tính → lưu và kiểm tra đồng bộ qua F5 / đăng nhập lại → mở modal `Thay đổi mật khẩu`.
- **Business Rules:** Khóa chỉ đọc các trường định danh (SĐT, Email, Ngày sinh); cập nhật thành công phải bền vững qua phiên; tránh ghi đè Lost Update đa tab (`DEF-02`) và kiểm soát hiệu lực phiên cũ sau đổi mật khẩu (`DEF-03`, `DEF-06`).

### 4.2. `AddressBook` (`ADDR` — 24 TC)
- **Luồng chính:** Xem danh sách địa chỉ → Thêm mới (Tỉnh/Thành → Quận/Huyện → Phường/Xã) → Sửa → Đặt địa chỉ mặc định → Xóa địa chỉ phụ.
- **Business Rules:** Dropdown địa giới hành chính 3 cấp phụ thuộc phân cấp; địa chỉ đầu tiên tự là mặc định; không cho xóa trực tiếp địa chỉ mặc định; hủy thao tác không lưu dữ liệu mới; ngăn thêm trùng lặp (`ADDR-14`) và khóa nút Lưu tránh double-click (`DEF-10`).

### 4.3. `Promotions` (`PROMO` — 31 TC)
- **Luồng chính:** Mở `/danh-sach-khuyen-mai` → lọc 3 nhóm ngành chính đầu trang (`Điện thoại, Tablet`, `Phụ kiện, PC`, `Gia dụng, Điện máy`) & danh mục con (`LAPTOP`, `ĐIỆN THOẠI`, `MÁY TÍNH BẢNG`, `TẤT CẢ`) → kiểm tra bộ sưu tập deal & ngành hàng lớn → sắp xếp (`Giá Thấp - Cao`, `Giá Cao - Thấp`, `Khuyến mãi HOT`, `Phổ biến`) → chuyển 4 tab Ưu đãi thanh toán → kiểm tra form `ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI`, Hỏi đáp, State đa tab/F5, phiên `.env`, Mobile `390x844` và Console/Network.
- **Business Rules:**
  - Chuyển tab/danh mục phải cập nhật danh sách sản phẩm không trùng lặp; thao tác click nhanh liên tiếp 3 danh mục phải phản ánh đúng tab cuối (không Race Condition).
  - Sắp xếp giá phải đúng thứ tự số nguyên (không lỗi so sánh chuỗi); giá khuyến mãi `<` giá niêm yết gốc và hiển thị badge `%` hợp lý.
  - Form `ĐĂNG KÝ NGAY` bắt buộc kiểm tra định dạng Email/SĐT và trạng thái tick đồng ý Chính sách bảo mật ở client trước khi gọi API backend (`PROMO-21` phát hiện `DEF-11`).

---

## MỤC 5 & 6. KỸ THUẬT THIẾT KẾ & CÁC TEST CASE TIÊU BIỂU (ĐỦ 6 NHÓM YÊU CẦU)

Toàn bộ **81 Test Cases** được thiết kế đầy đủ trong sheet `TestDesign` và các sheet `AccountManagement`, `AddressBook`, `Promotions` của [Group15_22130100_LeQuangHuy.xlsx](Group15_22130100_LeQuangHuy.xlsx). Dưới đây là các đại diện tiêu biểu cho **6 nhóm kỹ thuật kiểm thử**:

| Nhóm kỹ thuật | Mã TC tiêu biểu | Kịch bản kiểm thử | Kết quả |
|---|---|---|:---:|
| **1. Positive Testing** | `PI-05`, `ADDR-5`, `PROMO-03` | Cập nhật họ tên tiếng Việt có dấu (`PI-05`); Thêm địa chỉ đầy đủ hợp lệ (`ADDR-5`); Lọc danh mục `LAPTOP` trên trang Khuyến mãi hiển thị 20 SP đúng ngành (`PROMO-03`). | **Passed** |
| **2. Negative Testing** | `PI-06`, `ADDR-8`, `PROMO-16` | Để trống họ tên (`PI-06`); Bỏ trống toàn bộ form địa chỉ (`ADDR-8`); Nhập Email sai định dạng `abc-invalid` hiện đúng `"Bạn chưa điền đúng email"` (`PROMO-16`). | **Passed** |
| **3. Input Validation** | `PROMO-18`, `PROMO-20` | Nhập chuỗi thẻ HTML `<b>test</b>` ở form nhận tin KM vẫn thoát an toàn dưới dạng text thường (`PROMO-18`); Trim khoảng trắng thừa Email/SĐT (`PROMO-20`). | **Passed** |
| **4. Boundary Value** | `PROMO-19` / `PI-09` | Biên Email dài **255 ký tự** xử lý an toàn (`PROMO-19`: **Passed**); Biên Họ tên vượt **100 ký tự** (`101` ký tự `'A'`) không chặn tại client (`PI-09`: **Failed → `DEF-01`**). | **Passed / Failed** |
| **5. Business Logic** | `PROMO-09`, `PROMO-10` / `ADDR-14`, `PROMO-21` | Sắp xếp `Giá Thấp - Cao` / `Cao - Thấp` đúng giá số (`PROMO-09/10`: **Passed**); Cho phép thêm trùng địa chỉ 100% (`ADDR-14`: **Failed → `DEF-08`**); Bỏ tick đồng ý Chính sách bảo mật nhưng bấm `ĐĂNG KÝ NGAY` vẫn đẩy request lên backend (`PROMO-21`: **Failed → `DEF-11`**). | **Passed / Failed** |
| **6. State Mgmt & Exception** | `PROMO-26`, `PROMO-27` / `ADDR-20`, `PROMO-31` | Click nhanh 3 danh mục chống Race Condition (`PROMO-26`: **Passed**); Mở 2 tab độc lập (`PROMO-27`: **Passed**); Đổi địa chỉ mặc định chậm đồng bộ DOM (`ADDR-20`: **Failed → `DEF-09`**); Chế độ khách dính 45 lỗi Console CORS `guest-token` & 401 (`PROMO-31`: **Failed → `DEF-12`**). | **Passed / Failed** |

---

## MỤC 7 & 8. KẾ HOẠCH AUTOMATION, BẢO MẬT TEST DATA & CÁCH CHẠY SCRIPT

Chi tiết xem tại [22130100_LeQuangHuy_AutomationPlan.md](22130100_LeQuangHuy_AutomationPlan.md) và [README.md](../../Automation%20Testing%20Project%20-%20Group%2015/22130100_LeQuangHuy/README.md).

- **Chiến lược công cụ:**
  - Giai đoạn 1 (`ACC` & `ADDR`): Sử dụng **Ghost Inspector** (xuất 37 bộ `.json`/`.mp4`) kết hợp **Python Playwright** (`test_account_management.py`, `test_address_book.py`, `run_defects_and_report.py`) để tự động tái hiện `DEF-01`..`DEF-10`, sinh ảnh log (`Pillow`) và cập nhật Excel (`openpyxl`).
  - Giai đoạn 2 (`Promotions`): Khi Ghost Inspector hết trial, viết hoàn chỉnh bộ **31 Test Cases** bằng **Python 3.13 + Playwright (`playwright.sync_api`)** trong `Promotions/test_promotions.py`, kèm script chạy demo trực tiếp `Promotions/demo_live_test.py`.
- **Quản lý Test Data & An toàn trên web thật:**
  - Thông tin đăng nhập lưu trong file `.env` cục bộ (`CELLPHONES_PHONE`, `CELLPHONES_PASSWORD`), được `.gitignore` loại trừ hoàn toàn trước khi commit GitHub.
  - Dữ liệu `.json` chia sẻ đều mask bằng placeholder `${CELLPHONES_PHONE}` và `${CELLPHONES_PASSWORD}`.
  - Không đặt đơn hàng thật, không spam đăng ký/review thật, không dùng payload tấn công thực thi.
- **Lệnh chạy nhanh:**
  ```powershell
  # 1. Chạy Demo Live trực tiếp (~10s, mở Chrome thật, KHÔNG phụ thuộc .env)
  python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/demo_live_test.py"

  # 2. Chạy toàn bộ 31 Test Cases của module Promotions
  python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/test_promotions.py"

  # 3. Sinh báo cáo HTML / CSV cho 3 module
  python "Test Report - Group 15/22130100_LeQuangHuy/generate_module_reports.py"
  ```

---

## MỤC 9. QUY TRÌNH GITHUB & CẤU TRÚC LƯU TRỮ

- Làm việc trên nhánh cá nhân `QuangHuy` thuộc repository nhóm `CellphoneS_SoftwareTesting_Group15`; commit mới nhất trên nhánh `QuangHuy` là `b8f2ab5` (`feat(22130100): replace StoreLocator with Promotions`).
- Tuân thủ tuyệt đối cấu trúc 3 thư mục gốc của Nhóm 15:
  1. `Automation Testing Project - Group 15/22130100_LeQuangHuy/` — Mã nguồn Python Playwright (`AccountManagement/`, `AddressBook/`, `Promotions/`), `.gitignore`, script report & `Evidence/`.
  2. `Envidence - Group15/22130100_LeQuangHuy/` — Đầy đủ ảnh chụp từng test case (`17` ảnh `ACC`, `20` ảnh `ADDR`, `31` ảnh `PROMO`), video `.mp4`/`.webm` và thư mục `DEF/` (`DEF-01`..`DEF-12`).
  3. `Test Report - Group 15/22130100_LeQuangHuy/` — Workbook `Group15_22130100_LeQuangHuy.xlsx` (8 sheets), `22130100_LeQuangHuy_Defects.xlsx`, báo cáo `.html`/`.csv`/`.json` và bộ tài liệu Markdown.

---

## MỤC 10. KẾT QUẢ THỰC THI CHI TIẾT (81 TEST CASES CÁ NHÂN)

| STT | Chức năng | Tổng TC | Passed | Failed | Skipped | Executed | Tỷ lệ PASS (Executed) | Báo cáo chi tiết |
|:---:|---|---:|---:|---:|---:|---:|---:|---|
| 1 | **AccountManagement (`ACC`)** | 26 | 17 | 1 | 8 | 18 | **94,44%** | [HTML](AccountManagement/AccountManagement_Test_Report.html) / [CSV](AccountManagement/AccountManagement_Test_Report.csv) |
| 2 | **AddressBook (`ADDR`)** | 24 | 19 | 2 | 3 | 21 | **90,48%** | [HTML](AddressBook/AddressBook_Test_Report.html) / [CSV](AddressBook/AddressBook_Test_Report.csv) |
| 3 | **Promotions (`PROMO`)** | 31 | 29 | 2 | 0 | 31 | **93,55%** | [HTML](Promotions/Promotions_Test_Report.html) / [CSV](Promotions/Promotions_Test_Report.csv) |
| — | **TỔNG CÁ NHÂN** | **81** | **65** | **5** | **11** | **70** | **92,86%** | [Workbook 81 TC](Group15_22130100_LeQuangHuy.xlsx) |

- **5 Test Case Failed thực tế (không chỉnh sửa Expected để ép Pass):**
  1. `PI-09` (`ACC` → `DEF-01`): Nhập 101 ký tự `'A'` ở Họ và tên vẫn được DOM chấp nhận.
  2. `ADDR-14` (`ADDR` → `DEF-08`): Thêm địa chỉ trùng lặp hoàn toàn vẫn cho lưu.
  3. `ADDR-20` (`ADDR` → `DEF-09`): Nút đặt địa chỉ mặc định chậm đồng bộ trạng thái DOM sau thao tác/reload.
  4. `PROMO-21` (`PROMO` → `DEF-11`): Bỏ chọn checkbox Chính sách bảo mật nhưng bấm `ĐĂNG KÝ NGAY` vẫn gửi API request lên backend.
  5. `PROMO-31` (`PROMO` → `DEF-12`): Mở `/danh-sach-khuyen-mai` ở phiên khách sạch phát sinh `45` lỗi Console (`CORS guest-token` + API `HTTP 401`).
- **11 Test Case Skipped hợp lệ:** `3` ca OTP SMS (`CP-03`..`CP-05`) do đổi mật khẩu khi đã đăng nhập thực tế không dùng OTP; `5` ca `ACC` (`PI-04`, `PI-10`, `PI-11`, `PI-15`, `CP-11`) & `3` ca `ADDR` (`ADDR-7`, `ADDR-10`, `ADDR-15`) gộp chung kiểm chứng tương đương trong các bước liền kề.
- **Video tổng hợp Execution tua 2x (gộp đủ 3 chức năng):** `Demo_Videos_22130100/All_3_Functions_TestExecution_2x.webm` (`00:06:07.80`, `118.94 MB`).

---

## MỤC 11. PHÂN TÍCH DEFECT & DEMO TRỰC TIẾP

### 11.1. Tổng hợp 12 Defect Thật Đã Xác Minh (`Verified`: `9 High/P1`, `3 Medium/P2`)

| Defect ID | Tiêu đề lỗi | Module (TC) | Severity / Priority | Minh chứng chính |
|:---:|---|---|:---:|---|
| **DEF-01** | Họ tên vượt giới hạn 100 ký tự vẫn được chấp nhận | `ACC` (`PI-09`) | Medium / P2 | `AccountManagement/DEF/DEF-01_*` |
| **DEF-02** | Cập nhật từ hai tab gây ghi đè dữ liệu (Lost Update) | `ACC` (`T05`) | High / P1 | `AccountManagement/DEF/DEF-02_*` |
| **DEF-03** | Phiên cũ có thể tiếp tục thao tác sau khi đổi mật khẩu | `ACC` (`T07`) | High / P1 | `AccountManagement/DEF/DEF-03_*` |
| **DEF-04** | Mật khẩu cũ & cảnh báo brute-force sau đổi mật khẩu | `ACC` (`T08`) | High / P1 | `AccountManagement/DEF/DEF-04_*` |
| **DEF-05** | Quy tắc độ dài mật khẩu mâu thuẫn giữa các màn hình & lỗi chính tả | `ACC` (`T09`) | Medium / P2 | `AccountManagement/DEF/DEF-05_*` |
| **DEF-06** | Phiên hết hạn nhưng thao tác lưu không redirect chuẩn về Login | `ACC` (`T12`) | High / P1 | `AccountManagement/DEF/DEF-06_*` |
| **DEF-07** | Đổi mật khẩu trùng mật khẩu hiện tại không chặn tại client | `ACC` (`T10`) | High / P1 | `AccountManagement/DEF/DEF-07_*` |
| **DEF-08** | Cho phép thêm địa chỉ trùng lặp 100% với địa chỉ đã lưu | `ADDR` (`ADDR-14`) | High / P1 | `AddressBook/DEF/DEF-08_*` |
| **DEF-09** | Chuyển địa chỉ mặc định chậm đồng bộ trạng thái DOM/reload | `ADDR` (`ADDR-20`) | High / P1 | `AddressBook/DEF/DEF-09_*` |
| **DEF-10** | Nhấn Lưu liên tiếp (double-click) gửi trùng API tạo 2 bản ghi | `ADDR` (`T19`) | High / P1 | `AddressBook/DEF/DEF-10_*` |
| **DEF-11** | Form Nhận tin KM vẫn gửi request lên backend khi chưa tick đồng ý Chính sách bảo mật | `PROMO` (`PROMO-21`) | **High / P1** | `Promotions/DEF/DEF-11_*` |
| **DEF-12** | Trang Khuyến mãi phát sinh 45 lỗi Console (`CORS guest-token` & `HTTP 401`) ở chế độ khách | `PROMO` (`PROMO-31`) | **Medium / P2** | `Promotions/DEF/DEF-12_*` |

### 11.2. Phân Tích Chuyên Sâu & Đề Xuất Khắc Phục 3 Cụm Lỗi Tiêu Biểu
1. **Cụm Promotions (`DEF-11` & `DEF-12` — phát hiện ngày 05/12/2026):**
   - *`DEF-11` (PROMO-21, High/P1):* Bỏ tick checkbox đồng ý Chính sách bảo mật trong `ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI` nhưng bấm `ĐĂNG KÝ NGAY` vẫn dispatch API request lên backend (trả toast từ server `'Xin lỗi! Số điện thoại hoặc email của quý khách đã từng đăng ký chương trình này.'`). → **Khắc phục:** Chặn ngay tại client (`if (!isAgreed)`) kèm thông báo inline và xác thực thêm cờ `consentAccepted` trên backend.
   - *`DEF-12` (PROMO-31, Medium/P2):* Khi truy cập `/danh-sach-khuyen-mai` ở chế độ khách, DevTools Console ghi nhận `45` lỗi gồm CORS Policy chặn `api.smember.com.vn/sso/v1/auth/guest-token` và `HTTP 401` tại `/session`, `/minigame-flip-card/vouchers/list`, `/v6/calculate-trade-in`. → **Khắc phục:** Cấu hình header `Access-Control-Allow-Origin` cho `https://cellphones.com.vn` trên API Gateway SSO và trì hoãn gọi các endpoint cá nhân hóa tới khi có phiên hợp lệ.
2. **Cụm Account Management (`DEF-01`, `DEF-02`, `DEF-03`):**
   - Bổ sung `maxlength="100"` & validation Backend DTO (`DEF-01`); dùng `PATCH` dirty-fields + `ETag/version` chống Lost Update (`DEF-02`); lưu mốc `password_changed_at` để thu hồi refresh/access token cũ khi đổi mật khẩu (`DEF-03`).
3. **Cụm Address Book (`DEF-08`, `DEF-09`, `DEF-10`):**
   - Khóa nút Lưu bằng cờ `isSubmitting` chống double-click (`DEF-10`), kiểm tra trùng tổ hợp địa chỉ trước khi insert (`DEF-08`), và đồng bộ optimistic UI kèm state xác nhận từ server khi đổi mặc định (`DEF-09`).

### 11.3. Tách Bạch Kịch Bản Mô Phỏng Rủi Ro (`Simulated` — Không Gộp Vào Defect Thật)
- Ngoài **12 Defect thật (`Verified`)**, sheet `Promotions_Simulated` trong [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx) ghi nhận riêng **8 kịch bản mô phỏng (`PROMO-SIM-01`..`PROMO-SIM-08`, trạng thái `Pending Verification (Simulated)`)** nhằm minh họa quy trình viết defect report và kiểm chứng cho các tình huống rủi ro (lỗi lọc danh mục, sai thứ tự giá, sai badge `%`, Race Condition, render HTML, lệch giá trang chi tiết, tràn ngang Mobile `390x844`, trùng lặp sản phẩm). Các kịch bản này **không tính vào số lượng defect hợp lệ của bài tập**.

### 11.4. Kịch Bản Demo Chạy Test Trực Tiếp (Safe Live Demo)
- Thực thi bằng lệnh:
  ```powershell
  python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/demo_live_test.py"
  ```
- Script tự mở Chromium thật (~10 giây, **không cần `.env`**, không tạo đơn hàng/spam thật) chạy trực tiếp 3 kịch bản đại diện:
  1. `PROMO-03` → **PASS** (lọc `LAPTOP` trả về 20 sản phẩm).
  2. `PROMO-21` → **FAIL** (tái hiện trực tiếp **`DEF-11`** trên UI thật).
  3. `PROMO-31` → **FAIL** (tái hiện trực tiếp **`DEF-12`** bắt lỗi CORS/401 từ Console & Network).

---

## MỤC 12. KẾT LUẬN & BÀI HỌC KINH NGHIỆM

1. **Hoàn thành trọn vẹn 100% phạm vi cá nhân (81 TC trên 3 module độc lập)** và góp phần đưa tỷ lệ Pass thực thi toàn Nhóm 15 lên **94,79% (`364/384`)** với 15 phân hệ hoàn toàn không trùng lặp.
2. **Làm chủ công cụ Automation:** Linh hoạt chuyển từ Ghost Inspector (khi hết hạn trial) sang Python Playwright, giúp kiểm soát sâu Console, Network, đa tab và Responsive `390x844`.
3. **Kỷ luật trung thực & Bảo mật QA:** Giữ nguyên kết quả thực thi thật (`65 Passed | 5 Failed | 11 Skipped`), tách bạch `12 Verified Defects` khỏi `8 Simulated Scenarios`, bảo mật `.env` qua `.gitignore` và chuẩn hóa đầy đủ 3 thư mục của Nhóm 15.

---

### Phụ Lục — Đường Dẫn Tài Liệu & Minh Chứng Liên Quan
- **Presentation Nhóm 15 (đã cập nhật 22 slide):** `CellphoneS_Group15_Final_Presentation.pptx`
- **Workbook 81 Test Cases:** [Group15_22130100_LeQuangHuy.xlsx](Group15_22130100_LeQuangHuy.xlsx)
- **Workbook & Báo cáo Defect:** [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx) | [22130100_LeQuangHuy_Defect_Report.md](22130100_LeQuangHuy_Defect_Report.md)
- **Kịch bản & Hướng dẫn thuyết trình:** [22130100_LeQuangHuy_Presentation_Script.md](22130100_LeQuangHuy_Presentation_Script.md) | [22130100_LeQuangHuy_Presentation_Guide.md](22130100_LeQuangHuy_Presentation_Guide.md)
- **Video Execution tua 2x:** `Demo_Videos_22130100/All_3_Functions_TestExecution_2x.webm`
