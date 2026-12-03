# 3.1. FUNCTION ANALYSIS – PHÂN TÍCH CHỨC NĂNG

- **Nhóm:** Group 15
- **Thành viên:** Phạm Vũ Tiến Vinh — MSSV `22130326`
- **Website kiểm thử:** `https://cellphones.com.vn`
- **Các module trong workbook:** Search & Filter, Cart, Smember

> Mô tả dưới đây được tổng hợp từ test case và kết quả workbook. Quy tắc nghiệp vụ chưa có trong đặc tả chính thức cần được xác nhận với nhóm dự án trước khi dùng để kết luận defect.

---

## 1. Search & Filter (`Search_Filter`)

### Mục đích
Giúp người dùng tìm sản phẩm theo từ khóa và thu hẹp danh sách bằng các tiêu chí như thương hiệu, giá, tình trạng hoặc khu vực.

### Luồng chính
1. Mở trang chủ hoặc trang danh mục.
2. Nhập từ khóa, xem gợi ý hoặc gửi tìm kiếm.
3. Xem danh sách kết quả; thử từ khóa có dấu/không dấu, từ khóa không tồn tại, trống, ký tự đặc biệt và chuỗi dài.
4. Áp dụng một hoặc nhiều bộ lọc.
5. Gỡ một điều kiện hoặc xóa tất cả; kiểm tra lại danh sách và phân trang.

### Dữ liệu vào và kết quả mong đợi
- **Đầu vào:** từ khóa; thương hiệu; giá tối thiểu/tối đa; tình trạng; khu vực; tổ hợp bộ lọc.
- **Đầu ra:** gợi ý/kết quả tìm kiếm; thông báo phù hợp khi không có sản phẩm; chip bộ lọc và danh sách phản ánh đúng các điều kiện đang bật.

### Nhóm quy tắc cần kiểm tra
- Từ khóa mới cần cập nhật kết quả và phân trang tương ứng.
- Kết quả phải thỏa các bộ lọc đang hiển thị.
- Gỡ một hoặc nhiều bộ lọc cần đồng bộ chip, danh sách và phân trang.
- Giá trị biên như min lớn hơn max cần được xử lý rõ ràng theo yêu cầu sản phẩm.

### Ngoại lệ đáng chú ý
Chuỗi rỗng, chuỗi rất dài, ký tự đặc biệt, không có kết quả, min lớn hơn max, đổi từ khóa khi đang ở trang cuối và gỡ bộ lọc sau khi chuyển trang.

**Phạm vi workbook:** 23 test case; 23 Pass.

## 2. Cart (`Cart`)

### Mục đích
Cho phép người dùng quản lý sản phẩm dự định mua, lựa chọn số lượng/dịch vụ đi kèm và xem tổng tiền trước khi tiếp tục.

### Luồng chính
1. Mở giỏ hàng sau khi đăng nhập hoặc truy cập đường dẫn `/cart`.
2. Thêm sản phẩm vào giỏ; kiểm tra sản phẩm, phiên bản và số lượng.
3. Tăng/giảm số lượng, xóa sản phẩm hoặc bỏ chọn sản phẩm.
4. Thêm/xóa sản phẩm mua kèm; lựa chọn bảo hành, voucher và thu cũ nếu có.
5. Đối chiếu giá từng dòng, số lượng và tổng giỏ sau mỗi thay đổi.

### Dữ liệu vào và kết quả mong đợi
- **Đầu vào:** sản phẩm và biến thể; số lượng; sản phẩm mua kèm; lựa chọn dịch vụ; voucher hợp lệ/không hợp lệ được hệ thống cung cấp.
- **Đầu ra:** nội dung giỏ, số lượng và tổng tiền nhất quán với các lựa chọn hiện tại; thông báo phù hợp khi thao tác không hợp lệ.

