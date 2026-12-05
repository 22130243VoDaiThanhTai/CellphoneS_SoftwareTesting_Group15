# Automation Testing Project — Quách Hồng Nhân (`23130216`, Group 15)

> **Dự án cuối kỳ môn Kiểm thử phần mềm (Software Testing)** — Thành viên **Quách Hồng Nhân (`23130216`)**, Nhóm 15 (`Group15_CellphoneS`)  
> **Giảng viên hướng dẫn / Reviewer:** Trần Thị Thanh Nga  
> **Website được kiểm thử (AUT):** [CellphoneS (`https://cellphones.com.vn`)](https://cellphones.com.vn)  
> **Phạm vi:** 3 chức năng cá nhân — **Build PC (`pc`)**, **Sforum (`sf`)**, **Store Locator (`st`)**

---

## Mục lục

1. [Project Overview (Tổng quan dự án)](#1-project-overview-tổng-quan-dự-án)
2. [Website được kiểm thử](#2-website-được-kiểm-thử)
3. [Thông tin thành viên và phân công chức năng](#3-thông-tin-thành-viên-và-phân-công-chức-năng)
4. [Công nghệ và công cụ sử dụng](#4-công-nghệ-và-công-cụ-sử-dụng)
5. [Cấu trúc thư mục](#5-cấu-trúc-thư-mục)
6. [Hướng dẫn cài đặt và cấu hình](#6-hướng-dẫn-cài-đặt-và-cấu-hình)
7. [Hướng dẫn chạy Test Scripts theo từng chức năng](#7-hướng-dẫn-chạy-test-scripts-theo-từng-chức-năng)
8. [Hướng dẫn chạy toàn bộ Test Suite](#8-hướng-dẫn-chạy-toàn-bộ-test-suite)
9. [Hướng dẫn xem Test Reports và Screenshots](#9-hướng-dẫn-xem-test-reports-và-screenshots)

---

## 1. Project Overview (Tổng quan dự án)

Bộ dự án tự động hóa này là phần đóng góp cá nhân của thành viên **Quách Hồng Nhân (`23130216`)** theo đúng cấu trúc nhánh `main` của **Group 15**, thực hiện kiểm thử kết hợp **Manual Testing** và **End-to-End (E2E) Automation Testing** trực tiếp trên website thực tế **CellphoneS** (`https://cellphones.com.vn`).

### Phạm vi và kết quả tổng hợp

- **Độ phủ kiểm thử:** **86 Test Case ID** (`PC-001`..`PC-036`, `SF-001`..`SF-025`, `ST-001`..`ST-025`) được triển khai qua **71 khai báo test Playwright** trên 3 project độc lập (`pc`, `sf`, `st`), bao phủ đầy đủ 8 nhóm kỹ thuật: **Positive**, **Negative**, **Boundary Value**, **Input Validation**, **Business Logic**, **Exception Handling**, **State Management**, **Accessibility** và **Responsive**.
- **Kết quả thực thi thực tế:**

| Lượt chạy / Tổng hợp | Phạm vi | Nhận diện / Tổng ID | Passed | Failed | Skipped | Thời gian |
|---|---|---:|---:|---:|---:|---:|
| Baseline (`final-20261202225613-13186`) | Đủ 3 chức năng cá nhân (`pc`, `sf`, `st`) | 71 khai báo test | 53 | 15 | 3 | `437,55s` |
| Targeted Rerun (`final-20261202231053-13710`) | Chạy kiểm chứng 3 case sau sửa hydration/selector (`SF-022`, `ST-003`, `ST-012`) | 3 khai báo test | 3 | 0 | 0 | `14,41s` |
| **Trạng thái mới nhất theo Workbook** | **Toàn bộ 86 Test Case ID (PC 36, SF 25, ST 25)** | **86 Test Case ID** | **71** | **12** | **3** | — |

- Tỷ lệ trên **83 Test Case ID đã thực thi** (loại trừ 3 `Skipped`): **71/83 = 85,54% Passed**, **12/83 = 14,46% Failed**.
- Tỷ lệ trên **toàn bộ 86 Test Case ID**: **82,56% Passed**, **13,95% Failed**, **3,49% Skipped**.
- Cả **12 Test Case ID đang `Failed`** tương ứng chính xác 1–1 với **12 defect thực tế** đã xác minh trên CellphoneS (`DEF-PC-001..004`, `DEF-SF-001..004`, `DEF-ST-001..004`). Tất cả acceptance test giữ nguyên kỳ vọng chuẩn nên báo `Failed` trung thực, không hạ assertion để ép `Passed`.
- Cập nhật đồng bộ ngày **04/12/2026**: chuẩn hóa mã lỗi `DEF-PC/SF/ST-001..004` theo quy ước nhóm và ổn định selector động trên Sforum (`SF-005` dùng `a[href="/sforum/danh-gia"], a[href="/sforum/tu-van"]`, `SF-024` chọn động thẻ đầu tiên `main a[href^="/sforum/tag/"]`).

### Ràng buộc an toàn kiểm thử

- Toàn bộ 3 chức năng chỉ kiểm thử trên **phiên khách công khai** của `https://cellphones.com.vn`; không lưu mật khẩu, không xuất cookie/`storageState`, không đặt hàng hay thanh toán.
- Không ghi cứng giá sản phẩm, khuyến mãi hay số lượng cửa hàng cố định; dùng assertion quan hệ động (tổng tiền = `∑ (đơn giá × số lượng)`, số thẻ `.boxMap-store` khớp `.boxMap-store-count`).
- Ba case thiếu tiền đề trên UI online hiện hành (`PC-024` không có SKU hết hàng khả dụng, `PC-027` & `PC-028` chưa có tính năng Lưu/Mở lại cấu hình vào tài khoản) được đánh dấu `test.skip` có lý do tường minh.
- Guard tự động trong [`support/fixtures.cjs`](support/fixtures.cjs) và [`support/site-guard.cjs`](support/site-guard.cjs) dừng toàn bộ các test còn lại khi trang thông thường gặp HTTP 403/CAPTCHA (chỉ tách ngoại lệ có kiểm soát `allow-boundary-403` cho riêng case kiểm thử biên 300 ký tự `SF-017`); không tự động thử lại hay vượt chặn.

---

## 2. Website được kiểm thử

- **Hệ thống:** CellphoneS — Hệ thống bán lẻ điện thoại, laptop, linh kiện PC và cổng tin tức công nghệ Sforum.
- **URL cơ sở (`baseURL`):** [https://cellphones.com.vn](https://cellphones.com.vn)
- **Môi trường kiểm thử:** Production công khai, trình duyệt Chromium / Chrome, locale `vi-VN`, viewport desktop `1280×800` và mobile responsive `390×844`.

| Chức năng | URL kiểm thử | Nghiệp vụ & kịch bản kiểm thử trọng tâm |
|---|---|---|
| **1. Build PC (Xây dựng cấu hình PC)** | [`https://cellphones.com.vn/may-tinh-de-ban/build-pc.html`](https://cellphones.com.vn/may-tinh-de-ban/build-pc.html) | Hiển thị 14 nhóm linh kiện & tải đủ 14 icon, trạng thái rỗng (`0đ`), điều hướng từ danh mục Máy tính để bàn, mở/đóng popup chọn linh kiện, chọn đủ 8 nhóm cốt lõi, thay thế/xóa linh kiện, tính tổng tiền động, tìm kiếm GraphQL `ProductBuildPC`, tăng/giảm số lượng (`+`/`-`) và xác nhận xóa tại 1, nhấp đúp chống thêm trùng, tải file cấu hình, lưu cấu hình qua `F5` (`localStorage.buildPc`), đồng bộ 2 tab khi Reset, kiểm tra tương thích phần cứng CPU/Mainboard/RAM & mobile `390×844` |
| **2. Sforum (Trang tin tức công nghệ)** | [`https://cellphones.com.vn/sforum`](https://cellphones.com.vn/sforum) | Trang chủ (logo `#logo-header`, `NỔI BẬT NHẤT`, `TIN TỨC MỚI NHẤT`, CORS `api.sforum.vn`, danh sách bài viết), mở chi tiết bài viết, điều hướng chuyên mục (`Đánh giá` / `Tư vấn`, `Thủ thuật`), tìm kiếm tiếng Việt có/không dấu, không phân biệt hoa/thường, phân trang `Xem thêm` không trùng tiêu đề, từ khóa rỗng/khoảng trắng/ký tự kỹ thuật (`C++`)/thẻ HTML XSS (`<b>test</b>`)/biên 1 và 300 ký tự, ngoại lệ HTTP 404 và URL thiếu tham số, Chủ đề hot (`/sforum/tag/*`), `F5`, `Back`/`Forward`, 2 tab độc lập & mobile `390×844` |
| **3. Store Locator (Hệ thống cửa hàng)** | [`https://cellphones.com.vn/dia-chi-cua-hang`](https://cellphones.com.vn/dia-chi-cua-hang) | Đối chiếu số lượng cửa hàng toàn quốc với `.boxMap-store-count`, lọc 3 miền (`Hồ Chí Minh`, `Hà Nội`, `Đà Nẵng`, `Cần Thơ`), lọc Tỉnh + Quận (`Hồ Chí Minh` → `Quận 1`), đổi tỉnh tự reset quận, khôi phục toàn quốc bằng nút `"Hiển thị thông tin tất cả cửa hàng"`, kiểm tra bản đồ Map4D, giờ mở cửa, liên kết `tel:`, chỉ đường Google Maps (`saddr`/`daddr` toàn quốc), phát hiện trùng lặp địa chỉ, kiểm tra ô tìm kiếm (từ khóa không khớp, XSS, khoảng trắng, ký tự đặc biệt, biên 1–255 ký tự), `F5`, `Back`, đổi nhanh 3 tỉnh, 2 tab độc lập & mobile `390×844` |

---

## 3. Thông tin thành viên và phân công chức năng

| Thông tin | Chi tiết |
|---|---|
| **Họ và tên** | **Quách Hồng Nhân** |
| **MSSV** | `23130216` |
| **Nhóm** | Group 15 (`Group15_CellphoneS`) |
| **Thư mục chuẩn trên `main`** | `23130216_QuachHongNhan` |
| **Giảng viên hướng dẫn / Reviewer** | Trần Thị Thanh Nga |

### Phân bổ phạm vi cá nhân theo chức năng

| STT | Chức năng | Project Playwright | File Spec | Test Case ID | Khai báo test | Kết quả mới nhất (86 ID) | Defect đã xác minh |
|---:|---|---|---|---|---:|---|---|
| 1 | **Build PC** | `pc` | [`Build PC/BuildPC.spec.mjs`](<Build PC/BuildPC.spec.mjs>) | `PC-001`..`PC-036` (36) | 21 | 29 Passed, 4 Failed, 3 Skipped | `DEF-PC-001`..`DEF-PC-004` |
| 2 | **Sforum** | `sf` | [`Sforum/Sforum.spec.cjs`](Sforum/Sforum.spec.cjs) | `SF-001`..`SF-025` (25) | 25 | 21 Passed, 4 Failed, 0 Skipped | `DEF-SF-001`..`DEF-SF-004` |
| 3 | **Store Locator** | `st` | [`Store Locator/StoreLocator.spec.cjs`](<Store Locator/StoreLocator.spec.cjs>) | `ST-001`..`ST-025` (25) | 25 | 21 Passed, 4 Failed, 0 Skipped | `DEF-ST-001`..`DEF-ST-004` |
| | **Tổng cá nhân** | `pc`, `sf`, `st` | **3 file spec** | **86 Test Case ID** | **71** | **71 Passed, 12 Failed, 3 Skipped** | **12 Defects (5 High, 5 Medium, 2 Low)** |

---

## 4. Công nghệ và công cụ sử dụng

| Hạng mục | Công nghệ / Công cụ | Chi tiết trong dự án |
|---|---|---|
| **Automation Framework** | [Playwright Test](https://playwright.dev/) (`@playwright/test`) | Phiên bản `1.64.1` (định nghĩa tại [`package.json`](package.json)) |
| **Ngôn ngữ & Runtime** | JavaScript (ES Modules `.mjs` & CommonJS `.cjs`) / Node.js | Yêu cầu Node.js `>= 20` (baseline kiểm chứng trên Node `v22.23.5`) |
| **Trình duyệt** | Chromium (Playwright) / Google Chrome | Hỗ trợ chuyển sang Chrome hệ thống qua biến môi trường `PW_CHANNEL=chrome` |
| **Mô hình thiết kế** | Page Object Model (POM) + Custom Fixtures + Data-Driven | [`pages/build-pc.mjs`](pages/build-pc.mjs), [`support/fixtures.cjs`](support/fixtures.cjs), [`test-data/data.json`](test-data/data.json) |
| **Guard & Xử lý Popup** | `page.addLocatorHandler` + `site-guard.cjs` | Tự động đóng popup voucher `#subscriberEmail`, `"Bữa khác nha!"`, cookie `"Từ chối"` và dừng suite nếu bị HTTP 403/CAPTCHA |
| **Runner & Reporting** | `run-suite.cjs` + Playwright HTML/JSON + `SummaryReporter` | Tự sinh `Run ID` (`final-YYYYMMDDHHMMSS-PID`), lưu mã băm SHA-256 mã nguồn, console log, ảnh chụp mỗi test, báo cáo HTML/JSON/Markdown |
| **Tài liệu & Quản lý lỗi** | Excel (`.xlsx`), Markdown (`.md`), Google Drive / Google Sheets | Chuẩn nhóm 7 sheet / 14 cột (Test Cases) & 7 cột / 2 dòng/defect (Defects) |

---

## 5. Cấu trúc thư mục

Mã nguồn, báo cáo và bằng chứng của thành viên `23130216_QuachHongNhan` được liên kết giữa 3 thư mục gốc theo cấu trúc nhánh `main` của Group 15:

```text
<repository-root>/
├── Automation Testing Project - Group 15/
│   └── 23130216_QuachHongNhan/                        # Thư mục mã nguồn hiện tại
│       ├── Build PC/
│       │   └── BuildPC.spec.mjs                       # 21 khai báo test phủ PC-001..PC-036
│       ├── Sforum/
│       │   └── Sforum.spec.cjs                        # 25 khai báo test phủ SF-001..SF-025
│       ├── Store Locator/
│       │   └── StoreLocator.spec.cjs                  # 25 khai báo test phủ ST-001..ST-025
│       ├── pages/
│       │   └── build-pc.mjs                           # Page Object cho trang Build PC
│       ├── support/
│       │   ├── fixtures.cjs                           # Fixture guard 403/CAPTCHA, auto-dismiss popup, chụp ảnh afterEach
│       │   ├── site-guard.cjs                         # Kiểm tra HTTP 403 / CAPTCHA challenge
│       │   └── summary-reporter.cjs                   # Custom reporter sinh execution-summary.json & .md
│       ├── test-data/
│       │   └── data.json                              # Dữ liệu dùng chung cho 3 chức năng
│       ├── defects/
│       │   └── reproduce-defect.cjs                   # Script demo an toàn tái hiện DEF-PC-001 khi bảo vệ
│       ├── playwright.config.js                       # Cấu hình Playwright (3 project: pc, sf, st)
│       ├── run-suite.cjs                              # Wrapper tạo Run ID, SHA-256 hash, ghi log & chạy Playwright
│       ├── package.json                               # Dependencies & npm scripts
│       ├── package-lock.json
│       └── README.md                                  # Tài liệu này
│
├── Test Report - Group 15/
│   └── 23130216_QuachHongNhan/
│       ├── Group15_23130216_QuachHongNhan.xlsx        # Workbook 86 Test Case ID (7 sheets, 14 cột)
│       ├── 23130216_QuachHongNhan_Defects.xlsx        # Workbook 12 Defects chuẩn 7 cột
│       ├── TestExecutionReport.md                     # Báo cáo thực thi chi tiết (Baseline + Rerun)
│       ├── DefectAnalysis.md                          # Phân tích 12 defects & kịch bản demo DEF-PC-001
│       ├── 23130216_QuachHongNhan_FunctionAnalysis.md # Phân tích chức năng PC, SF, ST
│       ├── 23130216_QuachHongNhan_AutomationPlan.md   # Kế hoạch Automation & đánh giá rủi ro
│       ├── Build PC/index.html                        # Báo cáo HTML di động chức năng Build PC
│       ├── Sforum/index.html                          # Báo cáo HTML di động chức năng Sforum
│       ├── Store Locator/index.html                   # Báo cáo HTML di động chức năng Store Locator
│       └── Integration/runs/
│           ├── final-20261202225613-13186/            # Lượt chạy Baseline đủ 71 test (logs/, report/, results.json)
│           └── final-20261202231053-13710/            # Lượt chạy Targeted Rerun 3 case (SF-022, ST-003, ST-012)
│
└── Envidence - Group15/                               # Lưu ý giữ nguyên tên thư mục theo chuẩn main
    └── 23130216_QuachHongNhan/
        ├── Build PC/
        │   ├── defects/G15_23130216_PC_001..004/      # Ảnh trước/sau & *_observation.json (DEF-PC-001..004)
        │   └── defect-demo/buildpc-search-*/          # Ảnh & JSON của lượt chạy demo DEF-PC-001
        ├── Sforum/
        │   └── defects/G15_23130216_SF_001..004/      # Ảnh trước/sau & *_observation.json (DEF-SF-001..004)
        ├── Store Locator/
        │   └── defects/G15_23130216_ST_001..004/      # Ảnh trước/sau & *_observation.json (DEF-ST-001..004)
        └── Integration/runs/
            ├── final-20261202225613-13186/            # 68 screenshots thực thi & artifacts (test-failed-1.png, error-context.md)
            └── final-20261202231053-13710/            # 3 screenshots targeted rerun & artifacts
```

---

## 6. Hướng dẫn cài đặt và cấu hình

### 6.1. Yêu cầu hệ thống

- **Node.js `>= 20`** và `npm` (kiểm tra bằng `node -v && npm -v`).
- Trình duyệt **Chromium** của Playwright (hoặc **Google Chrome** khi truyền `PW_CHANNEL=chrome`).
- Kết nối mạng truy cập được tới `https://cellphones.com.vn`.

### 6.2. Các bước cài đặt

Từ thư mục gốc repository:

```bash
cd "Automation Testing Project - Group 15/23130216_QuachHongNhan"
npm run setup          # Tương đương: npm ci && npx playwright install chromium
```

Kiểm tra cài đặt thành công, tính đầy đủ tài liệu/minh chứng và nhận diện đủ kịch bản (không truy cập mạng):

```bash
npm run doctor         # Kiểm tra Node.js, Playwright, Chromium, 14 tệp source, 9 báo cáo & 12/12 defect evidence
npm run test:list
```

Chạy **1 lệnh kiểm chứng trọn gói Mục tiêu cuối cùng** (Doctor → Liệt kê 71 test → Smoke live 3 module + tự tạo báo cáo HTML/JSON/ảnh → Tái hiện live defect `DEF-PC-001`):

```bash
# Chạy có giao diện (phù hợp demo trực tiếp trước giảng viên)
npm run verify:final

# Hoặc chạy headless nhanh
PW_HEADLESS=1 npm run verify:final

# Hoặc chỉ chạy Smoke nhanh 3 module (PC-001, SF-001, SF-005, ST-001)
PW_HEADLESS=1 npm run test:smoke
```

Kết quả mong đợi: liệt kê đầy đủ **`Total: 71 tests in 3 files`** (`[pc]`: 21, `[sf]`: 25, `[st]`: 25).

### 6.3. Cấu hình thực thi và biến môi trường

Cấu hình mặc định trong [`playwright.config.js`](playwright.config.js):

- **Chế độ chạy:** `workers: 1`, `fullyParallel: false`, `retries: 0`, mặc định mở giao diện (`headless: false`, `slowMo: 250ms`).
- **Môi trường trình duyệt:** `baseURL: 'https://cellphones.com.vn'`, `browserName: 'chromium'`, `locale: 'vi-VN'`, `viewport: 1280×800` (3 test responsive mobile `PC-036`, `SF-025`, `ST-025` tự động mở context `390×844`).
- **Timeout:** mặc định `45000ms` (`pc`: `60000ms`, riêng `PC-007..014`: `150000ms`), `expect.timeout: 8000ms`, `actionTimeout: 20000ms`, `navigationTimeout: 30000ms`.
- **Artifacts:** `trace: 'retain-on-failure'`, `screenshot: 'only-on-failure'` cộng thêm hook `afterEach` trong [`support/fixtures.cjs`](support/fixtures.cjs) tự động chụp ảnh cho mọi test đã thực thi.

Các biến môi trường hỗ trợ:

| Biến môi trường | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `PW_HEADLESS` | `1` / `0` | `0` (có giao diện) | `PW_HEADLESS=1` chạy không giao diện (`slowMo: 0`) |
| `PW_CHANNEL` | `chrome` | Chromium Playwright | Dùng trình duyệt Google Chrome đã cài sẵn trên máy |
| `RECORD_DEMO` | `1` | `off` | Ghi video `1280×800` cho toàn bộ test vào thư mục `artifacts/` |
| `GROUP15_RUN_ID` | `[A-Za-z0-9_-]+` | Tự sinh `final-YYYYMMDDHHMMSS-PID` | Đặt Run ID tùy chọn khi gọi trực tiếp `npx playwright test` |

Ví dụ trên **macOS / Linux** và **Windows PowerShell**:

```bash
# macOS / Linux
PW_HEADLESS=1 npm run test:sf
PW_CHANNEL=chrome npm run test:pc
```

```powershell
# Windows PowerShell
$env:PW_HEADLESS="1"; npm run test:sf
$env:PW_CHANNEL="chrome"; npm run test:pc
```

---

## 7. Hướng dẫn chạy Test Scripts theo từng chức năng

Di chuyển vào thư mục mã nguồn (nếu đang ở thư mục gốc repository):

```bash
cd "Automation Testing Project - Group 15/23130216_QuachHongNhan"
```

### 7.1. Chạy từng chức năng riêng lẻ

| Chức năng | Lệnh chạy mặc định (headed) | Lệnh chạy headless (macOS/Linux) | Lệnh Playwright trực tiếp |
|---|---|---|---|
| **Build PC (`pc`)** | `npm run test:pc` | `PW_HEADLESS=1 npm run test:pc` | `npx playwright test "Build PC" --project=pc` |
| **Sforum (`sf`)** | `npm run test:sf` | `PW_HEADLESS=1 npm run test:sf` | `npx playwright test "Sforum" --project=sf` |
| **Store Locator (`st`)** | `npm run test:st` | `PW_HEADLESS=1 npm run test:st` | `npx playwright test "Store Locator" --project=st` |

### 7.2. Chạy lọc một hoặc nhiều Test Case cụ thể

Dùng cờ `-g` (grep theo mã hoặc tên test):

```bash
# Chạy một Test Case cụ thể
node run-suite.cjs --project=pc -g "PC-006"

# Chạy nhóm Test Case cần kiểm chứng lại (ví dụ targeted rerun)
node run-suite.cjs -g "SF-022|ST-003|ST-012"
```

### 7.3. Chạy Demo tái hiện Defect khi bảo vệ (`DEF-PC-001`)

Script [`defects/reproduce-defect.cjs`](defects/reproduce-defect.cjs) tái hiện trực tiếp lỗi `DEF-PC-001` (nhập chính xác tên CPU đang có trong modal Build PC nhưng trả về sai dòng/khác hãng hoặc rỗng khi `filter_price: {from: 0, to: 0}`):

```bash
# Có giao diện (slowMo 300ms để trình diễn trực tiếp)
npm run demo:defect

# Không giao diện
PW_HEADLESS=1 npm run demo:defect
```

- Kết quả in `REPRODUCED` (exit code `0`) xác nhận tái hiện thành công defect; kết quả này **không** làm thay đổi trạng thái `Failed` của acceptance case `PC-025`.
- Bằng chứng gồm 2 ảnh trước/sau và JSON truy vấn GraphQL được lưu tự động tại `../../Envidence - Group15/23130216_QuachHongNhan/Build PC/defect-demo/`.

---

## 8. Hướng dẫn chạy toàn bộ Test Suite

Từ thư mục `Automation Testing Project - Group 15/23130216_QuachHongNhan`:

```bash
# Chạy toàn bộ 3 chức năng cá nhân (71 khai báo test / 86 TC ID) — mặc định có giao diện
npm test

# Chạy rõ chế độ headed
npm run test:headed

# Chạy toàn bộ ở chế độ headless (nhanh hơn, khuyến nghị cho lượt chạy đầy đủ)
PW_HEADLESS=1 npm test

# Chạy toàn bộ và quay video demo (1280x800)
RECORD_DEMO=1 npm test
```

**Lưu ý khi chạy toàn bộ Test Suite:**

- `npm test` tại thư mục này chạy **toàn bộ bộ kịch bản cá nhân** của thành viên `23130216_QuachHongNhan` (gồm cả 3 project `pc`, `sf`, `st`), **không** phải Full Suite toàn bộ 5 thành viên của Group 15.
- Thời gian chạy tuần tự (`1 worker`, `retries: 0`) khoảng **7–8 phút** (baseline thực tế: `437,55s`).
- Kết thúc lượt chạy sẽ ghi nhận **3 case `Skipped`** (`PC-024`, `PC-027`, `PC-028`) và **12 acceptance case `Failed`** khớp 12 defect thật trên website CellphoneS (exit code khác `0` là kết quả trung thực mong đợi).

---

## 9. Hướng dẫn xem Test Reports và Screenshots

### 9.1. Tài liệu phân tích và báo cáo tổng hợp

- [Báo cáo thực thi cá nhân (`TestExecutionReport.md`)](<../../Test Report - Group 15/23130216_QuachHongNhan/TestExecutionReport.md>)
- [Báo cáo phân tích 12 Defects (`DefectAnalysis.md`)](<../../Test Report - Group 15/23130216_QuachHongNhan/DefectAnalysis.md>)
- [Phân tích chức năng (`23130216_QuachHongNhan_FunctionAnalysis.md`)](<../../Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_FunctionAnalysis.md>)
- [Kế hoạch Automation (`23130216_QuachHongNhan_AutomationPlan.md`)](<../../Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_AutomationPlan.md>)
- [Workbook 86 Test Case ID (`Group15_23130216_QuachHongNhan.xlsx`)](<../../Test Report - Group 15/23130216_QuachHongNhan/Group15_23130216_QuachHongNhan.xlsx>)
- [Workbook 12 Defects (`23130216_QuachHongNhan_Defects.xlsx`)](<../../Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_Defects.xlsx>)

### 9.2. Báo cáo HTML theo chức năng và theo từng lượt chạy (`Run ID`)

- **Báo cáo HTML di động theo từng chức năng** (mở trực tiếp bằng trình duyệt):
  - [Build PC (`Build PC/index.html`)](<../../Test Report - Group 15/23130216_QuachHongNhan/Build PC/index.html>)
  - [Sforum (`Sforum/index.html`)](<../../Test Report - Group 15/23130216_QuachHongNhan/Sforum/index.html>)
  - [Store Locator (`Store Locator/index.html`)](<../../Test Report - Group 15/23130216_QuachHongNhan/Store Locator/index.html>)
- **Báo cáo các lượt chạy đã lưu (`Integration/runs/`):**
  - Baseline 71 test: [HTML (`final-20261202225613-13186`)](<../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/final-20261202225613-13186/report/index.html>) | [Summary MD](<../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/final-20261202225613-13186/report/execution-summary.md>) | [Summary JSON](<../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/final-20261202225613-13186/report/execution-summary.json>)
  - Targeted Rerun 3 case: [HTML (`final-20261202231053-13710`)](<../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/final-20261202231053-13710/report/index.html>) | [Summary JSON](<../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/final-20261202231053-13710/report/execution-summary.json>)
- **Mở báo cáo Playwright tương tác cho lượt chạy mới vừa thực thi:**
  ```bash
  npx playwright show-report "../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/<run-id>/report"
  ```
- Mỗi thư mục `<run-id>` còn lưu đầy đủ `results.json` và thư mục `logs/` gồm `command.json`, `console.log`, `exit.json`, `source-hashes.json` (mã băm SHA-256 của bộ mã nguồn tại thời điểm chạy).

### 9.3. Xem Screenshots và bằng chứng Defect

Toàn bộ minh chứng lưu tại `../../Envidence - Group15/23130216_QuachHongNhan/`:

- **Ảnh chụp tự động sau mỗi test (`screenshots/`):**
  - Đường dẫn: `../../Envidence - Group15/23130216_QuachHongNhan/Integration/runs/<run-id>/screenshots/`
  - Tên tệp theo quy ước `<project>_<TC_ID>_<hash8>_<status>.png` (gồm **68 ảnh** của baseline `final-20261202225613-13186` và **3 ảnh** của rerun `final-20261202231053-13710`).
- **Artifacts khi test lỗi (`artifacts/`):**
  - Đường dẫn: `../../Envidence - Group15/23130216_QuachHongNhan/Integration/runs/<run-id>/artifacts/<test-slug>/`
  - Gồm ảnh chụp tại điểm lỗi (`test-failed-1.png`), DOM snapshot (`error-context.md`), ảnh đính kèm (`attachments/`), và tệp `trace.zip` cho lượt chạy mới (xem qua `npx playwright show-trace <path-to-trace.zip>`).
- **Minh chứng 12 Defect thực tế (ảnh trước/sau & `*_observation.json`):**
  - `../../Envidence - Group15/23130216_QuachHongNhan/Build PC/defects/G15_23130216_PC_001..004/`
  - `../../Envidence - Group15/23130216_QuachHongNhan/Sforum/defects/G15_23130216_SF_001..004/`
  - `../../Envidence - Group15/23130216_QuachHongNhan/Store Locator/defects/G15_23130216_ST_001..004/`
- **Minh chứng Demo bảo vệ `DEF-PC-001`:**
  - Thư mục `../../Envidence - Group15/23130216_QuachHongNhan/Build PC/defect-demo/` (bản đối chứng gần nhất: [`attempt-buildpc-search-1796224914941.json`](<../../Envidence - Group15/23130216_QuachHongNhan/Build PC/defect-demo/buildpc-search-1796224914941/attempt-buildpc-search-1796224914941.json>)).
- **Bản sao lưu Google Drive / Sheets đồng bộ nhóm:**
  - Minh chứng Drive cá nhân: [23130216_QuachHongNhan (Google Drive)](https://drive.google.com/drive/folders/1p5FU-0mUDFVY5X3w3062FPIvfkfenEuy)
  - Bảng tổng hợp lỗi chung Group 15: [Group15_Defects.xlsm](https://docs.google.com/spreadsheets/d/1dIOwaKVRU26xVzoKEIkVsbcBFoH4Su5j/edit)
