# Function Analysis — Lê Quang Huy (22130100), Group 15

**Phạm vi:** 03 chức năng cá nhân trên website CellphoneS & Smember:
1. **AccountManagement (`ACC`)** – Quản lý thông tin cá nhân & Đổi mật khẩu (26 Test Cases)
2. **AddressBook (`ADDR`)** – Sổ địa chỉ giao hàng (24 Test Cases)
3. **StoreLocator (`SL`)** – Tìm địa chỉ cửa hàng (31 Test Cases)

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

## 3. Tìm địa chỉ cửa hàng (`StoreLocator`)

**Mục đích:** Giúp khách hàng tra cứu hệ thống cửa hàng CellphoneS theo khu vực hành chính (Tỉnh/Thành phố, Quận/Huyện), tìm kiếm từ khóa đường/quận, xem thông tin liên hệ và định vị chỉ đường trên bản đồ.  
**URL cơ sở:** `https://cellphones.com.vn/dia-chi-cua-hang` (và đối chiếu danh sách tại bước nhận hàng nếu có).

**Luồng xử lý chính:**
1. Truy cập `https://cellphones.com.vn/dia-chi-cua-hang` → tải danh sách cửa hàng và bản đồ/khung chỉ dẫn.
2. Lọc theo Tỉnh/Thành phố, kết hợp Quận/Huyện; hoặc chuyển đổi sang Tỉnh khác để kiểm tra reset bộ lọc phụ.
3. Nhập từ khóa vào ô tìm kiếm (tên đường, có dấu/không dấu, hoa/thường, biên 1/255/1000 ký tự, ký tự đặc biệt, thẻ `<b>test</b>`).
4. Chọn một cửa hàng cụ thể để xem chi tiết (địa chỉ, giờ mở cửa, SĐT `tel:`, nút Chỉ đường/bản đồ), kiểm tra định vị gần tôi và kiểm tra trên giao diện di động.

| Thành phần | Điều kiện đầu vào (Input) | Đầu ra / Trạng thái mong đợi (Output) |
|---|---|---|
| Bộ lọc địa lý | Tỉnh A / Tỉnh + Quận / Đổi Tỉnh A → Tỉnh B / Tỉnh ít hoặc 0 cửa hàng | Danh sách khớp chính xác Tỉnh/Quận; đổi Tỉnh phải reset Quận; số lượng hiển thị khớp danh sách, không trùng lặp |
| Ô tìm kiếm từ khóa | Tên đường hợp lệ, có dấu vs không dấu, hoa vs thường, rỗng, `'     '`, `@#$%^&*()[]{}`, `<b>test</b>`, `'a'`, `'a' x255/1000`, `'zzzzqqq'` | Trả về kết quả khớp hoặc thông báo không tìm thấy; chuỗi HTML hiển thị dạng text thường (không thực thi HTML); từ khóa dài không gây treo/HTTP 500 |
| Chi tiết & Tích hợp | Click cửa hàng, nút Chỉ đường, link SĐT, Geolocation (cho phép/từ chối), Giỏ hàng | Hiển thị đúng địa chỉ/giờ/SĐT; mở liên kết bản đồ đúng đích; danh sách cửa hàng ở giỏ đồng nhất với trang Hệ thống cửa hàng |
| Quản lý trạng thái | F5 reload, Back/Forward, đổi tỉnh liên tiếp nhanh A→B→C, mở 2 tab khác nhau, chưa đăng nhập vs đã đăng nhập, đăng xuất tab khác | Không lẫn dữ liệu bộ lọc cũ (`A/B`); hai tab độc lập; vẫn tìm được cửa hàng bình thường khi chưa đăng nhập hoặc hết phiên |
| Giao diện Mobile | Viewport mobile responsive (ví dụ `390x844`) | Bộ lọc, danh sách và thao tác xem chi tiết không bị che khuất hay tràn bố cục |

**Quy tắc nghiệp vụ (Business Rules):**
- Đổi Tỉnh/Thành phố bắt buộc phải reset lựa chọn Quận/Huyện cũ và làm mới danh sách cửa hàng để không hiển thị chéo tỉnh.
- Kết hợp bộ lọc Tỉnh + từ khóa mâu thuẫn (ví dụ: Hà Nội + tên đường chỉ có ở TP.HCM) phải trả về kết quả giao nhau (rỗng), tuyệt đối không hiển thị cửa hàng sai tỉnh.
- Tìm kiếm hoạt động bình thường với cả khách vãng lai (chưa đăng nhập) và thành viên đã đăng nhập; khi mất phiên ở tab khác không gây vòng lặp chuyển hướng.

**Trường hợp ngoại lệ & Lưu ý an toàn:**
- Không dùng payload tấn công (SQL injection/XSS chủ động); `SL-11` chỉ nhập văn bản HTML vô hại `<b>test</b>` để kiểm tra HTML escaping khi render.
- Khi kiểm tra `SL-28` tại giỏ hàng, chỉ mở tới bước chọn "Nhận tại cửa hàng" để đối chiếu dữ liệu rồi xóa sản phẩm khỏi giỏ, **tuyệt đối không bấm đặt hàng**.
- Trường hợp địa lý đặc biệt (tỉnh có 0 cửa hàng hoặc 1 cửa hàng, từ chối quyền vị trí trên `SL-27`) phải hiển thị thông báo rõ ràng, không trắng trang.
