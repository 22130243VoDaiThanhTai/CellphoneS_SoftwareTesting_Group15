# Function Analysis — Lê Quang Huy (22130100), Group 15

**Phạm vi:** 03 chức năng cá nhân trên website CellphoneS & Smember:
1. **AccountManagement (`ACC`)** – Quản lý thông tin cá nhân & Đổi mật khẩu (26 Test Cases)
2. **AddressBook (`ADDR`)** – Sổ địa chỉ giao hàng (24 Test Cases)
3. **Promotions (`PROMO`)** – Danh sách Khuyến mãi (31 Test Cases)

Tổng cộng: **81 Test Cases**. Khi kiểm thử các chức năng có đăng nhập chỉ sử dụng tài khoản cá nhân lưu trong `.env`; không thao tác tài khoản khác, không đặt đơn hàng thật và không gửi payload tấn công chủ động.

---

## 1. Quản lý thông tin cá nhân & Đổi mật khẩu (`AccountManagement`)

**Mục đích:** Cho phép người dùng đã đăng nhập xem, cập nhật họ tên, giới tính cá nhân và đổi mật khẩu tại trang tài khoản Smember.  
**URL cơ sở:** `https://smember.com.vn/user-info` (chuyển hướng từ trang chủ `https://cellphones.com.vn/`).

**Luồng xử lý chính:**
1. Mở trang `/user-info` → nếu chưa có phiên hợp lệ, chuyển hướng về màn hình đăng nhập Smember.
2. Xem các thông tin hồ sơ: Họ tên, Giới tính, Ngày sinh, Số điện thoại, Email.
3. Mở form `Cập nhật` thông tin cá nhân → sửa Họ tên / Giới tính → bấm lưu → tải lại trang hoặc đăng xuất/đăng nhập lại để kiểm tra đồng bộ.
4. Mở modal `Thay đổi mật khẩu` → nhập mật khẩu cũ, mật khẩu mới và xác nhận → kiểm tra thông báo và phiên làm việc.

| Thành phần | Điều kiện đầu vào (Input) | Đầu ra / Trạng thái hệ thống (Output) |
|---|---|---|
| Truy cập `/user-info` | Đã đăng nhập hoặc chưa đăng nhập | Đã đăng nhập hiển thị hồ sơ; chưa đăng nhập redirect về form đăng nhập |
| Các trường định danh | Bấm vào Ngày sinh, SĐT, Email | Trường chỉ đọc (disabled/read-only), không thể chỉnh sửa trực tiếp |
| Họ tên | Tiếng Việt có dấu, rỗng, số, ký tự đặc biệt, chuỗi 101 ký tự | Hợp lệ cho lưu; chuỗi rỗng/số/ký tự đặc biệt báo lỗi; biên >100 ký tự là điểm kiểm thử defect (`PI-09` / `DEF-01`) |
| Giới tính | Nam / Nữ / giá trị khác | Lưu thành công và đồng bộ sau reload / đăng nhập lại |
| Đổi mật khẩu | Trống, < độ dài tối thiểu, xác nhận lệch, trùng mật khẩu cũ, đổi hợp lệ | Báo lỗi validation tương ứng; mật khẩu hợp lệ đổi thành công (đã đăng nhập không yêu cầu OTP SMS) |

**Quy tắc nghiệp vụ (Business Rules):**
- Dữ liệu định danh (SĐT, Email, Ngày sinh) không được phép tự ý chỉnh sửa trên giao diện hồ sơ.
- Thay đổi họ tên/giới tính thành công phải đồng bộ bền vững qua F5 và đăng xuất/đăng nhập lại.
- Cập nhật đồng thời từ 2 tab cần tránh ghi đè dữ liệu mới (kiểm chứng ở `DEF-02`), và cần kiểm soát phiên cũ sau đổi mật khẩu (`DEF-03`, `DEF-06`).

