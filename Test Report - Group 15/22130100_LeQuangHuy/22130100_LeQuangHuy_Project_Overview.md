# Project Overview, Website & GitHub Workflow — Lê Quang Huy (22130100)

Tài liệu bổ trợ cho **Mục 1, 2, 3 và 9** trong cấu trúc Presentation Final Project (Software Testing – Group 15), tổng hợp phạm vi và đóng góp cá nhân của **Lê Quang Huy (MSSV: 22130100)**.

---

## 1. Project Introduction (Giới thiệu dự án)

- **Tên dự án:** Kiểm thử tự động hệ thống thương mại điện tử CellphoneS (`CellphoneS_SoftwareTesting_Group15`).
- **Mục tiêu cá nhân:** Áp dụng quy trình kiểm thử phần mềm hoàn chỉnh (Phân tích chức năng → Thiết kế Test Design → Viết Test Cases → Lập Automation Test Plan → Triển khai Automation Scripts → Thu thập Evidence/Reports → Phát hiện & Phân tích Defect) trên website thực tế đang vận hành trực tuyến.
- **Quy mô phần cá nhân:** **03 chức năng độc lập**, tổng cộng **81 Test Cases**, **11 Defect thật (`Verified`)** kèm ảnh/log minh chứng và **10 kịch bản giả lập rủi ro (`Pending Verification - Simulated`)** tách biệt.
- **Công nghệ sử dụng:**
  - **Ghost Inspector** (Giai đoạn đầu: ghi & quản lý test suite dạng `.json` cho `AccountManagement` và `AddressBook`).
  - **Python 3.13 + Playwright (`playwright.sync_api`)** (Chuyển sang Playwright cho toàn bộ `StoreLocator` 31 cases sau khi Ghost Inspector hết hạn trial, và chạy tự động tái hiện `DEF-01`..`DEF-10`).
  - **OpenPyXL & Pillow:** Tự động cập nhật bảng Excel, sinh ảnh terminal log và nhúng ảnh preview minh chứng.
  - **Git & GitHub:** Quản lý mã nguồn theo nhánh cá nhân (`QuangHuy`) và Pull Request.

---

## 2. Website Overview (Tổng quan Website kiểm thử)

- **Hệ thống mục tiêu:**
  - Website bán lẻ chính thức: `https://cellphones.com.vn/`
  - Hệ thống tài khoản thành viên Smember (SSO OAuth): `https://smember.com.vn/user-info`
  - Hệ thống tra cứu cửa hàng toàn quốc: `https://cellphones.com.vn/dia-chi-cua-hang`
- **Đặc điểm kiến trúc liên quan tới 3 chức năng phụ trách:**
  1. **Phân hệ Smember (`AccountManagement` & `AddressBook`):** Dùng cơ chế đăng nhập tập trung tại `smember.com.vn` (OAuth exchange với `cellphones.com.vn`), thao tác cập nhật hồ sơ cá nhân, đổi mật khẩu qua modal và quản lý sổ địa chỉ giao hàng với dropdown hành chính 3 cấp.
  2. **Phân hệ Hệ thống cửa hàng (`StoreLocator`):** Sử dụng Nuxt/Vue SPA gọi GraphQL (`LIST_PROVINCE`, `GetDataMap4d` lấy ~186 cửa hàng CellphoneS) kết hợp SDK bản đồ bên thứ ba (`Map4D`) và liên kết chéo với luồng chọn "Nhận tại cửa hàng" trên giỏ hàng.

---

## 3. Individual Work Distribution (Phân công & Khối lượng cá nhân)

*(Phần bảng phân công đầy đủ các thành viên do nhóm trưởng tổng hợp ở tài liệu chung; dưới đây là chi tiết khối lượng phụ trách của riêng **Lê Quang Huy – 22130100**).*

| STT | Chức năng (`Module Code`) | URL / Mục tiêu kiểm thử | Số lượng TC | Công cụ triển khai chính | Kết quả thực thi gần nhất |
|:---:|---|---|---:|---|---|
| 1 | **AccountManagement (`ACC`)** | `https://smember.com.vn/user-info` (Hồ sơ & Đổi mật khẩu) | 26 | Ghost Inspector (`.json`) + Python Playwright (Defects) | 17 Passed, 1 Failed, 8 Skipped |
| 2 | **AddressBook (`ADDR`)** | `https://smember.com.vn/user-info` (Sổ địa chỉ giao hàng) | 24 | Ghost Inspector (`.json`) + Python Playwright (Defects) | 19 Passed, 2 Failed, 3 Skipped |
| 3 | **StoreLocator (`SL`)** | `https://cellphones.com.vn/dia-chi-cua-hang` | 31 | Python Playwright (`test_store_locator.py`) | 10 Passed, 20 Failed (`DEF-11`), 1 Skipped |
| — | **Tổng cá nhân** | **03 chức năng** | **81** | **Ghost Inspector + Playwright + Python** | **46 Passed / 23 Failed / 12 Skipped** |

---

## 9. GitHub Workflow & Project Integration (Quy trình GitHub cá nhân)

- **Repository chung của nhóm:** `https://github.com/22130243VoDaiThanhTai/CellphoneS_SoftwareTesting_Group15.git`
- **Nhánh làm việc riêng (Personal Branch):** `QuangHuy` (tách từ `main`).
- **Quy tắc bảo mật & vệ sinh mã nguồn:**
  - Tạo file `.gitignore` riêng trong `Automation Testing Project - Group 15/22130100_LeQuangHuy/.gitignore` để loại trừ `.env`, `.env.*`, `*.log`, `__pycache__/`, `node_modules/`.
  - Toàn bộ file `.json` xuất từ Ghost Inspector đã được chuẩn hóa ẩn thông tin tài khoản thành placeholder `${CELLPHONES_PHONE}` và `${CELLPHONES_PASSWORD}` trước khi commit.
- **Lịch sử Commit chia rõ theo từng giai đoạn (Milestones):**
  1. Commit nền tảng (`f78a98d`): Đưa scripts Defect, evidence và báo cáo của `AccountManagement` + `AddressBook` lên nhánh `QuangHuy`.
  2. Milestone 1 (`a2f4132`): Tạo bộ **81 Test Cases** Excel, `FunctionAnalysis.md`, `AutomationPlan.md`.
  3. Milestone 2 (`8feef84`): Xây dựng script Playwright `StoreLocator` và thu thập **31 ảnh chụp thực tế**.
  4. Milestone 3 (`d514b43`): Xuất báo cáo HTML/CSV/JSON `StoreLocator`, `TestExecutionReport.md`, cập nhật `Defects.xlsx` (tách rõ Defect thật & Mô phỏng), và `README.md` cá nhân.
  5. Milestone bổ sung Presentation 12/12 mục: Tài liệu Overview, giải trình Implementation, `DefectAnalysis.md` và `Presentation_Guide.md`.
- **Tích hợp (Integration):** Thực hiện `git pull origin main` để đồng bộ cấu trúc 3 thư mục gốc (`Automation Testing Project - Group 15`, `Envidence - Group15`, `Test Report - Group 15`) và tạo **Pull Request từ nhánh `QuangHuy` vào `main`** để nhóm trưởng review và merge.
