# 3.1. FUNCTION ANALYSIS – PHÂN TÍCH 03 CHỨC NĂNG

- **Nhóm:** Group 15
- **Thành viên:** Võ Đại Thành Tài – MSSV: `22130243`
- **Website kiểm thử (AUT):** `https://cellphones.com.vn`

---

## 1. Chức năng 1: Payment Installment (`PAYMENT_INSTALLMENT` – Mua trả góp)

- **Mục đích và nghiệp vụ:**
  Cho phép khách hàng xem các phương án trả góp (qua **Công ty tài chính** như Shinhan Finance, Home Credit, HD Saison, Mirae Asset, MCredit hoặc qua **Thẻ tín dụng** các ngân hàng), chọn tỷ lệ trả trước, kỳ hạn vay, so sánh số tiền góp mỗi tháng/chênh lệch và chuyển sang bước đăng ký thông tin trả góp.
- **Luồng xử lý chính:**
  1. Khách hàng truy cập trang chi tiết sản phẩm (PDP, ví dụ `/iphone-18-pro-max.html`), chọn phiên bản/màu sắc.
  2. Bấm nút **`TRẢ GÓP 0%`** (hoặc `Trả góp qua thẻ`) để mở popup *"Thông tin các gói trả góp"*.
  3. Chọn hình thức trả góp (Công ty tài chính / Thẻ tín dụng / Mua trước trả sau), chọn ngân hàng/loại thẻ (VISA, Mastercard, JCB...), mức trả trước (30%, 50%...) và kỳ hạn (3, 6, 9, 12 tháng).
  4. Hệ thống tính toán và hiển thị: giá mua trả góp, số tiền trả trước, góp mỗi tháng, chênh lệch, tổng tiền.
  5. Bấm **`Xác nhận trả góp`** để chuyển sang form nhập thông tin đăng ký (Họ tên, SĐT, CCCD, Email, địa điểm nhận hàng). *(Kiểm thử dừng trước bước xác nhận đặt hàng thật).*
- **Điều kiện đầu vào & đầu ra:**
  - **Đầu vào:** Sản phẩm còn kinh doanh và hỗ trợ trả góp; lựa chọn loại trả góp, công ty tài chính/ngân hàng, loại thẻ, % trả trước, kỳ hạn; thông tin khách hàng (Họ tên, SĐT, CCCD, Email, cửa hàng/địa chỉ nhận hàng).
  - **Đầu ra:** Bảng tính trả góp tương ứng (trả trước, góp/tháng, chênh lệch, tổng tiền); thông báo validation nếu nhập thiếu/sai định dạng; màn hình chuyển bước đăng ký trả góp.
- **Quy tắc nghiệp vụ (Business Rules):**
  - Tổng tiền trả góp = Số tiền trả trước + (Góp mỗi tháng × Số kỳ hạn) (chênh lệch làm tròn theo quy định đối tác).
  - Khi đổi biến thể sản phẩm (256GB → 512GB), giá gốc và số tiền trả góp phải cập nhật tương ứng.
  - Khách hàng phải chọn đầy đủ phương thức nhận hàng và nhập đúng định dạng SĐT/Email/CCCD trước khi tiếp tục.
- **Trường hợp ngoại lệ & tình huống dễ phát sinh lỗi:**
  - Nhấn F5 (Reload) khi đang mở popup trả góp làm mất lựa chọn vì state không lưu trên URL.
  - Đổi nhanh giữa nhiều kỳ hạn / công ty tài chính / ngân hàng dẫn đến hiển thị lệch giá tạm thời.
  - Bỏ trống trường bắt buộc, nhập Email/SĐT/CCCD sai định dạng hoặc chứa khoảng trắng đầu/cuối.

---

## 2. Chức năng 2: Trade-in (`TRADE_IN` – Thu cũ đổi mới)

- **Mục đích và nghiệp vụ:**
  Hỗ trợ khách hàng định giá thiết bị cũ đang sử dụng, chọn sản phẩm mới muốn lên đời để xem mức giá bù chênh lệch/trợ giá dự kiến, tra cứu chính sách thu cũ qua số IMEI (**S-BuyBack**), hoặc gửi thông tin đăng ký tư vấn khi thiết bị không có trong danh mục.
- **Luồng xử lý chính:**
  1. Truy cập trang `/thu-cu-doi-moi` (từ menu chính hoặc URL trực tiếp).
  2. Tìm kiếm thiết bị cũ qua ô tìm kiếm hoặc chọn từ danh mục nổi bật (iPhone, Samsung, MacBook...).
  3. Chọn tình trạng máy cũ theo các mức do website cung cấp (từ máy đẹp đến lỗi nặng nhất được hỗ trợ) để cập nhật giá thu dự kiến.
  4. Tìm và chọn sản phẩm mới muốn lên đời ở bước tiếp theo, sau đó xem màn hình xác nhận thông tin Trade-in (hoặc quay lại chỉnh sửa thiết bị/tình trạng).
  5. Ngoài ra: tra cứu S-BuyBack bằng số IMEI 15 số, mở hướng dẫn xem IMEI / liên kết định giá trên App, hoặc điền form **Đăng ký tư vấn**.