**Trường hợp ngoại lệ:** Mất phiên/hết hạn cookie khi đang mở form; mở song song 2 tab thao tác cùng lúc; nhập mật khẩu mới trùng mật khẩu hiện tại.

---

## 2. Sổ địa chỉ giao hàng (`AddressBook`)

**Mục đích:** Quản lý danh sách địa chỉ nhận hàng cá nhân (thêm mới, chỉnh sửa, xóa, đặt làm địa chỉ mặc định) phục vụ giao hàng.  
**URL cơ sở:** `https://smember.com.vn/user-info` (khu vực Sổ địa chỉ).

**Luồng xử lý chính:**
1. Mở mục Sổ địa chỉ khi đã đăng nhập (nếu chưa đăng nhập → chuyển hướng về login).
2. Quan sát danh sách khi chưa có địa chỉ hoặc đã có nhiều địa chỉ.
3. Bấm `Thêm địa chỉ` → nhập thông tin, chọn Tỉnh/Thành phố → Quận/Huyện → Phường/Xã → Lưu.
4. Sửa thông tin địa chỉ đã lưu, đặt địa chỉ khác làm mặc định, hoặc xóa địa chỉ phụ (chặn xóa địa chỉ đang là mặc định).

| Thành phần | Điều kiện đầu vào (Input) | Đầu ra / Trạng thái hệ thống (Output) |
|---|---|---|
| Trạng thái truy cập | Chưa đăng nhập / Đã có hoặc chưa có địa chỉ | Chưa đăng nhập chuyển login; hiển thị danh sách hoặc màn hình trống kèm nút thêm |
| Chọn hành chính | Đổi Tỉnh/Thành phố trong dropdown | Danh sách Quận/Huyện & Phường/Xã reset và tải lại theo Tỉnh/Thành mới |
| Validation thêm/sửa | Bỏ trống tất cả/1 trường, số nhà sai định dạng, khoảng trắng đầu/cuối | Báo lỗi thiếu trường; trim khoảng trắng hợp lệ; đóng/hủy không lưu thay đổi |
| Địa chỉ trùng & Double-click | Nhập trùng bản ghi cũ hoặc bấm Lưu liên tiếp 2 lần | Kiểm tra ngăn trùng (`ADDR-14` / `DEF-08`) và debounce nút Lưu (`DEF-10`) |
| Mặc định & Xóa | Đặt địa chỉ B làm mặc định; Xóa địa chỉ phụ vs mặc định | Địa chỉ đầu tiên tự là mặc định; địa chỉ mặc định không cho xóa trực tiếp; chuyển mặc định được kiểm tra ở `ADDR-20` / `DEF-09` |

**Quy tắc nghiệp vụ (Business Rules):**
- Dropdown địa giới hành chính phụ thuộc phân cấp (Tỉnh/Thành → Quận/Huyện → Phường/Xã).
- Phải luôn có duy nhất một địa chỉ mặc định nếu sổ có địa chỉ; không xóa trực tiếp địa chỉ mặc định.
- Hủy thêm/sửa/xóa phải giữ nguyên trạng thái dữ liệu cũ trên server.

**Trường hợp ngoại lệ:** Thêm bản ghi trùng lặp hoàn toàn (`ADDR-14`); nhấn Lưu liên tiếp nhiều lần khi mạng chậm (`DEF-10`); lỗi cập nhật trạng thái mặc định trên DOM (`ADDR-20`).

---

## 3. Danh sách Khuyến mãi (`Promotions`)

**Mục đích:** Hỗ trợ khách hàng tra cứu các chương trình khuyến mãi, lọc theo danh mục/bộ sưu tập deal, sắp xếp theo mức giá/độ phổ biến, xem ưu đãi thanh toán đối tác và đăng ký nhận thông báo khuyến mãi.  
**URL cơ sở:** `https://cellphones.com.vn/danh-sach-khuyen-mai`.

