# Defect Analysis & Suggested Fixes — Lê Quang Huy (22130100), Group 15

Tài liệu phân tích chuyên sâu lỗi theo yêu cầu **Mục 3.8 (Assignment 10)** và **Mục 11 (Final Presentation)**, liên kết trực tiếp với [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx) và [22130100_LeQuangHuy_Defect_Report.md](22130100_LeQuangHuy_Defect_Report.md).

---

## 1. Thống Kê & Phân Loại (Tách Bạch Thật vs Mô Phỏng)

### 1.1. Defect Thật Đã Xác Minh (`Verified` – Có Ảnh & Log Minh Chứng): **12 Defects**
- **Theo Chức năng:**
  - `AccountManagement`: **7 Defects** (`DEF-01`..`DEF-07`)
  - `AddressBook`: **3 Defects** (`DEF-08`..`DEF-10`)
  - `Promotions`: **2 Defects** (`DEF-11`, `DEF-12` — phát hiện thực tế ngày 05/12/2026)
- **Theo Severity & Priority:**
  - **High / P1:** **9 Defects** (`DEF-02`, `DEF-03`, `DEF-04`, `DEF-06`, `DEF-07`, `DEF-08`, `DEF-09`, `DEF-10`, `DEF-11`)
  - **Medium / P2:** **3 Defects** (`DEF-01`, `DEF-05`, `DEF-12`)
- **Theo Nhóm lỗi (Assignment 10 Section 3.6):**
  - *Input Validation & Boundary Value Defects:* `DEF-01`, `DEF-05`
  - *State Management & Concurrency Defects:* `DEF-02`, `DEF-06`, `DEF-09`
  - *Authentication & Session Security Defects:* `DEF-03`, `DEF-04`, `DEF-07`
  - *Business Logic & Double-Submit / Consent Defects:* `DEF-08`, `DEF-10`, `DEF-11`
  - *3rd-Party / API CORS & Console Error Defects:* `DEF-12`

### 1.2. Kịch Bản Mô Phỏng Rủi Ro (`Pending Verification - Simulated` – Chưa Xác Minh): **8 Kịch Bản**
- Tách riêng tại sheet `Promotions_Simulated` (`PROMO-SIM-01`..`PROMO-SIM-08`) xây dựng từ 31 test cases `PROMO-01`..`PROMO-31`.
- **Nguyên tắc chất lượng:** Không cộng gộp vào danh sách 12 Defect `Verified`, giữ nguyên nhãn `Pending Verification (Simulated)` để phản ánh trung thực kết quả kiểm thử.

---

## 2. Phân Tích Chuyên Sâu 5 Defect Tiêu Biểu & Đề Xuất Khắc Phục

