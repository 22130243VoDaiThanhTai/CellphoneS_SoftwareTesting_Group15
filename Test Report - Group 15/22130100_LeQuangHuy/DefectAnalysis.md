# Defect Analysis & Suggested Fixes — Lê Quang Huy (22130100), Group 15

Tài liệu phân tích chuyên sâu lỗi theo yêu cầu **Mục 3.8 (Assignment 10)** và **Mục 11 (Final Presentation)**, liên kết trực tiếp với [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx) và [22130100_LeQuangHuy_Defect_Report.md](22130100_LeQuangHuy_Defect_Report.md).

---

## 1. Thống Kê & Phân Loại (Tách Bạch Thật vs Mô Phỏng)

### 1.1. Defect Thật Đã Xác Minh (`Verified` – Có Ảnh & Log Minh Chứng): **11 Defects**
- **Theo Chức năng:**
  - `AccountManagement`: **7 Defects** (`DEF-01`..`DEF-07`)
  - `AddressBook`: **3 Defects** (`DEF-08`..`DEF-10`)
  - `StoreLocator`: **1 Defect** (`DEF-11` — phát hiện thực tế ngày 02/12/2026)
- **Theo Severity & Priority:**
  - **High / P1:** **9 Defects** (`DEF-02`, `DEF-03`, `DEF-04`, `DEF-06`, `DEF-07`, `DEF-08`, `DEF-09`, `DEF-10`, `DEF-11`)
  - **Medium / P2:** **2 Defects** (`DEF-01`, `DEF-05`)
- **Theo Nhóm lỗi (Assignment 10 Section 3.6):**
  - *Input Validation & Boundary Value Defects:* `DEF-01`, `DEF-05`
  - *State Management & Concurrency Defects:* `DEF-02`, `DEF-06`, `DEF-09`
  - *Authentication & Session Security Defects:* `DEF-03`, `DEF-04`, `DEF-07`
  - *Business Logic & Double-Submit Defects:* `DEF-08`, `DEF-10`
  - *3rd-Party Integration / Exception Handling Defects:* `DEF-11`

### 1.2. Kịch Bản Mô Phỏng Rủi Ro (`Pending Verification - Simulated` – Chưa Xác Minh): **10 Kịch Bản**
- Tách riêng tại sheet `StoreLocator_Simulated` (`SL-SIM-01`..`SL-SIM-10`) xây dựng từ 31 test cases `SL-01`..`SL-31`.
- **Nguyên tắc chất lượng:** Không cộng gộp vào danh sách 11 Defect `Verified`, giữ nguyên nhãn `Pending Verification (Simulated)` để phản ánh đúng hiện trạng website đã hoàn thiện logic nghiệp vụ ở các luồng đó.

---

## 2. Phân Tích Chuyên Sâu 5 Defect Tiêu Biểu & Đề Xuất Khắc Phục