**Luồng xử lý chính:**
1. Truy cập `https://cellphones.com.vn/danh-sach-khuyen-mai` → hiển thị các khối deal khuyến mãi, banner, thanh lọc danh mục và danh sách sản phẩm.
2. Lọc theo tab nhóm đầu trang (`Điện thoại, Tablet`, `Phụ kiện, PC`, `Gia dụng, Điện máy`), danh mục con (`LAPTOP`, `ĐIỆN THOẠI`, `MÁY TÍNH BẢNG`, `TẤT CẢ`), bộ sưu tập deal và nhóm ngành lớn.
3. Sắp xếp danh sách theo `Giá Thấp - Cao`, `Giá Cao - Thấp`, `Khuyến mãi HOT`, `Phổ biến`; đối chiếu giá khuyến mãi và badge `%` giảm giá; click sang trang chi tiết sản phẩm.
4. Chuyển tab Ưu đãi thanh toán (`Thẻ ngân hàng`, `Mở thẻ nhận quà`, `Mua trước trả sau`, `Ví điện tử`), thao tác form `ĐĂNG KÝ NGAY`, Hỏi đáp, trạng thái đa tab/F5 và giao diện Mobile.

| Thành phần | Điều kiện đầu vào (Input) | Đầu ra / Trạng thái mong đợi (Output) |
|---|---|---|
| Bộ lọc danh mục & Chủ đề | Tab nhóm đầu trang, `LAPTOP`, `ĐIỆN THOẠI`, `MÁY TÍNH BẢNG`, `TẤT CẢ`, `TRẠM ÂM THANH`... | Danh sách sản phẩm cập nhật đúng ngành hàng/chủ đề, không trùng lặp; bấm `TẤT CẢ` khôi phục toàn bộ |
| Sắp xếp & Logic giá | `Giá Thấp - Cao`, `Giá Cao - Thấp`, `Khuyến mãi HOT`, `Phổ biến`, giá cũ/mới & badge `Giảm X%` | Giá bán xếp tăng/giảm dần chính xác theo số nguyên; giá mới < giá cũ và khớp `%` giảm giá |
| Form Nhận tin KM | Email/SĐT trống, sai định dạng, `<b>test</b>`, Email 255 ký tự, khoảng trắng thừa, bỏ tick checkbox điều khoản | Báo lỗi validation chính xác; chặn tại client nếu chưa tick đồng ý Chính sách bảo mật; không thực thi HTML |
| Tích hợp & Trạng thái | Click sản phẩm, tab ưu đãi thanh toán, Hỏi đáp trống, F5, Back/Forward, click nhanh 3 tab, 2 tab, `.env` auth | Mở đúng trang chi tiết, 2 tab độc lập, không race condition, đồng bộ chế độ khách & đã đăng nhập |
| Giao diện Mobile & Console | Viewport `390x844`; Console/Network ở phiên khách | Không tràn ngang (`scrollWidth <= clientWidth`); không phát sinh lỗi CORS/401 nền (`PROMO-31` phát hiện `DEF-12`) |

**Quy tắc nghiệp vụ (Business Rules):**
- Chuyển danh mục lọc phải làm mới danh sách tương ứng và giữ đúng tab cuối khi thao tác nhanh liên tiếp.
- Giá khuyến mãi hiển thị phải nhỏ hơn giá niêm yết gốc và tính toán phần trăm giảm nhất quán.
- Form `ĐĂNG KÝ NGAY` bắt buộc kiểm tra định dạng Email/SĐT và trạng thái đồng ý Chính sách bảo mật trước khi gọi API backend (`PROMO-21` phát hiện `DEF-11`).

**Trường hợp ngoại lệ & Lưu ý an toàn:**
- Không dùng payload tấn công XSS/SQLi thực thi; `PROMO-18` chỉ nhập chuỗi văn bản vô hại `<b>test</b>` để kiểm tra thoát thẻ HTML.
- Không gửi spam đăng ký thật vào hệ thống; kiểm tra validation qua các trường hợp biên/thiếu điều kiện hoặc email test không gây ảnh hưởng dữ liệu người dùng khác.