| Defect ID | Tóm tắt hiện tượng & Ảnh hưởng (Impact) | Nguyên nhân gốc rễ giả định (Root Cause) | Đề xuất khắc phục (Suggested Fixes) | Rủi ro còn tồn tại (Residual Risks) |
|---|---|---|---|---|
| **DEF-11** *(Promotions)* | Tại form `ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI` trên `/danh-sach-khuyen-mai`, dù người dùng **bỏ chọn checkbox đồng ý Chính sách bảo mật**, bấm `ĐĂNG KÝ NGAY` vẫn gọi API gửi dữ liệu lên server (`PROMO-21`). | Client thiếu điều kiện chặn (`if (!isAgreed) return;`) ở hàm `onSubmit` trước khi dispatch request, hoặc chỉ đặt `sr-only` checkbox phục vụ giao diện mà chưa ràng buộc validation form schema. | Chặn gửi request tại client ngay khi checkbox chưa `checked` (hoặc disable nút `ĐĂNG KÝ NGAY` kèm thông báo inline rõ ràng); đồng thời gửi kèm cờ `consentAccepted: true` để backend xác thực lại. | Người dùng đăng ký nhận tin khi chưa xác nhận điều khoản bảo mật có thể vi phạm quy định thu thập thông tin cá nhân và gây spam API không cần thiết. |
| **DEF-12** *(Promotions)* | Khi người dùng vãng lai (chưa đăng nhập) truy cập `/danh-sach-khuyen-mai`, Console phát sinh **45 lỗi**, nổi bật là CORS Policy chặn `api.smember.com.vn/sso/v1/auth/guest-token` và `HTTP 401` từ `/session`. | Frontend bootstrap gọi tự động `createGuestToken()` cross-origin tới domain Smember chưa cấu hình header `Access-Control-Allow-Origin: https://cellphones.com.vn`, đồng thời kích hoạt sớm các endpoint yêu cầu session ở chế độ khách. | Cấu hình đúng CORS whitelist trên API Gateway của `api.smember.com.vn` cho domain `cellphones.com.vn`; chỉ gọi các API cá nhân hóa (`/session`, `/vouchers/list`) khi đã có token phiên hợp lệ. | Dù giao diện danh sách khuyến mãi vẫn hiển thị được, lỗi CORS/401 hàng loạt làm tăng log nhiễu và có thể ảnh hưởng các tiện ích cá nhân hóa khách vãng lai. |
| **DEF-01** *(Account Management)* | Ô Họ và tên chấp nhận nhập chuỗi **101 ký tự `'A'`** (`PI-09`) mà không báo lỗi validation hay giới hạn độ dài tại client. | Thiếu thuộc tính `maxlength="100"` trên `<input name="name">` và thiếu rule kiểm tra độ dài tối đa ở form schema trước khi gửi API. | Bổ sung `maxlength="100"` và thông báo inline validation ngay khi vượt biên 100 ký tự ở cả Frontend và Backend DTO validation (HTTP 400). | Chuỗi quá dài có thể gây tràn bố cục header hiển thị tên hoặc cắt xén dữ liệu ở database. |
| **DEF-02** *(Account Management)* | Mở 2 tab hồ sơ cùng lúc: Tab A đổi Họ tên và lưu; Tab B sửa Giới tính từ snapshot cũ và lưu → dữ liệu Họ tên mới của Tab A bị **ghi đè ngược lại dữ liệu cũ (Lost Update)**. | Form submit toàn bộ object thông tin cá nhân (`PUT/POST` full entity) thay vì chỉ gửi các trường thay đổi (`PATCH`), và không kiểm tra `version` / `updated_at`. | Chỉ gửi các field thực sự thay đổi (dirty fields) qua `PATCH`, hoặc bổ sung `ETag`/`version` timestamp ở backend để trả `409 Conflict`. | Thao tác đồng thời trên Web và App di động Smember cùng lúc vẫn cần kiểm thử tích hợp thêm. |
| **DEF-08** & **DEF-10** *(Address Book)* | Cho phép thêm **nhiều địa chỉ trùng lặp 100%** (`DEF-08` – `ADDR-14`), đồng thời nút Lưu không disable ngay khi click khiến double-click gửi trùng 2 API tạo 2 bản ghi giống hệt (`DEF-10`). | Frontend không khóa click lặp (`isSubmitting`) khi gửi request; Backend không kiểm tra trùng tổ hợp địa chỉ đã lưu của user. | Khóa nút `Lưu` ngay khi `onSubmit` bằng cờ `isSubmitting`; kiểm tra trùng lặp địa chỉ hiện có trước khi insert ở DB và cảnh báo thân thiện. | Tạo rác dữ liệu địa chỉ giao hàng và chọn nhầm địa chỉ cũ khi thanh toán. |

---

## 3. Hướng Dẫn Tái Hiện Trực Tiếp Khi Bảo Vệ (Safe Live Demo)

1. **Demo nhanh nhất – `Promotions` (`demo_live_test.py`, ~25s, không cần `.env`):**
   - Chạy `python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/demo_live_test.py"`. Trình duyệt Chrome tự mở `/danh-sach-khuyen-mai`, chạy `PROMO-03` (lọc LAPTOP → PASS), `PROMO-21` (bỏ tick điều khoản vẫn gọi API → FAIL `DEF-11`), và `PROMO-31` (bắt 45 Console errors CORS/401 → FAIL `DEF-12`).
2. **Demo tái hiện `DEF-01..10` (`AccountManagement` & `AddressBook`, dùng tài khoản `.env`):**
   - Chạy `python "Automation Testing Project - Group 15/22130100_LeQuangHuy/run_defects_and_report.py"` hoặc đối chiếu ảnh `DEF-01..DEF-12` trong thư mục `Envidence - Group15/22130100_LeQuangHuy/`.
