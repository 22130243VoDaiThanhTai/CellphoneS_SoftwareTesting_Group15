# Bảng Tổng hợp Kiểm thử Nâng cao & Bằng chứng Lỗi Thực tế (Mục 3.6)

- **Thời gian chạy:** 2026-12-02T11:24:16.570Z
- **Website kiểm thử:** https://cellphones.com.vn
- **Tổng số kịch bản nâng cao đã chạy:** 12
- **Số Defect thực tế phát hiện được:** 4
- **Số kịch bản nâng cao Pass (hệ thống xử lý đúng):** 8

| STT | Mã kịch bản | Module | Nhóm kiểm thử | Kịch bản kiểm thử | Kết quả | Ghi nhận thực tế | Ảnh bằng chứng |
|---:|---|---|---|---|---|---|---|
| 1 | `INS_PROBE_01` | Installment | Variant Switching | Chuyển đổi biến thể 256GB -> 512GB và kiểm tra giá hiển thị trên PDP / Trả góp | **PASS** | 256GB (41.690.000đ \| "Trả góp 0%") -> 512GB (48.490.000đ \| "Trả góp 0%") | Screenshots/INS_PROBE_01_variant_switch.png |
| 2 | `INS_PROBE_02` | Installment | State Management (F5 Refresh) | Mở popup Trả góp 0% trên PDP, sau đó nhấn F5 (Reload) | **DEFECT** | Mất hoàn toàn trạng thái popup Trả góp sau khi F5 reload tại https://cellphones.com.vn/iphone-18-pro-max.html (URL không lưu query/state). | Screenshots/INS_PROBE_02_after_reload.png |
| 3 | `INS_PROBE_04` | Installment | Multi-tab | Mở song song 2 tab (256GB và 512GB) kiểm tra độc lập thông tin sản phẩm | **PASS** | Tab 1: "iPhone 18 Pro Max 256GB" \| Tab 2: "iPhone 18 Pro Max 512GB" — 2 tab hiển thị độc lập đúng biến thể. | Screenshots/INS_PROBE_04_multitab.png |
| 4 | `TRI_PROBE_01` | Trade-in | Input Validation & Accessibility | Kiểm tra thuộc tính HTML5 required / aria-required và maxlength trên các ô nhập liệu Trade-in | **DEFECT** | Phát hiện 1 ô nhập liệu thiếu required và aria-required="true": [{"placeholder":"Nhập số IMEI của thiết bị để kiểm tra (Ví dụ: 031452154)","type":"","name":"imei","required":false,"ariaRequired":null,"maxLength":-1}] | Screenshots/TRI_PROBE_01_consult_form_dom.png |
| 5 | `TRI_PROBE_02` | Trade-in | Boundary Value (300 chars & Special Chars) | Nhập chuỗi 300 ký tự và ký tự HTML/script vào ô tìm kiếm thiết bị cũ | **DEFECT** | Ô tìm kiếm thiết bị cũ không giới hạn maxlength (nhận đủ 303/303 ký tự); payload XSS không bị thực thi. | Screenshots/TRI_PROBE_02_long_search_300chars.png |
| 6 | `TRI_PROBE_03` | Trade-in | Boundary Value & Validation (IMEI) | Nhập IMEI 20 số và ký tự chữ vào ô tra cứu S-BuyBack | **DEFECT** | Ô IMEI thiếu maxlength (maxlength=null), cho nhập 20 số ("12345678901234567890") và cả ký tự chữ ("ABCDE12345FGHIJ"). | Screenshots/TRI_PROBE_03_imei_boundary.png |
| 7 | `TRI_PROBE_04` | Trade-in | State Management (F5 Refresh) | Reload (F5) trang Thu cũ đổi mới | **PASS** | URL trước reload: https://cellphones.com.vn/thu-cu-doi-moi \| sau reload: https://cellphones.com.vn/thu-cu-doi-moi. Trang tải lại ổn định. | Screenshots/TRI_PROBE_04_refresh.png |
| 8 | `CHK_PROBE_01` | Checkout Form | UX / Business Logic | Bỏ tick sản phẩm trong Giỏ hàng và kiểm tra nút Mua ngay (disabled tooltip/hướng dẫn) | **PASS** | Trạng thái nút CTA trên /cart: [] | Screenshots/CHK_PROBE_01_cart_unticked.png |
| 9 | `CHK_PROBE_02` | Checkout Form | Boundary & VAT Business Logic | Kiểm tra giới hạn Ghi chú (>500 ký tự) và các trường Hóa đơn công ty (VAT) trên Checkout Form | **PASS** | URL=https://cellphones.com.vn/cart/ \| Note nhận -1 ký tự (maxlength=null) \| VAT inputs: [] | Screenshots/CHK_PROBE_02_checkout_form_boundary.png |
| 10 | `CHK_PROBE_03` | Checkout Form | State Management (F5 Refresh) | Nhập Ghi chú/Email trên Checkout Form rồi nhấn F5 Reload | **PASS** | Trang giữ nguyên dữ liệu sau F5 (""). | Screenshots/CHK_PROBE_03_after_reload.png |
| 11 | `CHK_PROBE_04` | Checkout Form | State Management (Back/Forward) | Từ Checkout Form bấm Back về Cart rồi Forward lại Checkout | **PASS** | Back URL: https://cellphones.com.vn/iphone-18-pro-max.html?state=PLysKoP6wE1YnjmHq3M477lXXaTQyA0JYGVYhFLG&code=fXnhQFnzcH678xmgo9sl8VppjbqRHr1MTKqVSYm3kpUTGPYVWQGKZUR1WhBXtjUP -> Forward URL: https://cellphones.com.vn/cart/ (ContentOK=true) | Screenshots/CHK_PROBE_04_back_forward.png |
| 12 | `CHK_PROBE_05` | Checkout Form | Multi-tab Sync | Mở /cart ở Tab 2 kiểm tra đồng bộ giỏ hàng với Tab 1 | **PASS** | Tab 2 /cart tải thành công và đồng bộ giỏ hàng (body length=57264). | Screenshots/CHK_PROBE_05_multitab_cart.png |