| Defect ID | Tóm tắt hiện tượng & Ảnh hưởng (Impact) | Nguyên nhân gốc rễ giả định (Root Cause) | Đề xuất khắc phục (Suggested Fixes) | Rủi ro còn tồn tại (Residual Risks) |
|---|---|---|---|---|
| **DEF-11** *(StoreLocator)* | Trang `/dia-chi-cua-hang` treo vĩnh viễn spinner `.lds-ring`, dropdown `#boxSearchProvince` chỉ có 1 option, khiến **20/31 TC** không tra cứu được cửa hàng dù GraphQL `LIST_PROVINCE` & `GetDataMap4d` trả HTTP 200. | `0ce44b1.js` gọi `new map4d.Map(...)` trong `initMap()` không kiểm tra `typeof map4d !== 'undefined'`. Khi `api.map4d.vn` timeout (`ERR_CONNECTION_TIMED_OUT`), `mounted()` ném `ReferenceError` làm ngắt luồng trước `getNearStore()`, `getListProvince()` và `isLoading = false`. | Bọc `initMap()` trong `try/catch` và kiểm tra `typeof map4d !== 'undefined'`; tách độc lập bước tải danh sách cửa hàng & dropdown tỉnh từ GraphQL (`finally { isLoading = false }`) để người dùng vẫn tìm cửa hàng dạng text/list khi bản đồ lỗi. | Nếu mạng người dùng chặn domain bản đồ bên thứ ba, chỉ phần bản đồ trực quan bị ẩn nhưng chức năng cốt lõi vẫn hoạt động 100%. |
| **DEF-01** *(Account Management)* | Ô Họ và tên chấp nhận nhập chuỗi **101 ký tự `'A'`** (`PI-09`) mà không báo lỗi validation hay giới hạn độ dài tại client. | Thiếu thuộc tính `maxlength="100"` trên `<input name="name">` và thiếu rule kiểm tra độ dài tối đa ở form schema trước khi gửi API. | Bổ sung `maxlength="100"` và thông báo inline validation ngay khi vượt biên 100 ký tự ở cả Frontend (Vue/React) và Backend DTO validation (HTTP 400). | Chuỗi quá dài có thể gây tràn bố cục header hiển thị tên hoặc cắt xén dữ liệu ở database nếu backend giới hạn varchar ngắn hơn. |
| **DEF-02** *(Account Management)* | Mở 2 tab hồ sơ cùng lúc: Tab A đổi Họ tên và lưu; Tab B sửa Giới tính từ snapshot cũ và lưu → dữ liệu Họ tên mới của Tab A bị **ghi đè ngược lại dữ liệu cũ (Lost Update)**. | Form submit toàn bộ object thông tin cá nhân (`PUT/POST` full entity) thay vì chỉ gửi các trường thay đổi (`PATCH`), và không kiểm tra `version` / `updated_at` (Optimistic Locking). | Chỉ gửi các field thực sự thay đổi (dirty fields) qua `PATCH`, hoặc bổ sung `ETag`/`version` timestamp ở backend để trả lỗi `409 Conflict` nhắc người dùng tải lại trang. | Khi người dùng thao tác đồng thời trên Web và App di động Smember cùng lúc vẫn cần kiểm thử tích hợp thêm. |
| **DEF-03** *(Account Management)* | Sau khi đổi mật khẩu thành công ở Trình duyệt A, phiên đăng nhập cũ ở Trình duyệt B **không bị thu hồi**, vẫn tiếp tục truy cập và cập nhật dữ liệu bình thường. | Hệ thống sử dụng JWT/session token không có cơ chế kiểm tra `password_changed_at` hoặc danh sách thu hồi (token blacklist / refresh-token revocation) khi đổi mật khẩu. | Lưu thời điểm `password_changed_at` trong DB/Redis; khi đổi mật khẩu thành công, vô hiệu hóa các refresh token cũ và từ chối access token có `iat < password_changed_at` (trừ phiên hiện tại nếu chọn giữ). | Nếu chỉ thu hồi ở server mà client không xử lý `401 Unauthorized` mượt, tab B có thể hiển thị thông báo lỗi chung thay vì tự redirect về Login. |
| **DEF-08** & **DEF-10** *(Address Book)* | Hệ thống cho phép thêm **nhiều địa chỉ trùng lặp 100%** (`DEF-08` – `ADDR-14`), đồng thời nút Lưu không disable ngay khi click khiến double-click gửi trùng 2 API tạo 2 bản ghi giống hệt (`DEF-10`). | Frontend không chặn click lặp (`isSubmitting` loading state) khi gửi request; Backend không hash/check trùng tổ hợp `(user_id, address, province_id, district_id, ward_id, phone)`. | 1) Khóa nút `Lưu` ngay khi `onSubmit` bằng cờ `isSubmitting` hoặc `Idempotency-Key` header.<br>2) Kiểm tra trùng lặp địa chỉ hiện có trước khi insert ở DB và cảnh báo thân thiện cho người dùng. | Người dùng vô tình chọn nhầm địa chỉ cũ chưa cập nhật SĐT hoặc tạo rác dữ liệu trong danh sách giao hàng khi thanh toán. |

---

## 3. Hướng Dẫn Tái Hiện Trực Tiếp Khi Bảo Vệ (Safe Live Demo)

Để đảm bảo an toàn khi thuyết trình trực tiếp trước giảng viên (không cần tạo đơn hàng hay lộ mật khẩu):
1. **Demo nhanh nhất – `DEF-11` (StoreLocator, 0 cần đăng nhập):**
   - Mở `https://cellphones.com.vn/dia-chi-cua-hang` trên Chrome → mở DevTools (`F12` → Console & Network) → quan sát `ReferenceError: map4d is not defined`, spinner `.lds-ring` xoay liên tục và dropdown `#boxSearchProvince` rỗng dù GraphQL `GetDataMap4d` trả `200 OK` (hoặc chạy `python ".../StoreLocator/test_store_locator.py"`).
2. **Demo tái hiện `DEF-01` (AccountManagement, dùng tài khoản `.env`):**
   - Chạy `python "Automation Testing Project - Group 15/22130100_LeQuangHuy/run_defects_and_report.py"` (hoặc trình bày trực tiếp bước nhập 101 ký tự `'A'` tại ô Họ tên trang `/user-info` và đối chiếu ảnh `DEF-01_step2_ui.png`, `DEF-01_result_ui.png`).
