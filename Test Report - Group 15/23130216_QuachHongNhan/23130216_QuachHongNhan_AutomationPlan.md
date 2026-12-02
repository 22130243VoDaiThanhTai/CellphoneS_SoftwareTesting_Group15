# Automation Test Plan — Quách Hồng Nhân, 23130216, Group 15

## 1. Mục tiêu, phạm vi và công cụ
* **Phạm vi cá nhân:** Tự động hóa các Test Cases phù hợp cho **03 chức năng** trên website CellphoneS (`https://cellphones.com.vn`):
  1. **Build PC (`pc`)** — `/may-tinh-de-ban/build-pc.html`
  2. **Sforum (`sf`)** — `/sforum`
  3. **Store Locator (`st`)** — `/dia-chi-cua-hang`
* **Công cụ & cấu hình:** Node.js `>= 20`, **Playwright Test (`@playwright/test` 1.64.1)**, Chrome/Chromium, `workers: 1`, `retries: 0`, `locale: vi-VN`, viewport mặc định `1280×800` (case responsive dùng `390×844`).
* **Tổ chức mã nguồn:**
  * `Automation Testing Project - Group 15/23130216_QuachHongNhan/Build PC/BuildPC.spec.mjs`
  * `Automation Testing Project - Group 15/23130216_QuachHongNhan/Sforum/Sforum.spec.cjs`
  * `Automation Testing Project - Group 15/23130216_QuachHongNhan/Store Locator/StoreLocator.spec.cjs`
  * Page Object: `pages/build-pc.mjs` | Helpers/Reporter: `support/` | Test Data: `test-data/data.json` | Demo Defect: `defects/reproduce-defect.cjs`.

---

## 2. Lựa chọn Test Cases tự động hóa

> Quy ước: `Yes` = đã có/sẽ triển khai automation với assertion đầy đủ; `Yes (có điều kiện)` = phụ thuộc dữ liệu động/mạng hoặc môi trường tải file; `No` = không phù hợp tự động hóa trên production hoặc UI hiện không hỗ trợ (giữ lý do skip rõ ràng).

### 2.1. Build PC (`PC`)
| Test Case ID | Automation | Điều kiện / Lý do |
|---|---|---|
| `PC-001`, `PC-002`, `PC-023` | Yes | Mở trang, kiểm tra tiêu đề và trạng thái cấu hình rỗng |
| `PC-003` | Yes | Điều hướng từ danh mục Máy tính để bàn sang Build PC |
| `PC-004`, `PC-005` | Yes | Mở/đóng popup danh sách CPU không chọn |
| `PC-006`..`PC-014`, `PC-019` | Yes | Chọn CPU và đủ 8 nhóm linh kiện cốt lõi, đối chiếu công thức tổng tiền |
| `PC-015`..`PC-018`, `PC-020`..`PC-022` | Yes | Thay linh kiện, xóa có xác nhận, bảo toàn nhóm khác, tính chênh lệch, reset |
| `PC-024` | No / Có điều kiện | Phụ thuộc dữ liệu SKU hết hàng thực tế tại thời điểm chạy |
| `PC-025`, `PC-026` | Yes | Tìm kiếm CPU theo tên, chuỗi không khớp và xóa từ khóa khôi phục danh sách |
| `PC-027`, `PC-028` | No | UI khảo sát chưa có chức năng Lưu/Mở cấu hình |
| `PC-029` | Yes (có điều kiện) | Bắt sự kiện download tệp báo giá/cấu hình trên trình duyệt |
| `PC-030` | Yes | Nhấp đúp nút Chọn, xác minh không sinh trùng linh kiện |
| `PC-031+` *(bổ sung Final)* | Yes | `[Cập nhật sau khi bổ sung các case State F5/Back/2 tab, Boundary số lượng, Input Validation]` |

### 2.2. Sforum (`SF`)
| Test Case ID | Automation | Điều kiện / Lý do |
|---|---|---|
| `SF-001`..`SF-006` | Yes | Trang chủ, tìm `iPhone`, tìm rỗng, mở bài chi tiết, điều hướng `Tin công nghệ`, logo về trang chủ |
| `SF-007`..`SF-030` *(bổ sung Final)* | Yes | `[Cập nhật bảng phân loại sau khi mở rộng đủ 8 nhóm Test Scenarios cho Sforum]` |

### 2.3. Store Locator (`ST`)
| Test Case ID | Automation | Điều kiện / Lý do |
|---|---|---|
| `ST-001`..`ST-006` | Yes | Mở trang, đối chiếu số đếm, lọc HCM/Quận 1, đổi tỉnh sang Hà Nội reset quận, SĐT `tel:`, link Google Maps |
| `ST-007`..`ST-030` *(bổ sung Final)* | Yes | `[Cập nhật bảng phân loại sau khi mở rộng đủ 8 nhóm Test Scenarios cho Store Locator]` |

---

## 3. Chiến lược Test Data, Thực thi & Thu thập Báo cáo
* **Test Data:** Lưu tách biệt tại `test-data/data.json` (URL, tên nhóm linh kiện, từ khóa tìm kiếm, tỉnh/quận). Không hardcode giá bán động hoặc số lượng cửa hàng cố định; đọc trực tiếp từ DOM rồi đối chiếu quan hệ toán học/logic.
* **Cách chạy:**
  * Kiểm tra nhận diện: `npm run test:list`
  * Chạy từng chức năng: `npm run test:pc`, `npm run test:sf`, `npm run test:st`
  * Chạy cả 3 chức năng cá nhân: `npm test`
  * Demo tái hiện 1 defect độc lập: `npm run demo:defect`
* **Thu thập Screenshot, Logs và Test Reports:**
  * `run-suite.cjs` tự tạo `runId` duy nhất (`final-YYYYMMDDHHMMSS-<pid>`), ghi `command.json`, `source-hashes.json`, `console.log`, `exit.json`.
  * Playwright sinh báo cáo HTML (`report/index.html`), JSON thô (`results.json`) và `summary-reporter.cjs` sinh `execution-summary.json` + `execution-summary.md` tại `Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/<runId>/`.
  * Fixture `support/fixtures.cjs` tự động chụp ảnh kết quả mỗi test đã chạy vào `Envidence - Group15/23130216_QuachHongNhan/Integration/runs/<runId>/screenshots/` và đính kèm vào báo cáo HTML.
* **Quy tắc an toàn:** Không đặt đơn hàng thật, không thanh toán, không vượt HTTP 403/CAPTCHA (gặp chặn sẽ ghi `website-blocked.json` và dừng tự động).

---

## 4. Rủi ro và Phương án xử lý

| Rủi ro | Phương án xử lý |
|---|---|
| Giá bán, tồn kho, danh sách bài viết/cửa hàng thay đổi động | Dùng assertion theo quan hệ dữ liệu ($\sum \text{giá} \times \text{SL}$, số đếm khớp số thẻ), không hardcode giá trị tĩnh |
| Popup quảng cáo ("Bữa khác nha!") / banner cookie can thiệp | Đóng popup qua UI đúng ngữ cảnh; tách riêng Sforum không dùng handler cookie toàn cục |
| Dịch vụ bên thứ ba (Map4D trên Store Locator) timeout | Ghi nhận log console/network thật, giữ trạng thái Fail trung thực và đối chiếu defect, không ép Pass |
| Flaky do mạng/hydration chậm | Dùng web-first assertion (`expect(...).toBeVisible()`, `expect.poll`), chờ response GraphQL tương ứng trước khi assert |
| Website chặn 403 / CAPTCHA | Giữ `workers: 1`, `slowMo: 300`, dừng ngay khi phát hiện challenge/403 |
