# Automation Testing Cá Nhân — Võ Đại Thành Tài (22130243), Group 15

Thư mục này chứa bộ Automation Test Scripts (**Playwright + Node.js**) cho **03 chức năng (90 Test Cases)** trên website **CellphoneS** (`https://cellphones.com.vn`).

## 1. Cấu Trúc Thư Mục
- `Installment/Installment.js` — 30 Test Cases chức năng **Mua trả góp** (`PAYMENT_INSTALLMENT_View_01` → `PAYMENT_INSTALLMENT_Val_30`).
- `TradeIn/TradeIn.js` — 30 Test Cases chức năng **Thu cũ đổi mới** (`TRADE_IN_Page_01` → `TRADE_IN_Consult_30`).
- `Checkout Form/CheckoutForm.js` — 30 Test Cases chức năng **Biểu mẫu Checkout & Hóa đơn VAT** (`CHECKOUT_PDP_01` → `CHECKOUT_Submit_30`).
- `run-suite.cjs` — Script điều phối chạy toàn bộ 3 module hoặc từng module riêng, thu thập log và tổng hợp báo cáo.
- `package.json`, `package-lock.json` — Khai báo dependency `playwright` và các npm scripts.

## 2. Yêu Cầu Môi Trường & Cài Đặt
- **Node.js:** v18+ (khuyến nghị v20+)
- Cài đặt thư viện Playwright trong thư mục này:
  ```bash
  cd "Automation Testing Project - Group 15/22130243_VoDaiThanhTai"
  npm install
  npx playwright install chromium
  ```
- *(Tùy chọn)* Thiết lập biến môi trường tài khoản Smember test nếu chạy các luồng yêu cầu đăng nhập:
  ```bash
  set CPS_USERNAME=<sdt_tai_khoan_test>
  set CPS_PASSWORD=<mat_khau_test>
  ```

## 3. Hướng Dẫn Chạy Script
- Kiểm tra danh sách module và đường dẫn:
  ```bash
  npm run test:list
  ```
- Chạy **toàn bộ 3 module (90 Test Cases)**:
  ```bash
  npm test
  ```
- Chạy **từng chức năng riêng**:
  ```bash
  npm run test:installment
  npm run test:tradein
  npm run test:checkout
  ```
- Tổng hợp nhanh báo cáo từ kết quả JSON hiện có (không mở trình duyệt):
  ```bash
  npm run test:summary
  ```

## 4. Kết Quả & Bằng Chứng
- **Test Reports (HTML / CSV / JSON) & Excel:** `Test Report - Group 15/22130243_VoDaiThanhTai/`
- **Screenshots & Videos (`.webm`):** `Envidence - Group15/22130243_VoDaiThanhTai/`
- **Logs & Summary của lần chạy `run-suite.cjs`:** `suite-runs/<runId>/`