- **Điều kiện đầu vào & đầu ra:**
  - **Đầu vào:** Từ khóa tên model máy cũ / máy mới; lựa chọn tình trạng ngoại quan/chức năng; mã IMEI (15 chữ số); thông tin form tư vấn (Họ tên, SĐT, Email, tên thiết bị).
  - **Đầu ra:** Danh sách gợi ý model khớp từ khóa (hoặc thông báo không tìm thấy); giá thu cũ dự kiến thay đổi theo tình trạng máy; kết quả tra cứu S-BuyBack; thông báo validation cho form tư vấn/IMEI.
- **Quy tắc nghiệp vụ (Business Rules):**
  - Thiết bị có tình trạng càng tốt thì giá thu cũ càng cao; thay đổi tình trạng phải cập nhật lại giá thu tương ứng.
  - Ô tìm kiếm máy cũ và ô tìm kiếm sản phẩm lên đời hoạt động độc lập, không ghi đè lẫn nhau.
  - Số IMEI hợp lệ chuẩn gồm 15 chữ số; không sử dụng dữ liệu IMEI cá nhân thật của khách hàng khi kiểm thử tự động nếu chưa được cấp phép fixture.
- **Trường hợp ngoại lệ & tình huống dễ phát sinh lỗi:**
  - Nhập chuỗi quá dài (> 255–300 ký tự) hoặc ký tự đặc biệt/HTML vào ô tìm kiếm thiết bị cũ.
  - Nhập IMEI sai định dạng (chứa chữ cái, thiếu/thừa 15 ký tự) hoặc để trống.
  - Overlay popup/khung Live Chat che khuất nút chọn trên giao diện hoặc thiết bị viewport nhỏ.
  - Thiếu thuộc tính `required` / `aria-required` hoặc thiếu kiểm tra khoảng trắng ở form tư vấn.

---

## 3. Chức năng 3: Checkout Form (`CHECKOUT_FORM` – Thông tin đặt hàng, giao nhận & VAT)

- **Mục đích và nghiệp vụ:**
  Tiếp nhận và xác thực thông tin người mua, hình thức nhận hàng (Giao hàng tận nơi / Nhận tại cửa hàng), địa chỉ/cửa hàng nhận, ghi chú giao hàng và thông tin xuất hóa đơn công ty (VAT) trước khi chuyển sang bước thanh toán.
- **Luồng xử lý chính:**
  1. Từ PDP bấm **`Mua ngay`** (xử lý đăng nhập Smember nếu website yêu cầu) → điều hướng vào Giỏ hàng (`/cart`).
  2. Tick chọn sản phẩm cần mua → bấm nút tiến hành đặt hàng để vào màn hình Checkout (`Thông tin thanh toán`).
  3. Nhập/kiểm tra thông tin khách hàng (Họ tên, Số điện thoại, Email).
  4. Chọn hình thức nhận hàng: **Giao hàng tận nơi** (nhập địa chỉ/tỉnh-thành-quận-phường) hoặc **Nhận tại cửa hàng** (chọn chi nhánh còn hàng).
  5. Nhập ghi chú giao hàng (nếu có), bật/tắt tùy chọn **Xuất hóa đơn công ty (VAT)** (Tên công ty, Địa chỉ công ty, Mã số thuế, Email nhận hóa đơn nếu hiển thị) và kiểm tra chuyển bước tiếp theo. *(Dừng trước bước xác nhận đặt hàng cuối cùng).*
- **Điều kiện đầu vào & đầu ra:**
  - **Đầu vào:** Sản phẩm được chọn trong giỏ hàng; Họ tên, SĐT, Email; Phương thức nhận hàng & Địa chỉ/Cửa hàng; Ghi chú; Thông tin hóa đơn công ty (tùy chọn).
  - **Đầu ra:** Hiển thị đúng nhóm trường theo phương thức nhận hàng; thông báo lỗi validation nếu bỏ trống hoặc sai định dạng; cho phép chuyển sang bước thanh toán khi dữ liệu hợp lệ (và không bị chặn bởi CAPTCHA).
- **Quy tắc nghiệp vụ (Business Rules):**
  - Chưa tick chọn sản phẩm trong giỏ hàng thì không thể tiến hành đặt hàng (nút CTA ở trạng thái disabled).
  - Chuyển đổi giữa *Giao hàng tận nơi* và *Nhận tại cửa hàng* chỉ hiển thị và validate nhóm trường tương ứng.
  - Khi bật xuất hóa đơn công ty, các trường thông tin doanh nghiệp (Tên công ty, Địa chỉ, MST) trở thành bắt buộc.
- **Trường hợp ngoại lệ & tình huống dễ phát sinh lỗi:**
  - Nút CTA trong giỏ hàng bị disabled khi chưa tick sản phẩm nhưng không có tooltip/hướng dẫn nguyên nhân.
  - Nhập Họ tên chỉ có khoảng trắng, SĐT chứa chữ cái, Email sai định dạng hoặc ghi chú rất dài.
  - Danh sách cửa hàng nhận hàng thay đổi theo tồn kho/khu vực thực tế; CAPTCHA xuất hiện ngẫu nhiên theo phiên; giao diện Checkout chưa tách trường Email nhận VAT riêng.
  - Nhấn F5 Refresh hoặc Back/Forward trong lúc đang điền form Checkout.
