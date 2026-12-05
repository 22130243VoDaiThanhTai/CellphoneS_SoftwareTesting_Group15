# CellphoneS Software Testing — Automation Testing Project (Group 15)

> **Dự án cuối kỳ môn Kiểm thử phần mềm (Software Testing)** — **Group 15** (`CellphoneS_SoftwareTesting_Group15`)  
> **Giảng viên hướng dẫn / Reviewer:** Trần Thị Thanh Nga  
> **Website được kiểm thử (AUT):** [CellphoneS (`https://cellphones.com.vn`)](https://cellphones.com.vn) & [Smember (`https://smember.com.vn`)](https://smember.com.vn)  
> **Repository:** [https://github.com/22130243VoDaiThanhTai/CellphoneS_SoftwareTesting_Group15](https://github.com/22130243VoDaiThanhTai/CellphoneS_SoftwareTesting_Group15)

---

## Mục lục

1. [Project Overview (Tổng quan dự án)](#1-project-overview-tổng-quan-dự-án)
2. [Website được kiểm thử](#2-website-được-kiểm-thử)
3. [Danh sách thành viên](#3-danh-sách-thành-viên)
4. [Công nghệ và công cụ sử dụng](#4-công-nghệ-và-công-cụ-sử-dụng)
5. [Cấu trúc thư mục](#5-cấu-trúc-thư-mục)
6. [Hướng dẫn cài đặt và cấu hình](#6-hướng-dẫn-cài-đặt-và-cấu-hình)
7. [Hướng dẫn chạy Test Scripts của từng thành viên](#7-hướng-dẫn-chạy-test-scripts-của-từng-thành-viên)
8. [Hướng dẫn chạy toàn bộ Test Suite](#8-hướng-dẫn-chạy-toàn-bộ-test-suite)
9. [Hướng dẫn xem Test Reports và Screenshots](#9-hướng-dẫn-xem-test-reports-và-screenshots)

---

## 1. Project Overview (Tổng quan dự án)

**CellphoneS_SoftwareTesting_Group15** là dự án kiểm thử phần mềm toàn diện do **5 thành viên Nhóm 15** thực hiện trực tiếp trên hệ thống thương mại điện tử **CellphoneS** (`https://cellphones.com.vn` và cổng tài khoản `https://smember.com.vn`).

### Mục tiêu và quy trình thực hiện

- Áp dụng đầy đủ vòng đời kiểm thử phần mềm: **Function Analysis → Test Design & Test Scenarios → Test Cases (Workbook Excel) → Automation Test Plan → Automation Scripts → Test Execution & Evidence Collection → Defect Analysis & Reporting**.
- Bao phủ đồng thời **Manual Testing** và **End-to-End (E2E) Automation Testing** với các kỹ thuật kiểm thử: **Positive**, **Negative**, **Boundary Value Analysis**, **Equivalence Partitioning**, **Input Validation**, **Business Logic**, **State Management**, **Exception Handling**, **Accessibility (Keyboard/ARIA)** và **Responsive (Desktop & Mobile)**.
- Quản lý mã nguồn theo quy trình GitHub nhánh cá nhân → Pull Request → tích hợp vào `main` theo cấu trúc chuẩn **3 thư mục gốc** (`Automation Testing Project - Group 15/`, `Test Report - Group 15/`, `Envidence - Group15/`).

### Quy mô dự án trên nhánh `main`

- **Tổng số thành viên:** **5 thành viên** (mỗi thành viên phụ trách **3 chức năng** độc lập).
- **Tổng số Test Cases theo workbook của 5 thành viên:** **403 Test Cases** (`90 + 83 + 81 + 63 + 86`).
- **Tổng số bản ghi Defect trong báo cáo 5 thành viên:** **79 bản ghi** (`36 + 10 + 11 + 10 + 12`, đã tách riêng 10 kịch bản mô phỏng `SL-SIM-01..10` của `22130100` và ghi chú 1 mục chưa xác minh `#7` của `22130326`).

### Quy tắc an toàn kiểm thử trên môi trường thật (Production)

- **Không tạo đơn hàng hay thanh toán thật:** Mọi kịch bản Checkout, Trả góp, Giỏ hàng, Thu cũ đổi mới và Build PC đều dừng trước bước xác nhận đặt hàng/thanh toán; các thao tác thêm thử sản phẩm vào giỏ đều hoàn tác sạch sau khi kiểm tra.
- **Bảo mật tài khoản kiểm thử:** Không commit mật khẩu, cookie, `storageState`, OTP hoặc dữ liệu cá nhân thật vào repository. Các luồng cần đăng nhập Smember sử dụng biến môi trường (`.env` nằm trong `.gitignore`) hoặc phiên CDP thủ công cục bộ.
- **Tôn trọng cơ chế bảo vệ website:** Không vượt CAPTCHA/OAuth, không brute-force, không thực thi payload tấn công; tự động dừng suite khi gặp HTTP 403/CAPTCHA.
- **Báo cáo trung thực:** Không sửa `Expected Result` hay hạ assertion để ép `Passed` các acceptance test ứng với defect thật của website.

---

## 2. Website được kiểm thử

- **Hệ thống mục tiêu:**
  - Website thương mại điện tử chính: [https://cellphones.com.vn](https://cellphones.com.vn)
  - Hệ thống tài khoản thành viên Smember (SSO OAuth): [https://smember.com.vn](https://smember.com.vn)
- **Đặc điểm kỹ thuật:** Ứng dụng web thương mại điện tử SPA (Nuxt/Vue) gọi API GraphQL động, có các thành phần bên thứ ba (bản đồ Map4D, Google Maps, Google OAuth), giá/tồn kho/khuyến mãi thay đổi liên tục và xuất hiện popup quảng cáo/cookie consent.
- **Môi trường trình duyệt tiêu chuẩn:** Chromium / Google Chrome, locale `vi-VN`, viewport desktop `1280×800` và mobile responsive `390×844`.

### Bản đồ các chức năng được kiểm thử trên CellphoneS

| Nhóm chức năng | URL mục tiêu chính | Thành viên phụ trách |
|---|---|---|
| **Payment Installment (Trả góp)** | `https://cellphones.com.vn/<product>.html` (popup/trang trả góp) | `22130243` — Võ Đại Thành Tài |
| **Trade-in (Thu cũ đổi mới)** | `https://cellphones.com.vn/thu-cu-doi-moi` | `22130243` — Võ Đại Thành Tài |
| **Checkout Form & Hóa đơn VAT** | `https://cellphones.com.vn/cart` → luồng Checkout | `22130243` — Võ Đại Thành Tài |
| **Product Detail (Chi tiết sản phẩm)** | `https://cellphones.com.vn/<product>.html` | `22130275` — Trịnh Quang Thông |
| **Product Comparison (So sánh sản phẩm)** | `https://cellphones.com.vn/so-sanh/...` | `22130275` — Trịnh Quang Thông |
| **Product Review (Đánh giá sản phẩm)** | Khu vực Đánh giá trên PDP (`https://cellphones.com.vn/<product>.html`) | `22130275` — Trịnh Quang Thông |
| **Account Management (Hồ sơ & Đổi mật khẩu)** | `https://smember.com.vn/user-info` | `22130100` — Lê Quang Huy |
| **Address Book (Sổ địa chỉ giao hàng)** | `https://smember.com.vn/user-info` | `22130100` — Lê Quang Huy |
| **Store Locator (Tìm cửa hàng — Python)** | `https://cellphones.com.vn/dia-chi-cua-hang` | `22130100` — Lê Quang Huy |
| **Search & Filter (Tìm kiếm & Lọc sản phẩm)** | `https://cellphones.com.vn/` & `/mobile.html` | `22130326` — Phạm Vũ Tiến Vinh |
| **Cart (Giỏ hàng)** | `https://cellphones.com.vn/cart` | `22130326` — Phạm Vũ Tiến Vinh |
| **Smember (Tài khoản thành viên)** | `https://smember.com.vn` | `22130326` — Phạm Vũ Tiến Vinh |
| **Build PC (Xây dựng cấu hình PC)** | `https://cellphones.com.vn/may-tinh-de-ban/build-pc.html` | `23130216` — Quách Hồng Nhân |
| **Sforum (Trang tin tức công nghệ)** | `https://cellphones.com.vn/sforum` | `23130216` — Quách Hồng Nhân |
| **Store Locator (Hệ thống cửa hàng — Node.js)** | `https://cellphones.com.vn/dia-chi-cua-hang` | `23130216` — Quách Hồng Nhân |

> **Ghi chú phạm vi:** Chức năng `Store Locator` (`/dia-chi-cua-hang`) được kiểm thử độc lập bởi cả `22130100_LeQuangHuy` (`SL-01..SL-31` bằng Python Playwright) và `23130216_QuachHongNhan` (`ST-001..ST-025` bằng Node.js Playwright Test) với bộ kịch bản và góc độ kiểm thử riêng.

---

## 3. Danh sách thành viên

| STT | MSSV | Họ và tên | Thư mục trên `main` | 3 Chức năng phụ trách | Tổng TC | Kết quả ghi nhận (theo báo cáo thành viên) | Defects | Tài liệu cá nhân |
|---:|---|---|---|---|---:|---|---:|---|
| 1 | `22130243` | **Võ Đại Thành Tài** *(Nhóm trưởng)* | `22130243_VoDaiThanhTai` | Installment, Trade-in, Checkout Form | 90 | 86 Pass, 0 Fail, 4 Skip | 36 | [README](<Automation Testing Project - Group 15/22130243_VoDaiThanhTai/README.md>) · [Report](<Test Report - Group 15/22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Defect_Analysis.md>) |
| 2 | `22130275` | **Trịnh Quang Thông** | `22130275_TrinhQuangThong` | Product Detail, Product Comparison, Product Review | 83 | 81 Pass, 1 Fail, 1 Untested | 10 | [README](<Automation Testing Project - Group 15/22130275_TrinhQuangThong/README.md>) · [Report](<Test Report - Group 15/22130275_TrinhQuangThong/TestExecutionReport.md>) |
| 3 | `22130100` | **Lê Quang Huy** | `22130100_LeQuangHuy` | Account Management, Address Book, Store Locator | 81 | 46 Pass, 23 Fail, 12 Skip | 11 *(+10 mô phỏng)* | [README](<Automation Testing Project - Group 15/22130100_LeQuangHuy/README.md>) · [Report](<Test Report - Group 15/22130100_LeQuangHuy/TestExecutionReport.md>) |
| 4 | `22130326` | **Phạm Vũ Tiến Vinh** | `22130326_PhamVuTienVinh` | Search & Filter, Cart, Smember | 63 | 61 Pass, 2 Fail | 10 *(gồm #7 chưa xác minh)* | [Plan](<Test Report - Group 15/22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_Automation_Test_Plan.md>) · [Report](<Test Report - Group 15/22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_Defect_Analysis.md>) |
| 5 | `23130216` | **Quách Hồng Nhân** | `23130216_QuachHongNhan` | Build PC, Sforum, Store Locator | 86 *(71 test)* | 71 Pass, 12 Fail, 3 Skip | 12 | [README](<Automation Testing Project - Group 15/23130216_QuachHongNhan/README.md>) · [Report](<Test Report - Group 15/23130216_QuachHongNhan/TestExecutionReport.md>) |
| | | **Tổng Group 15** | **5 thành viên** | **15 phân công chức năng** | **403** | *(Mỗi thành viên tổng hợp theo lượt chạy/workbook độc lập)* | **79** | — |

---

## 4. Công nghệ và công cụ sử dụng

| Nhóm | Công nghệ / Công cụ | Thành viên sử dụng | Mục đích sử dụng |
|---|---|---|---|
| **Automation Framework (Node.js)** | **Playwright Test** (`@playwright/test 1.64.1`) & **Playwright** (`playwright ^1.65.1`) | `22130243`, `22130275`, `22130326`, `23130216` | Thực thi E2E automation trên Chromium/Chrome, web-first assertions, locator handlers, HTML/JSON report, Trace Viewer, chụp ảnh & quay video `.webm` |
| **Automation Framework (Python)** | **Python 3.11+** (`playwright.sync_api`), `openpyxl`, `Pillow` | `22130100` | Chạy kịch bản Playwright bằng Python (`StoreLocator`, tái hiện `DEF-01..10`), sinh ảnh terminal log và tự động nhúng ảnh preview vào Excel |
| **Record & Export ban đầu** | **Ghost Inspector** | `22130100`, `22130326` | Ghi nhận luồng thao tác ban đầu dạng JSON (`AccountManagement_Json/`, `AddressBook_Json/`, `data/*.json`) và chuyển đổi thực thi qua Playwright (`ghost-runner.js`) |
| **Ngôn ngữ & Runtime** | **Node.js `>= 20`** (JavaScript `.js`, `.cjs`, `.mjs`) & **Python `3.11+`** | Toàn nhóm | Viết test specs, Page Object Model (`pages/build-pc.mjs`), fixture guard (`support/fixtures.cjs`), custom summary reporter và suite runner (`run-suite.cjs`) |
| **Trình duyệt (Browser)** | **Chromium** (Playwright) / **Google Chrome** (`PW_CHANNEL=chrome`) | Toàn nhóm | Chạy kiểm thử đa tab, desktop `1280×800`, mobile responsive `390×844` và phiên đăng nhập CDP cục bộ |
| **Báo cáo & Quản lý tài liệu** | **Playwright HTML/JSON Reporter**, **Custom HTML/CSV/MD**, **Excel (`.xlsx`/`.xlsm`)**, **Google Drive / Sheets** | Toàn nhóm | Quản lý Test Cases, Test Reports, Defect List (chuẩn 7 cột) và đối chiếu bằng chứng |
| **Quản lý mã nguồn** | **Git & GitHub** | Toàn nhóm | Quản lý nhánh cá nhân, review chéo Pull Request và hợp nhất lên nhánh `main` |

---

## 5. Cấu trúc thư mục

Nhánh `main` tổ chức thống nhất thành **3 thư mục gốc** tách biệt **Mã nguồn Automation**, **Báo cáo Kiểm thử**, và **Minh chứng / Ảnh chụp**, bên trong mỗi thư mục chia đều theo định danh `<MSSV_HoTen>` của 5 thành viên:

> **Lưu ý:** Giữ nguyên tên thư mục `Envidence - Group15` theo quy ước nhánh `main` để bảo toàn toàn bộ liên kết tương đối trong báo cáo HTML/Excel và đường dẫn cấu hình của các script.

```text
CellphoneS_SoftwareTesting_Group15/
├── README.md                                              # Tài liệu tổng quan & hướng dẫn toàn nhóm trên nhánh main
├── Group15.txt                                            # Link repository chính thức của Group 15
├── .gitignore
│
├── Automation Testing Project - Group 15/                 # [1] Mã nguồn Automation Scripts của 5 thành viên
│   ├── 22130100_LeQuangHuy/                               # Python Playwright (81 TC)
│   │   ├── AccountManagement/test_account_management.py
│   │   ├── AddressBook/test_address_book.py
│   │   ├── StoreLocator/test_store_locator.py
│   │   ├── Defects/                                       # 22130100_LeQuangHuy_Defects.xlsx & _Defect_Report.md
│   │   ├── Evidence/                                      # DEF-01..11_log.txt & ảnh tái hiện
│   │   ├── run_defects_and_report.py                      # Chạy DEF-01..10 & cập nhật Excel/ảnh
│   │   ├── excel_reporter.py & log_image_generator.py
│   │   └── README.md
│   ├── 22130243_VoDaiThanhTai/                            # Node.js Playwright (90 TC)
│   │   ├── Checkout Form/CheckoutForm.js                  # 30 TC Checkout & VAT
│   │   ├── Installment/Installment.js                     # 30 TC Mua trả góp
│   │   ├── TradeIn/TradeIn.js                             # 30 TC Thu cũ đổi mới
│   │   ├── Defect/defects.js                              # Script tái hiện/thăm dò defect
│   │   ├── run-suite.cjs                                  # Điều phối 3 module & tổng hợp báo cáo
│   │   ├── package.json & package-lock.json
│   │   └── README.md
│   ├── 22130275_TrinhQuangThong/                          # Node.js Playwright Test (83 TC)
│   │   ├── Product Detail/ProductDetail.spec.js           # 28 TC
│   │   ├── Product Comparison/ProductComparison.spec.js   # 25 TC
│   │   ├── Product Review/ProductReview.spec.js           # 30 TC
│   │   ├── defects/reproduce-gallery.cjs                  # Demo tái hiện DEF-PD-001
│   │   ├── support/                                       # fixtures, site-guard, session-host, cart-check, summary-reporter
│   │   ├── test-data/products.json
│   │   ├── playwright.config.js, run-suite.cjs, package.json
│   │   └── README.md
│   ├── 22130326_PhamVuTienVinh/                           # Playwright Test + Ghost Inspector JSON (63 TC)
│   │   ├── Cart/                                          # cart.spec.js, data/cart.json, support/ghost-runner.js
│   │   ├── Search_Filter/                                 # search.spec.js, filter.spec.js, data/testcases.json, support/
│   │   └── Smember/                                       # smember.spec.js, data/smember.json, support/ghost-runner.js
│   └── 23130216_QuachHongNhan/                            # Node.js Playwright Test (86 TC / 71 test declarations)
│       ├── Build PC/BuildPC.spec.mjs                      # 21 test declarations (PC-001..PC-036)
│       ├── Sforum/Sforum.spec.cjs                         # 25 test declarations (SF-001..SF-025)
│       ├── Store Locator/StoreLocator.spec.cjs            # 25 test declarations (ST-001..ST-025)
│       ├── pages/build-pc.mjs                             # Page Object Model cho Build PC
│       ├── defects/reproduce-defect.cjs                   # Demo tái hiện DEF-PC-001
│       ├── support/                                       # fixtures.cjs, site-guard.cjs, summary-reporter.cjs
│       ├── test-data/data.json
│       ├── playwright.config.js, run-suite.cjs, package.json
│       └── README.md
│
├── Test Report - Group 15/                                # [2] Test Reports (HTML, CSV, JSON, MD, Excel)
│   ├── 22130100_LeQuangHuy/                               # TestExecutionReport.md, DefectAnalysis.md, HTML/CSV/JSON, Excel
│   ├── 22130243_VoDaiThanhTai/                            # HTML/CSV/JSON 3 module, Defect_Analysis.md, Excel (.xlsm/.xlsx)
│   ├── 22130275_TrinhQuangThong/                          # TestExecutionReport.md, DefectAnalysis.md, HTML 3 module & runs/, Excel
│   ├── 22130326_PhamVuTienVinh/                           # HTML 3 module, TestPlan/AutomationPlan/DefectAnalysis, Excel
│   └── 23130216_QuachHongNhan/                            # TestExecutionReport.md, DefectAnalysis.md, HTML 3 module & runs/, Excel
│
└── Envidence - Group15/                                   # [3] Screenshots, Videos & Defect Evidence
    ├── 22130100_LeQuangHuy/                               # AccountManagement, AddressBook, StoreLocator (Screenshot/ & DEF/)
    ├── 22130243_VoDaiThanhTai/                            # Checkout Form, Installment, TradeIn (Screenshots/ & videos/)
    ├── 22130275_TrinhQuangThong/                          # Product Detail/Comparison/Review & Integration (defects/, manual/, runs/)
    ├── 22130326_PhamVuTienVinh/                           # Cart (screenShot/, vids/), Search_filter/, Smember (Screenshot/, vids/)
    └── 23130216_QuachHongNhan/                            # Build PC (defects/, defect-demo/), Sforum, Store Locator & Integration/runs/
```

---

## 6. Hướng dẫn cài đặt và cấu hình

### 6.1. Yêu cầu hệ thống

- **Hệ điều hành:** macOS, Windows hoặc Linux.
- **Git:** Để clone repository.
- **Node.js `>= 20.x`** và `npm` (dùng cho 4 thành viên: `22130243`, `22130275`, `22130326`, `23130216`).
- **Python `3.11+`** và `pip` (dùng cho thành viên `22130100`).
- **Trình duyệt:** Chromium cài qua Playwright CLI (và Google Chrome nếu dùng `PW_CHANNEL=chrome` hoặc chạy phiên CDP của `22130275`).
- **Kết nối mạng:** Truy cập trực tiếp tới `https://cellphones.com.vn` và `https://smember.com.vn`.

### 6.2. Clone repository

```bash
git clone git@github.com:22130243VoDaiThanhTai/CellphoneS_SoftwareTesting_Group15.git
cd CellphoneS_SoftwareTesting_Group15
```

*(Hoặc dùng HTTPS: `git clone https://github.com/22130243VoDaiThanhTai/CellphoneS_SoftwareTesting_Group15.git`)*

### 6.3. Cài đặt dependencies theo môi trường

#### A. Các bộ Node.js + Playwright (4 thành viên)

```bash
# 1. Võ Đại Thành Tài (22130243)
(cd "Automation Testing Project - Group 15/22130243_VoDaiThanhTai" && npm install && npx playwright install chromium)

# 2. Trịnh Quang Thông (22130275)
(cd "Automation Testing Project - Group 15/22130275_TrinhQuangThong" && npm ci && npx playwright install chromium)

# 3. Quách Hồng Nhân (23130216)
(cd "Automation Testing Project - Group 15/23130216_QuachHongNhan" && npm ci && npx playwright install chromium)

# 4. Phạm Vũ Tiến Vinh (22130326 — thư mục chưa có package.json riêng, khởi tạo cục bộ để chạy Playwright Test)
(cd "Automation Testing Project - Group 15/22130326_PhamVuTienVinh" && npm init -y && npm install -D @playwright/test && npx playwright install chromium)
```

#### B. Bộ Python + Playwright (thành viên `22130100_LeQuangHuy`)

```bash
pip install playwright openpyxl pillow
playwright install chromium
```

### 6.4. Cấu hình biến môi trường (tùy chọn cho các module có đăng nhập / tùy chỉnh chạy)

| Thành viên | File / Biến môi trường | Mục đích |
|---|---|---|
| `22130100_LeQuangHuy` | File `.env` trong `Automation Testing Project - Group 15/22130100_LeQuangHuy/.env`: `CELLPHONES_PHONE`, `CELLPHONES_PASSWORD` | Tài khoản Smember test cho `AccountManagement`, `AddressBook` và `StoreLocator` (`SL-25`, `SL-26`) |
| `22130243_VoDaiThanhTai` | `CPS_USERNAME`, `CPS_PASSWORD` *(và hằng `IMEI_TEST_FIXTURE` trong `TradeIn/TradeIn.js` nếu có IMEI test được cấp phép)* | Đăng nhập Smember cho các luồng Checkout/Trả góp yêu cầu tài khoản |
| `22130275_TrinhQuangThong` | `GROUP15_REVIEW_CDP`, `GROUP15_REVIEW_TARGET_ID`, `ALLOW_REVIEW_SESSION=1`, `ALLOW_CART=1` | Gắn vào phiên Chrome do `npm run test:session` mở để chạy 14 case account mà không lưu mật khẩu/cookie |
| `22130326_PhamVuTienVinh` | `TEST_PHONE`, `TEST_PASSWORD`, `TEST_EMAIL` | Thay thế placeholder `{{TEST_PHONE}}`, `{{TEST_PASSWORD}}`, `{{TEST_EMAIL}}` trong `ghost-runner.js` cho `Cart` và `Smember` |
| `23130216_QuachHongNhan` | `PW_HEADLESS=1`, `PW_CHANNEL=chrome`, `RECORD_DEMO=1`, `GROUP15_RUN_ID` | Chạy headless, chuyển trình duyệt Chrome hệ thống, bật quay video `1280×800`, hoặc đặt Run ID tùy chỉnh |

---

## 7. Hướng dẫn chạy Test Scripts của từng thành viên

> Tất cả lệnh bên dưới bắt đầu từ **thư mục gốc repository** (`CellphoneS_SoftwareTesting_Group15/`).

### 7.1. Võ Đại Thành Tài (`22130243_VoDaiThanhTai`) — Installment, Trade-in, Checkout Form

```bash
cd "Automation Testing Project - Group 15/22130243_VoDaiThanhTai"

# Kiểm tra danh sách 3 module
npm run test:list

# Chạy từng chức năng riêng lẻ (30 TC/chức năng)
npm run test:installment
npm run test:tradein
npm run test:checkout

# Chạy toàn bộ 3 module của thành viên (90 TC)
npm test

# Tổng hợp lại báo cáo từ các file JSON hiện có (không mở trình duyệt)
npm run test:summary
```

*(Tùy chọn truyền tài khoản Smember test trên macOS/Linux: `CPS_USERNAME=<sdt> CPS_PASSWORD=<mk> npm run test:checkout`; trên Windows PowerShell: `$env:CPS_USERNAME="<sdt>"; $env:CPS_PASSWORD="<mk>"; npm run test:checkout`.)*

---

### 7.2. Trịnh Quang Thông (`22130275_TrinhQuangThong`) — Product Detail, Comparison, Review

```bash
cd "Automation Testing Project - Group 15/22130275_TrinhQuangThong"

# Kiểm tra nhận diện đủ các khai báo test (không truy cập mạng)
npm run test:list

# Chạy từng chức năng riêng lẻ
npm run test:pd          # Product Detail (28 TC)
npm run test:cp          # Product Comparison (25 TC)
npm run test:rv          # Product Review (30 TC)

# Hoặc chạy trực tiếp bằng Playwright CLI
npx playwright test "Product Comparison" --project=cp

# Chạy toàn bộ suite công khai cá nhân
npm test

# Demo an toàn tái hiện defect DEF-PD-001 (đóng ảnh lớn bằng Escape làm bật hộp video TVC)
npm run demo:defect
```

**Chạy 14 case cần phiên đăng nhập Smember (2 terminal, không lưu credentials):**

```bash
# Terminal 1: mở trình duyệt host và tự đăng nhập Smember ở đúng tab runner
npm run test:session

# Terminal 2: thay <TARGET_ID> bằng ID do Terminal 1 in ra
GROUP15_REVIEW_CDP=http://127.0.0.1:9337/ GROUP15_REVIEW_TARGET_ID=<TARGET_ID> ALLOW_REVIEW_SESSION=1 ALLOW_CART=1 npm run test:account
```

---

### 7.3. Lê Quang Huy (`22130100_LeQuangHuy`) — Account Management, Address Book, Store Locator

Chạy trực tiếp từ **thư mục gốc repository** (sau khi tạo file `.env` trong `Automation Testing Project - Group 15/22130100_LeQuangHuy/.env`):

```bash
# 1. Chạy bộ Defect AccountManagement & AddressBook (DEF-01..DEF-10) và tự cập nhật Excel + ảnh
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/run_defects_and_report.py"

# 2. Chạy bộ 31 Test Cases chức năng StoreLocator (SL-01..SL-31) và chụp ảnh minh chứng
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/StoreLocator/test_store_locator.py"

# 3. Xuất lại toàn bộ báo cáo HTML/CSV cho cả 3 module
python "Test Report - Group 15/22130100_LeQuangHuy/generate_module_reports.py"
```

---

### 7.4. Phạm Vũ Tiến Vinh (`22130326_PhamVuTienVinh`) — Search & Filter, Cart, Smember

```bash
cd "Automation Testing Project - Group 15/22130326_PhamVuTienVinh"

# Chạy module Search & Filter (23 TC — không yêu cầu đăng nhập)
npx playwright test Search_Filter/search.spec.js Search_Filter/filter.spec.js --headed

# Chạy module Cart (20 TC — truyền tài khoản Smember test qua biến môi trường)
TEST_PHONE=<sdt_test> TEST_PASSWORD=<mk_test> npx playwright test Cart/cart.spec.js --headed

# Chạy module Smember (20 TC)
TEST_PHONE=<sdt_test> TEST_PASSWORD=<mk_test> TEST_EMAIL=<email_test> npx playwright test Smember/smember.spec.js --headed

# Chạy toàn bộ 4 file spec của thành viên (63 TC)
TEST_PHONE=<sdt_test> TEST_PASSWORD=<mk_test> TEST_EMAIL=<email_test> npx playwright test --headed
```

*(Trên Windows PowerShell, đặt biến trước lệnh: `$env:TEST_PHONE="<sdt_test>"; $env:TEST_PASSWORD="<mk_test>"; $env:TEST_EMAIL="<email_test>"; npx playwright test --headed`.)*

---

### 7.5. Quách Hồng Nhân (`23130216_QuachHongNhan`) — Build PC, Sforum, Store Locator

```bash
cd "Automation Testing Project - Group 15/23130216_QuachHongNhan"

# Kiểm tra nhận diện đủ 71 khai báo test phủ 86 Test Case ID (không truy cập mạng)
npm run test:list

# Chạy từng chức năng riêng lẻ (mặc định có giao diện, slowMo 250ms)
npm run test:pc          # Build PC (21 test / 36 TC ID)
npm run test:sf          # Sforum (25 test / 25 TC ID)
npm run test:st          # Store Locator (25 test / 25 TC ID)

# Hoặc lọc theo Test Case cụ thể
node run-suite.cjs -g "SF-022|ST-003|ST-012"

# Chạy toàn bộ 3 chức năng cá nhân (71 test — hỗ trợ PW_HEADLESS=1 hoặc RECORD_DEMO=1)
npm test
PW_HEADLESS=1 npm test

# Demo an toàn tái hiện defect DEF-PC-001 (tìm đúng tên CPU trong modal Build PC)
npm run demo:defect
```

---

## 8. Hướng dẫn chạy toàn bộ Test Suite

Do dự án sử dụng đồng thời **Node.js Playwright** (4 thành viên) và **Python Playwright** (1 thành viên `22130100_LeQuangHuy`), đồng thời chạy trên website production `https://cellphones.com.vn`, toàn bộ Test Suite của Group 15 cần được chạy **tuần tự từng thành viên** (không chạy song song nhiều suite cùng lúc để tránh kích hoạt giới hạn tần suất / HTTP 403 / CAPTCHA).

### Chạy tuần tự toàn bộ Test Suite trên macOS / Linux (`bash` / `zsh`)

Từ thư mục gốc repository (đảm bảo đã cài dependencies ở Mục 6.3 và cấu hình biến môi trường / `.env` cho các module cần tài khoản Smember test):

```bash
# 1. 22130243 — Võ Đại Thành Tài (Installment, Trade-in, Checkout Form)
(cd "Automation Testing Project - Group 15/22130243_VoDaiThanhTai" && npm test)

# 2. 22130275 — Trịnh Quang Thông (Product Detail, Product Comparison, Product Review — public suite)
(cd "Automation Testing Project - Group 15/22130275_TrinhQuangThong" && npm test)

# 3. 22130100 — Lê Quang Huy (Account Management, Address Book Defects & Store Locator)
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/run_defects_and_report.py"
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/StoreLocator/test_store_locator.py"

# 4. 22130326 — Phạm Vũ Tiến Vinh (Search & Filter, Cart, Smember)
(cd "Automation Testing Project - Group 15/22130326_PhamVuTienVinh" && npx playwright test --headed)

# 5. 23130216 — Quách Hồng Nhân (Build PC, Sforum, Store Locator)
(cd "Automation Testing Project - Group 15/23130216_QuachHongNhan" && PW_HEADLESS=1 npm test)
```

### Chạy tuần tự toàn bộ Test Suite trên Windows PowerShell

```powershell
Push-Location "Automation Testing Project - Group 15/22130243_VoDaiThanhTai"; npm test; Pop-Location
Push-Location "Automation Testing Project - Group 15/22130275_TrinhQuangThong"; npm test; Pop-Location
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/run_defects_and_report.py"
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/StoreLocator/test_store_locator.py"
Push-Location "Automation Testing Project - Group 15/22130326_PhamVuTienVinh"; npx playwright test --headed; Pop-Location
Push-Location "Automation Testing Project - Group 15/23130216_QuachHongNhan"; $env:PW_HEADLESS="1"; npm test; Pop-Location
```

### Lưu ý khi diễn giải kết quả chạy toàn bộ Test Suite

- **Acceptance tests khớp defect thật:** Một số suite (như `23130216_QuachHongNhan` với 12 acceptance case và `22130275_TrinhQuangThong` với `PRODUCT_DETAIL_GALLERY_Open_01`) giữ đúng kỳ vọng chuẩn nên sẽ trả trạng thái `Failed` (exit code khác `0`) khi defect còn tồn tại trên CellphoneS — đây là kết quả trung thực mong đợi.
- **Các case yêu cầu phiên đăng nhập thủ công / OAuth:** 14 case account của `22130275_TrinhQuangThong` chạy riêng qua `npm run test:session` + `npm run test:account`; case `TC_Smember_03` (Google OAuth) của `22130326_PhamVuTienVinh` có thể bị Google chặn trên trình duyệt automation.

---

## 9. Hướng dẫn xem Test Reports và Screenshots

### 9.1. Bảng truy cập nhanh Test Reports theo từng thành viên

Mở trực tiếp các file `.html` bằng trình duyệt web (Chrome, Edge, Safari, Firefox), file `.md` trực tiếp trên GitHub hoặc IDE, và file `.xlsx` / `.xlsm` / `.csv` bằng Microsoft Excel:

| Thành viên | Báo cáo tổng hợp & Phân tích lỗi | Báo cáo HTML theo chức năng | Workbook Excel (Test Cases & Defects) |
|---|---|---|---|
| **22130243 — Võ Đại Thành Tài** | [Defect & Execution Analysis](<Test Report - Group 15/22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Defect_Analysis.md>) · [Function Analysis](<Test Report - Group 15/22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Function_Analysis.md>) · [Automation Plan](<Test Report - Group 15/22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Automation_Test_Plan.md>) | [Checkout Form](<Test Report - Group 15/22130243_VoDaiThanhTai/Checkout Form/CheckoutForm_Test_Report.html>) · [Installment](<Test Report - Group 15/22130243_VoDaiThanhTai/Installment/Installment_Test_Report.html>) · [Trade-in](<Test Report - Group 15/22130243_VoDaiThanhTai/TradeIn/TradeIn_Test_Report.html>) · [Defect Probe](<Test Report - Group 15/22130243_VoDaiThanhTai/Defect/Probe_Evidence_Report.html>) | [Test Cases (.xlsm)](<Test Report - Group 15/22130243_VoDaiThanhTai/Group15_22130243_VoDaiThanhTai.xlsm>) · [Defects (.xlsx)](<Test Report - Group 15/22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Defects.xlsx>) |
| **22130275 — Trịnh Quang Thông** | [TestExecutionReport](<Test Report - Group 15/22130275_TrinhQuangThong/TestExecutionReport.md>) · [DefectAnalysis](<Test Report - Group 15/22130275_TrinhQuangThong/DefectAnalysis.md>) · [FunctionAnalysis](<Test Report - Group 15/22130275_TrinhQuangThong/22130275_TrinhQuangThong_FunctionAnalysis.md>) · [AutomationPlan](<Test Report - Group 15/22130275_TrinhQuangThong/22130275_TrinhQuangThong_AutomationPlan.md>) | [Product Detail](<Test Report - Group 15/22130275_TrinhQuangThong/Product Detail/index.html>) · [Product Comparison](<Test Report - Group 15/22130275_TrinhQuangThong/Product Comparison/index.html>) · [Product Review](<Test Report - Group 15/22130275_TrinhQuangThong/Product Review/index.html>) | [Test Cases (.xlsx)](<Test Report - Group 15/22130275_TrinhQuangThong/Group15_22130275_TrinhQuangThong.xlsx>) · [Defects (.xlsx)](<Test Report - Group 15/22130275_TrinhQuangThong/22130275_TrinhQuangThong_Defects.xlsx>) |
| **22130100 — Lê Quang Huy** | [TestExecutionReport](<Test Report - Group 15/22130100_LeQuangHuy/TestExecutionReport.md>) · [DefectAnalysis](<Test Report - Group 15/22130100_LeQuangHuy/DefectAnalysis.md>) · [FunctionAnalysis](<Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_FunctionAnalysis.md>) · [AutomationPlan](<Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_AutomationPlan.md>) | [AccountManagement](<Test Report - Group 15/22130100_LeQuangHuy/AccountManagement/AccountManagement_Test_Report.html>) · [AddressBook](<Test Report - Group 15/22130100_LeQuangHuy/AddressBook/AddressBook_Test_Report.html>) · [StoreLocator](<Test Report - Group 15/22130100_LeQuangHuy/StoreLocator/StoreLocator_Test_Report.html>) | [Test Cases (.xlsx)](<Test Report - Group 15/22130100_LeQuangHuy/Group15_22130100_LeQuangHuy.xlsx>) · [Defects (.xlsx)](<Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_Defects.xlsx>) |
| **22130326 — Phạm Vũ Tiến Vinh** | [Defect & Execution Analysis](<Test Report - Group 15/22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_Defect_Analysis.md>) · [Function Analysis](<Test Report - Group 15/22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_Function_Analysis.md>) · [Automation Plan](<Test Report - Group 15/22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_Automation_Test_Plan.md>) · [Test Plan](<Test Report - Group 15/22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_TestPlan.md>) | [Cart](<Test Report - Group 15/22130326_PhamVuTienVinh/Cart/index.html>) · [Search & Filter](<Test Report - Group 15/22130326_PhamVuTienVinh/Search_filter/index.html>) · [Smember](<Test Report - Group 15/22130326_PhamVuTienVinh/Smember/index.html>) | [Test Cases (.xlsx)](<Test Report - Group 15/22130326_PhamVuTienVinh/Group15_22130326_PhamVuTienVinh_with_Cart_Smember.xlsx>) · [Defects (.xlsx)](<Test Report - Group 15/22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_Defects.xlsx>) |
| **23130216 — Quách Hồng Nhân** | [TestExecutionReport](<Test Report - Group 15/23130216_QuachHongNhan/TestExecutionReport.md>) · [DefectAnalysis](<Test Report - Group 15/23130216_QuachHongNhan/DefectAnalysis.md>) · [FunctionAnalysis](<Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_FunctionAnalysis.md>) · [AutomationPlan](<Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_AutomationPlan.md>) | [Build PC](<Test Report - Group 15/23130216_QuachHongNhan/Build PC/index.html>) · [Sforum](<Test Report - Group 15/23130216_QuachHongNhan/Sforum/index.html>) · [Store Locator](<Test Report - Group 15/23130216_QuachHongNhan/Store Locator/index.html>) | [Test Cases (.xlsx)](<Test Report - Group 15/23130216_QuachHongNhan/Group15_23130216_QuachHongNhan.xlsx>) · [Defects (.xlsx)](<Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_Defects.xlsx>) |

### 9.2. Mở báo cáo Playwright HTML tương tác & Trace Viewer

Đối với các lượt chạy Playwright mới sinh ra trong `Integration/runs/<run-id>/report/` (của `22130275_TrinhQuangThong` và `23130216_QuachHongNhan`), mở giao diện báo cáo tương tác (có lọc `Passed`/`Failed`/`Skipped`, ảnh đính kèm và xem trace):

```bash
# Ví dụ mở báo cáo của 23130216_QuachHongNhan
cd "Automation Testing Project - Group 15/23130216_QuachHongNhan"
npx playwright show-report "../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/<run-id>/report"

# Xem file trace.zip khi có test fail ở lượt chạy mới
npx playwright show-trace "../../Envidence - Group15/23130216_QuachHongNhan/Integration/runs/<run-id>/artifacts/<test-folder>/trace.zip"
```

Mỗi thư mục `<run-id>` do `run-suite.cjs` sinh ra còn lưu đủ `results.json`, `report/execution-summary.json`, `report/execution-summary.md` và thư mục `logs/` (`command.json`, `console.log`, `exit.json`, `source-hashes.json` chứa mã băm SHA-256 của mã nguồn tại thời điểm chạy).

### 9.3. Xem Screenshots, Videos và Minh chứng Defect

Toàn bộ ảnh chụp màn hình, video ghi hình (`.webm`) và bằng chứng tái hiện lỗi nằm tập trung trong thư mục `Envidence - Group15/`:

- **`Envidence - Group15/22130100_LeQuangHuy/`:**
  - Ảnh thực thi & ảnh tái hiện defect chia theo `AccountManagement/{Screenshot,DEF}/`, `AddressBook/{Screenshot,DEF}/`, `StoreLocator/{Screenshot,DEF}/` (kèm log terminal tại `Automation Testing Project - Group 15/22130100_LeQuangHuy/Evidence/DEF-01..11_log.txt`).
- **`Envidence - Group15/22130243_VoDaiThanhTai/`:**
  - Ảnh chụp cả PASS/FAIL và video quay phiên chạy (`.webm`) chia theo `Checkout Form/{Screenshots,videos}/`, `Installment/{Screenshots,videos}/`, `TradeIn/{Screenshots,videos}/`, cùng ảnh thăm dò defect tại `Defect/Screenshots/`.
- **`Envidence - Group15/22130275_TrinhQuangThong/`:**
  - Ảnh và log tái hiện 10 defect trong `{Product Detail,Product Comparison,Product Review}/defects/G15_22130275_*/`, ảnh từng lượt chạy trong `*/runs/` và `Integration/runs/`, cùng bằng chứng validation đánh giá trong `Product Review/validation-evidence/`.
- **`Envidence - Group15/22130326_PhamVuTienVinh/`:**
  - Ảnh chụp và video `.webm` trong `Cart/{screenShot,vids}/`, `Smember/{Screenshot,vids}/` và thư mục kết quả `Search_filter/`.
- **`Envidence - Group15/23130216_QuachHongNhan/`:**
  - Ảnh chụp tự động sau từng test tại `Integration/runs/<run-id>/screenshots/` (`68` ảnh baseline + `3` ảnh rerun) và artifacts lỗi tại `Integration/runs/<run-id>/artifacts/`.
  - Ảnh trước/sau + `*_observation.json` của 12 defect trong `{Build PC,Sforum,Store Locator}/defects/G15_23130216_*/`.
  - Ảnh trước/sau + GraphQL log của demo bảo vệ `DEF-PC-001` tại `Build PC/defect-demo/`.

---

*Tài liệu được tổng hợp và đối chiếu trực tiếp từ mã nguồn, báo cáo thực thi và minh chứng trên nhánh `main` của Group 15.*
