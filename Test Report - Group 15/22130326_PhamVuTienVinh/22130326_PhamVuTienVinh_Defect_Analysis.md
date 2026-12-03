# 3.8. TEST EXECUTION REPORT & DEFECT ANALYSIS

- **Nhóm:** Group 15
- **Thành viên:** Phạm Vũ Tiến Vinh — MSSV `22130326`
- **Website kiểm thử:** `https://cellphones.com.vn`
- **Module:** Search & Filter, Cart, Smember

---

## A. Kết quả thực thi

| STT | Module | Tổng TC | Pass | Fail | Test coverage | Successful coverage |
|---:|---|---:|---:|---:|---:|---:|
| 1 | Search & Filter | 23 | 23 | 0 | 100,00% | 100,00% |
| 2 | Cart | 20 | 19 | 1 | 100,00% | 95,00% |
| 3 | Smember | 20 | 19 | 1 | 100,00% | 95,00% |
| **Tổng** | **3 module** | **63** | **61** | **2** | **100,00%** | **96,83%** |

**Cách tính:** Test coverage = số ca đã chạy / tổng số ca. Successful coverage = số ca Pass / số ca đã chạy. Hai ca hiện ghi Fail nên successful coverage là 61/63.

## B. Thống kê từ Defects workbook

Workbook Defects có **10 mục từ #1 đến #10**. Phân loại ghi trong workbook:

| Module | Mục ghi nhận | Mức ưu tiên được ghi |
|---|---:|---|
| Cart | 3 | 2 High, 1 Medium |
| Smember | 3 | 1 High, 2 Medium |
| Search & Filter | 4 | 1 High, 2 Medium, 1 Low |
| **Tổng** | **10** | **4 High, 5 Medium, 1 Low** |

Mức độ nghiêm trọng ghi nhận trong workbook là 4 High và 6 Medium. Đây là phân loại đầu vào của file Defects, chưa phải đánh giá độc lập từ log chạy hoặc xác nhận của đội phát triển.

### Danh sách mục trong Defects workbook

| ID | Module | Nội dung ghi nhận | Priority / Severity | Trạng thái phân tích |
|---|---|---|---|---|
| #1 | Cart | Mở trực tiếp `/cart` khi chưa đăng nhập vẫn vào được giỏ hàng | High / High | Cần xác nhận quy tắc sản phẩm có bắt buộc đăng nhập mới được dùng giỏ hàng không; nhiều website cho phép giỏ khách. |
| #2 | Search & Filter | Tìm từ khóa dài khiến trang hiện thông báo bảo trì dù website vẫn hoạt động | High / High | Theo dõi validation độ dài và trang kết quả; giữ lại chuỗi test đã dùng để tái hiện. |
| #3 | Cart | Nhập số lượng 0 có thể làm số lượng hiển thị thành 1 nhưng thành tiền vẫn bằng 0 đến khi tải lại | Medium / Medium | Kiểm tra lại số lượng, thành tiền, tổng giỏ và badge sau mỗi thay đổi. |
| #4 | Cart | Voucher tiếp tục giảm giá khi giỏ không còn đủ điều kiện | High / High | Xác minh điều kiện mã từ giao diện và đối chiếu tổng tiền sau khi xóa sản phẩm. |
| #5 | Smember | Tab khác còn hiển thị hồ sơ sau khi đăng xuất ở tab đầu | High / High | Kiểm tra lại sau refresh, Back và mở lại URL riêng tư; không lưu dữ liệu nhận dạng thật trong evidence. |
| #6 | Smember | Kết hợp trạng thái đơn hàng và khoảng thời gian cho kết quả không khớp hoặc còn chip lọc cũ | Medium / Medium | Đối chiếu từng đơn với điều kiện lọc đang bật và kiểm tra thao tác xóa bộ lọc. |
| #7 | Smember | Địa chỉ mới có thể không giữ trạng thái mặc định sau refresh | Medium / Medium | **Mục mẫu chưa xác minh** theo ghi chú trong workbook; chưa tính là defect đã xác nhận. |
| #8 | Search & Filter | Gỡ một bộ lọc sau khi kết hợp nhiều điều kiện có thể để lại kết quả/phân trang cũ | Medium / Medium | Đối chiếu chip, danh sách và trang hiện tại sau khi gỡ từng điều kiện. |
| #9 | Search & Filter | Khoảng giá min lớn hơn max có thể được áp dụng mà không báo lỗi | Low / Medium | Xác nhận quy tắc xử lý giá trị biên; kiểm tra chip và URL sau refresh. |
| #10 | Search & Filter | Đổi từ khóa ở trang cuối có thể giữ số trang cũ và hiển thị rỗng sai | Medium / Medium | Đổi từ khóa khi đang ở trang cuối, rồi đối chiếu phân trang và kết quả trang đầu. |