### Nhóm quy tắc cần kiểm tra
- Thêm/xóa/tăng/giảm số lượng phải cập nhật giá dòng, tổng tiền và badge giỏ hàng.
- Tổng tiền phải phản ánh sản phẩm được chọn và các dịch vụ đang áp dụng.
- Khi sản phẩm bị xóa hoặc không còn đủ điều kiện, voucher cần được tính lại theo điều kiện thực tế.
- Chính sách cho phép khách chưa đăng nhập dùng giỏ hàng cần được xác nhận trước khi xem việc truy cập `/cart` là lỗi.

### Ngoại lệ đáng chú ý
Số lượng 0/âm/không nguyên; refresh sau khi đổi số lượng; xóa sản phẩm làm voucher mất điều kiện; giỏ không có sản phẩm được chọn; sản phẩm mua kèm có số lượng biên.

**Phạm vi workbook:** 20 test case; 19 Pass, 1 Fail. `TC_Cart_13` cần chuẩn bị lại giỏ có ít nhất hai sản phẩm chưa chọn bảo hành vì `TC_Cart_10` đã tác động lên sản phẩm đầu.

## 3. Smember (`Smember`)

### Mục đích
Cho phép thành viên đăng nhập, quản lý thông tin/hồ sơ và sử dụng các tiện ích dành cho thành viên.

### Luồng chính
1. Đăng nhập hoặc đăng nhập bằng phương thức được hỗ trợ.
2. Xem hạng thành viên, ưu đãi, lịch sử mua hàng và thông tin thu cũ.
3. Cập nhật thông tin cá nhân, địa chỉ giao hàng và mật khẩu.
4. Quản lý sản phẩm yêu thích, xem chính sách bảo hành và gửi phản hồi.
5. Mở các chương trình/biểu mẫu S-Student, S-Business và S-Teacher.

### Dữ liệu vào và kết quả mong đợi
- **Đầu vào:** thông tin đăng nhập thử nghiệm; thông tin hồ sơ/địa chỉ; khoảng thời gian tra cứu; dữ liệu biểu mẫu được phép dùng.
- **Đầu ra:** hồ sơ, lịch sử, ưu đãi, địa chỉ và trạng thái form được hiển thị/cập nhật đúng; thông báo rõ khi dữ liệu sai hoặc phương thức xác thực không khả dụng.

### Nhóm quy tắc cần kiểm tra
- Dữ liệu riêng tư không còn hiển thị sau khi phiên đăng nhập kết thúc.
- Điều kiện lọc lịch sử phải khớp với các đơn hiển thị; xóa bộ lọc phải đưa giao diện về trạng thái phù hợp.
- Thêm địa chỉ cần lưu đúng và giữ trạng thái mặc định sau khi tải lại nếu có chức năng chọn mặc định.
- Liên kết Google cần được kiểm tra qua OAuth hợp lệ; automation không vượt qua màn hình xác thực.
- Việc mật khẩu mới giống mật khẩu cũ **không phải lỗi nếu yêu cầu không bắt buộc chúng phải khác nhau**. Test case cần đánh giá phản hồi và trạng thái lưu theo đặc tả.

### Ngoại lệ đáng chú ý
Đăng xuất ở tab khác; làm mới hồ sơ/địa chỉ; dữ liệu lịch sử không có đủ mẫu; popup OAuth bị chặn; biểu mẫu thành viên thiếu dữ liệu bắt buộc.

**Phạm vi workbook:** 20 test case; 19 Pass, 1 Fail. `TC_Smember_03` hiện bị chặn bởi Google OAuth trong môi trường automation, cần xác minh lại trước khi kết luận lỗi chức năng.

## 4. Tóm tắt phạm vi

| Module | Tổng TC | Pass | Fail |
|---|---:|---:|---:|
| Search & Filter | 23 | 23 | 0 |
| Cart | 20 | 19 | 1 |
| Smember | 20 | 19 | 1 |
| **Tổng** | **63** | **61** | **2** |
