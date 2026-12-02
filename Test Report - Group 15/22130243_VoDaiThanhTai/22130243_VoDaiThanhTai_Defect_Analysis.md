# 3.8. TEST EXECUTION REPORT & DEFECT ANALYSIS (PHẦN CÁ NHÂN)

- **Nhóm:** Group 15
- **Thành viên:** Võ Đại Thành Tài – MSSV: `22130243`
- **Website kiểm thử (AUT):** `https://cellphones.com.vn`

---

## A. Kết quả thực thi Automation Test Suite (3 chức năng – 90 Test Cases)

| STT | Module | Tổng số TC | Pass | Fail | Skip | Test Coverage | Successful Coverage | Báo cáo chi tiết |
|---:|---|---:|---:|---:|---:|---:|---:|---|
| 1 | `PAYMENT_INSTALLMENT` | 30 | 30 | 0 | 0 | 100.00% | 100.00% | `Installment_Test_Report.html` |
| 2 | `TRADE_IN` | 30 | 29 | 0 | 1 | 96.67% | 100.00% | `TradeIn_Test_Report.html` |
| 3 | `CHECKOUT_FORM` | 30 | 27 | 0 | 3 | 90.00% | 100.00% | `CheckoutForm_Test_Report.html` |
| **Tổng** | **3 Modules** | **90** | **86** | **0** | **4** | **95.56%** | **100.00%** | `Project_CellphoneS_TestCases_Main.xlsm` |

- **Giải trình 04 Test Cases `SKIP` hợp lệ:**
  1. `TRADE_IN_IMEI_26`: Chưa điền `IMEI_TEST_FIXTURE` được cấp phép (không dùng IMEI cá nhân thật).
  2. `CHECKOUT_Store_14`: Danh sách cửa hàng khả dụng không tải được tại thời điểm chạy phiên automation.
  3. `CHECKOUT_VAT_22`: Form Checkout hiện tại không tách ô Email nhận hóa đơn VAT riêng.
  4. `CHECKOUT_Captcha_29`: CAPTCHA không xuất hiện trong phiên Checkout đã đăng nhập.

---

## B. Thống kê và Phân tích Defects (Mục 3.6 & 3.8)