### Phân biệt defect với kết quả Fail hiện tại

- **`TC_Cart_13`** đang Fail vì tiền điều kiện nói cần hai sản phẩm chưa có bảo hành, nhưng sản phẩm đầu đã được chọn bảo hành ở luồng `TC_Cart_10`. Cần chạy lại với giỏ đáp ứng đúng tiền điều kiện trước khi ghi nhận defect.
- **`TC_Smember_03`** đang Fail vì Google OAuth bị chặn trong môi trường automation. Đây chưa phải bằng chứng đủ để kết luận chức năng liên kết Google bị hỏng; cần xác minh bằng luồng thử nghiệm phù hợp hoặc thao tác thủ công được phép.
- **`TC_Smember_15`** kiểm tra mật khẩu mới giống mật khẩu cũ. Theo yêu cầu người dùng đã xác nhận, hệ thống không bắt buộc hai mật khẩu phải khác nhau. Vì vậy, việc nhập lại mật khẩu cũ không tự nó là defect; đánh giá theo thông báo và kết quả lưu thực tế.

Các điểm trên không tự động làm thay đổi 10 mục trong file Defects. Chỉ thêm hoặc đóng defect khi có tiền điều kiện, bước tái hiện và bằng chứng tương ứng.

## C. Rủi ro và hướng xử lý

1. **Quy tắc chưa được xác nhận:** xác minh yêu cầu đăng nhập bắt buộc cho giỏ hàng và cách xử lý khoảng giá không hợp lệ trước khi giữ mức priority.
2. **Dữ liệu và phiên đăng nhập:** dùng tài khoản thử nghiệm được cấp phép; che tên, số điện thoại, email và mã đơn trong ảnh/video.
3. **Tính ổn định automation:** OAuth, popup, nội dung động và dữ liệu đơn hàng có thể làm kết quả phụ thuộc môi trường. Ghi nhận riêng lỗi sản phẩm và lỗi chạy.
4. **Retest:** chạy lại các mục có tiền điều kiện rõ ràng, lưu ngày chạy/evidence, sau đó cập nhật trạng thái và coverage trong workbook.

## D. Kết luận

Workbook hiện thể hiện coverage 100% với successful coverage 96,83%. Defects workbook ghi 10 mục, trong đó #7 được đánh dấu minh họa/chưa xác minh. Hai ca Fail trong test report cần được xác minh lại theo tiền điều kiện Cart và giới hạn OAuth trước khi kết luận là defect chức năng.

## E. Điểm cần đối chiếu giữa hai workbook

Defects #2 liên kết `TC_search_11` và mô tả trang hiện thông báo bảo trì khi tìm chuỗi dài. Tuy nhiên, sheet Search_Filter trong workbook kết quả đang ghi `TC_Search_11` là Pass. Đây là mâu thuẫn giữa log thực thi và defect log. Cần kiểm tra ảnh/video hoặc chạy lại đúng dữ liệu 300–325 ký tự; sau đó cập nhật cả trạng thái test case, defect và coverage. Bảng kết quả ở mục A vẫn phản ánh số liệu đang có trong workbook, chưa điều chỉnh theo lần chạy mới.
