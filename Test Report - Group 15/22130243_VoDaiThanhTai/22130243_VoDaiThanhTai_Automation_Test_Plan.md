# 3.4. AUTOMATION TEST PLAN – KẾ HOẠCH KIỂM THỬ TỰ ĐỘNG

- **Nhóm:** Group 15
- **Thành viên:** Võ Đại Thành Tài – MSSV: `22130243`
- **Website kiểm thử (AUT):** `https://cellphones.com.vn`

---

## 1. Phạm vi và Test Cases được lựa chọn tự động hóa
- Tự động hóa toàn bộ **90 Test Cases** của 03 chức năng (**30 TC/chức năng**):
  - **Installment:** `PAYMENT_INSTALLMENT_View_01` → `PAYMENT_INSTALLMENT_Val_30` (30 TC)
  - **Trade-in:** `TRADE_IN_Page_01` → `TRADE_IN_Consult_30` (30 TC)
  - **Checkout Form:** `CHECKOUT_PDP_01` → `CHECKOUT_Submit_30` (30 TC)
- Các trường hợp phụ thuộc dữ liệu đặc thù không được cấp trên môi trường production công khai (như `IMEI_TEST_FIXTURE` của S-BuyBack ở `TRADE_IN_IMEI_26`, CAPTCHA ở `CHECKOUT_Captcha_29`, hoặc biến động tồn kho cửa hàng/trường VAT riêng) được thiết kế cơ chế **`SKIP` có kiểm soát** kèm lý do rõ ràng, tuyệt đối không giả mạo dữ liệu hay vượt CAPTCHA.
- Bổ sung script thăm dò lỗi nâng cao (`probe_defects_deep.js`) cho các ca biên, F5 Refresh, Back/Forward, chuyển biến thể và nhiều tab.

## 2. Công cụ Automation Testing lựa chọn
- **Công cụ:** **Playwright (Node.js + Chromium/Chrome/Edge)** (`playwright`).
- **Lý do lựa chọn:**
  - Hỗ trợ cơ chế auto-waiting ổn định với giao diện SPA/React/Next.js của CellphoneS.
  - Xử lý linh hoạt các dialog/overlay (`Radix UI`, cookie popup, khung Live Chat che nút).
  - Tích hợp sẵn chụp ảnh màn hình, quay video toàn phiên (`recordVideo`) và dễ dàng xuất báo cáo JSON/CSV/HTML.

## 3. Tổ chức Test Scripts
- Lưu trong GitHub Repository chung của nhóm (`CellphoneS_SoftwareTesting_Group15`), thư mục cá nhân `22130243_VoDaiThanhTai`:
  - `Installment.js` (30 TC)
  - `TradeIn.js` (30 TC)
  - `CheckoutForm.js` (30 TC)
  - `probe_defects_deep.js` (script thăm dò lỗi nâng cao Mục 3.6)

## 4. Test Data sử dụng
- **Sản phẩm test:** `https://cellphones.com.vn/iphone-18-pro-max.html` (256GB) và `https://cellphones.com.vn/iphone-18-pro-max-512gb.html` (512GB).
- **Dữ liệu giả lập an toàn:** Tên `Nguyen Van Test`, SĐT `0901234567`, Email `checkout.test@example.com`, Địa chỉ/MST giả lập (`0000000000`), chuỗi biên 300–550 ký tự, chuỗi XSS `<script>alert('xss')</script>` (chỉ kiểm tra trên input search, tuyệt đối không gửi đơn hàng hay lead thật).
- **Tài khoản đăng nhập Smember test** (qua biến môi trường `CPS_USERNAME` / `CPS_PASSWORD`) dùng khi website yêu cầu đăng nhập vào giỏ hàng/trả góp.

## 5. Cách chạy và kiểm tra kết quả
- Cài đặt dependencies ở thư mục dự án:
  ```bash
  npm install
  npx playwright install chromium
  ```
- Chạy từng chức năng bằng Node.js:
  ```bash
  node Installment.js
  node TradeIn.js
  node CheckoutForm.js
  node probe_defects_deep.js
  ```
- Mỗi script tự động kiểm tra assertion DOM/URL/Text cho từng Test Case, phân loại trạng thái `PASS`, `FAIL` hoặc `SKIP`, ghi nhận thời gian chạy (`durationMs`) và lý do lỗi (nếu có), đồng thời đồng bộ vào file `Project_CellphoneS_TestCases_Main.xlsm` qua `sync_xlsm.py`.

## 6. Thu thập Screenshot, Logs và Test Reports
- **Screenshots:** Tự động chụp ảnh cho cả `PASS`, `FAIL`, `SKIP` (30 ảnh/chức năng + ảnh bằng chứng probe), lưu trong `Screenshots/`.
- **Video:** Bật `recordVideo` kích thước `1440x900` lưu dưới dạng `.webm` (30 video tương ứng 30 test cases/chức năng).
- **Reports & Logs:** Xuất đồng thời 3 định dạng `*-results.json`, `*_Test_Report.csv`, `*_Test_Report.html` cho từng module.