Tổng hợp từ file báo cáo lỗi [22130243_VoDaiThanhTai_Defects.xlsx](file:///c:/Folder%20Chung/Study/All%20Subject/Software%20Testing/Th%E1%BB%AD%20nghi%E1%BB%87m/22130243_VoDaiThanhTai_Defects.xlsx) (**36 Defects** — 12/chức năng) kết hợp bằng chứng kiểm thử thực tế trên `https://cellphones.com.vn` (`defect-probe-results/`):

### 1. Phân loại Defects theo Chức năng, Severity và Priority

| Chức năng | Mã Defect | Số lượng | Serious | Medium | Minor |
|---|---|---:|---:|---:|---:|
| **Checkout Form** (`CHECKOUT_FORM`) | `DEF-CHK-001` → `DEF-CHK-012` | 12 | 2 | 6 | 4 |
| **Installment** (`PAYMENT_INSTALLMENT`) | `DEF-INS-001` → `DEF-INS-012` | 12 | 7 | 4 | 1 |
| **Trade-in** (`TRADE_IN`) | `DEF-TRI-001` → `DEF-TRI-012` | 12 | 5 | 5 | 2 |
| **Tổng cộng** | **36 Defects** | **36** | **14** | **15** | **7** |

- **Phân bố theo Priority:** `Immediately`: **11**, `High`: **15**, `Medium`: **7**, `Low`: **3**.
- **Nhóm lỗi bao phủ:** Business Logic, State Management (chuyển tab/phương thức, F5 Refresh, Back/Forward), Input Validation, Boundary Value, Integration (đồng bộ biến thể/giá/giỏ hàng) và UX/Accessibility.

### 2. Các Defect tiêu biểu & Hướng khắc phục (Suggested Fixes)

1. **`DEF-CHK-001` – Giữ nhầm dữ liệu cửa hàng cũ khi chuyển sang "Giao hàng tận nơi" (Serious / Immediately)** *(TC liên quan: `CHECKOUT_Delivery_13`, `CHECKOUT_Store_14`, `CHECKOUT_Delivery_15`, `CHECKOUT_Submit_30`)*
   - **Nguyên nhân:** State của phương thức *"Nhận tại cửa hàng"* (`store_id`) không được reset khi người dùng chuyển sang tab *"Giao hàng tận nơi"*.
   - **Ảnh hưởng:** Dễ gây sai lệch địa điểm giao/nhận khi xử lý đơn hàng.
   - **Suggested Fix:** Reset toàn bộ trường cửa hàng cũ về `null` ngay khi sự kiện chuyển tab phương thức nhận hàng xảy ra.

2. **`DEF-INS-012` – Bấm "Thay đổi" ở khung Thông tin trả góp nhưng không cập nhật kỳ hạn mới (Serious / Immediately)** *(TC liên quan: `PAYMENT_INSTALLMENT_Val_30`, `PAYMENT_INSTALLMENT_Calc_06`)*
   - **Nguyên nhân:** Trang Checkout trả góp đọc lại dữ liệu cache ban đầu thay vì nhận state mới từ popup sau khi chỉnh sửa.
   - **Ảnh hưởng:** Khách hàng chọn kỳ hạn mới nhưng đơn hàng vẫn ghi nhận kỳ hạn cũ.
   - **Suggested Fix:** Cập nhật đồng bộ gói trả góp mới vào store/session trước khi điều hướng quay lại trang đăng ký.

3. **`DEF-CHK-007` – Nút CTA tại `/cart` bị disabled khi chưa tick sản phẩm nhưng thiếu hướng dẫn (Minor / Low – Đã xác minh thực tế)** *(TC liên quan: `CHECKOUT_Cart_02`, `CHECKOUT_PDP_01`)*
   - **Nguyên nhân:** Nút đặt hàng/trả góp (`TRẢ GÓP NGAY` / `Mua ngay`) chỉ đặt `disabled` mà không có `title`, `aria-label` hoặc dòng nhắc chọn sản phẩm.
   - **Ảnh hưởng:** Người dùng mới không biết lý do nút bị vô hiệu hóa khi vào giỏ hàng.
   - **Suggested Fix:** Thêm `title` và inline helper text *"Vui lòng chọn ít nhất 1 sản phẩm để tiếp tục"*. *(Bằng chứng: `CHK_PROBE_01_cart_unticked.png`).*

4. **`DEF-TRI-008` – Form Trade-in thiếu thuộc tính HTML `required` / `aria-required` (Minor / Low – Đã xác minh thực tế)** *(TC liên quan: `TRADE_IN_Consult_30`, `TRADE_IN_Consult_29`)*
   - **Nguyên nhân:** Các ô nhập liệu (như `name="imei"` và các trường tư vấn) thiếu `required` / `aria-required="true"` ở DOM.
   - **Ảnh hưởng:** Giảm khả năng hỗ trợ screen reader và không tận dụng được kiểm tra hợp lệ chuẩn HTML5 ở client.
   - **Suggested Fix:** Bổ sung `required` và `aria-required="true"` cho toàn bộ trường bắt buộc. *(Bằng chứng: `TRI_PROBE_01_consult_form_dom.png`).*

5. **Phát hiện bổ sung thực tế khi thăm dò sâu (State Management – `PAYMENT_INSTALLMENT_Open_02`):**
   - Khi mở popup *"Thông tin các gói trả góp"* trên PDP `iphone-18-pro-max.html` rồi nhấn **F5 (Reload)**, toàn bộ trạng thái popup đang chọn bị mất do không lưu trên URL query string. *(Bằng chứng: `INS_PROBE_02_before_reload.png` → `INS_PROBE_02_after_reload.png`).*

### 3. Đánh giá rủi ro còn tồn tại
- **Biến động giao diện & popup quảng cáo/cookie trên Production:** Các popup banner, cookie consent và khung Live Chat có thể che phủ nút thao tác hoặc thay đổi selector theo chiến dịch khuyến mãi.
- **Phụ thuộc trạng thái đăng nhập Smember & CAPTCHA:** Luồng vào giỏ hàng/Checkout phụ thuộc phiên đăng nhập và có thể kích hoạt xác thực khi chạy tần suất cao.
- **Dữ liệu IMEI S-BuyBack & tồn kho cửa hàng theo thời gian thực:** Cần fixture IMEI nội bộ do hệ thống cấp để kiểm thử đầy đủ nhánh trả về dữ liệu định giá S-BuyBack.

### 4. Hướng dẫn tái hiện nhanh 01 Defect thực tế khi giảng viên kiểm tra
*(Ví dụ tái hiện lỗi thực tế ngay trên website – `DEF-CHK-007` hoặc State Management trên `PAYMENT_INSTALLMENT_Open_02`):*
1. Mở trình duyệt truy cập `https://cellphones.com.vn/iphone-18-pro-max.html`.
2. Bấm nút **`Trả góp 0%`** để mở popup *"Thông tin các gói trả góp"*.
3. Nhấn phím **F5** (hoặc nút Reload của trình duyệt) để tải lại trang.
4. **Quan sát:** Toàn bộ popup và gói trả góp đang xem biến mất hoàn toàn, trang quay về trạng thái PDP mặc định ban đầu (URL không lưu trạng thái).
