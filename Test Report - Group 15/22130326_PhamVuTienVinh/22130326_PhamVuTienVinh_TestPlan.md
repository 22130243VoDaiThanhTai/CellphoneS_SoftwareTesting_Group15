# TÀI LIỆU KẾ HOẠCH KIỂM THỬ (TEST PLAN)

**Dự án:** Kiểm thử Search & Filter, Cart và Smember trên CellphoneS  
**Nhóm:** Group 15  
**Thành viên:** Phạm Vũ Tiến Vinh — MSSV `22130326`  
**Công cụ:** Excel, Ghost Inspector, Playwright và Chromium  
**Website kiểm thử:** `https://cellphones.com.vn` và `https://smember.com.vn`

---

## I. TỔNG QUAN VÀ PHẠM VI

### 1. Mục tiêu

- Kiểm tra người dùng có thể tìm và lọc sản phẩm với kết quả nhất quán.
- Kiểm tra thao tác trong giỏ hàng cập nhật sản phẩm, số lượng, voucher/dịch vụ và tổng tiền đúng.
- Kiểm tra các luồng đăng nhập và tiện ích Smember trong phạm vi các test case đã lập.
- Ghi lại lỗi theo test case, tiền điều kiện, kết quả thực tế và bằng chứng; phân biệt lỗi website với hạn chế automation hoặc dữ liệu.

### 2. Phạm vi kiểm thử (In-Scope)

| Module | Nội dung chính | Số TC |
|---|---|---:|
| Search & Filter | Tìm từ khóa, gợi ý, tìm kiếm theo hãng/danh mục; lọc giá, tình trạng, khu vực; kết hợp, gỡ và xóa lọc | 23 |
| Cart | Truy cập giỏ, thêm/xóa sản phẩm, số lượng, mua kèm, bảo hành, voucher, thu cũ và tổng tiền | 20 |
| Smember | Đăng nhập, hạng/ưu đãi, lịch sử, hồ sơ, địa chỉ, bảo hành, yêu thích, phản hồi, chương trình thành viên | 20 |
| **Tổng** | **3 module** | **63** |

### 3. Ngoài phạm vi (Out-of-Scope)

- Gửi đơn hàng cuối cùng, thanh toán hoặc giao dịch thật.
- Thay đổi dữ liệu tài khoản của người khác hoặc dùng thông tin cá nhân thật không được cấp phép.
- Kiểm thử backend/API nội bộ vì workbook không cung cấp endpoint hoặc quyền truy cập.
- Vượt CAPTCHA, né cơ chế bảo vệ đăng nhập hoặc tự động hóa vượt qua Google OAuth.

## II. CHIẾN LƯỢC KIỂM THỬ

### 1. Phương pháp

- **Black-box:** đánh giá từ giao diện và kết quả nhìn thấy được.
- **Manual:** dùng workbook test case để kiểm tra tiền điều kiện và xác nhận các ca phụ thuộc dữ liệu/đăng nhập.
- **Automation:** các luồng được ghi bằng Ghost Inspector và chạy bằng Playwright/Chromium theo mô tả trong workbook.
- **Regression:** chạy lại các ca liên quan sau khi sửa lỗi hoặc khi tiền điều kiện được chuẩn bị lại.

### 2. Môi trường và dữ liệu

- Website CellphoneS và Smember như ghi trong workbook.
- Trình duyệt Chromium; workbook mô tả phiên chạy tự động có hiển thị trình duyệt, ảnh và video evidence.
- Tài khoản Smember thử nghiệm được phép sử dụng; lưu thông tin đăng nhập an toàn ngoài tài liệu và mã nguồn.
- Dùng dữ liệu test không nhạy cảm; che thông tin cá nhân trong ảnh/video và báo cáo.
- Giao diện, popup, OAuth, danh sách sản phẩm/đơn hàng và voucher có thể thay đổi theo thời điểm chạy. Ghi lại trạng thái môi trường khi ảnh hưởng kết quả.

### 3. Quy tắc an toàn

- Dừng ở bước trước khi xác nhận đặt hàng hoặc thanh toán.
- Không gửi biểu mẫu tư vấn/đăng ký tạo lead thật nếu không có dữ liệu test và chấp thuận.
- Không dùng mật khẩu thật, OTP, số định danh hoặc thông tin khách hàng trong testcase/evidence.
- Không chạy payload có thể thực thi; nếu kiểm tra input, dùng chuỗi vô hại và xác nhận nó được hiển thị/xử lý an toàn.
- Nếu OAuth/CAPTCHA không khả dụng, ghi nhận Blocked/khó chạy theo quy trình của nhóm thay vì tìm cách vượt qua.

## III. ĐIỀU KIỆN VÀ CÁCH ĐÁNH GIÁ

### 1. Tiền điều kiện

- Workbook và test case có mã, bước thực hiện, kết quả mong đợi.
- Tài khoản thử nghiệm hoạt động khi test case yêu cầu đăng nhập.
- Giỏ hàng và lựa chọn dịch vụ được tạo theo đúng pre-condition của từng ca.
- Dữ liệu/lọc cần thiết tồn tại; nếu không, ghi nhận thiếu dữ liệu thay vì suy đoán kết quả.

### 2. Trạng thái

- **Pass:** kết quả thực tế đáp ứng kết quả mong đợi.
- **Fail:** kết quả không đáp ứng mong đợi sau khi đã xác nhận tiền điều kiện.
- **Blocked:** không thể thực hiện do môi trường, quyền hoặc phụ thuộc bên ngoài.
- **Skipped:** không chạy theo quyết định có lý do.
- **Untested:** chưa thực hiện.

Coverage được tính bằng số ca có kết quả trên tổng số test case. Successful coverage = Pass / số ca đã chạy. Một trạng thái Fail do cấu hình tiền điều kiện hoặc OAuth cần được xác minh riêng, không tự động xem là defect của chức năng.

### 3. Tiêu chí hoàn tất

- Tất cả ca trong phạm vi có trạng thái và được liên kết với module.
- Các Fail có bước tái hiện, tiền điều kiện, kết quả mong đợi/thực tế và evidence khi có.
- Các lỗi chưa xác minh được đánh dấu rõ; không gộp hạn chế môi trường thành lỗi sản phẩm.
- Báo cáo tổng hợp khớp với số liệu trong workbook sau lần chạy cuối.

## IV. KẾ HOẠCH THỰC THI

1. Rà soát testcase và chuẩn bị tài khoản/dữ liệu thử nghiệm.
2. Chạy Search & Filter, sau đó Cart và Smember; lưu evidence theo mã ca.
3. Phân loại Pass/Fail/Blocked/Skipped/Untested trong workbook.
4. Với Fail, kiểm tra lại pre-condition và chạy lại một cách cô lập.
5. Đối chiếu defect log, cập nhật mức ưu tiên sau khi xác nhận quy tắc nghiệp vụ và khả năng tái hiện.

Không gán ngày lịch cho từng giai đoạn vì workbook nguồn không cung cấp lịch dự án.

## V. KẾT QUẢ CƠ SỞ TỪ WORKBOOK

| Module | Tổng TC | Pass | Fail |
|---|---:|---:|---:|
| Search & Filter | 23 | 23 | 0 |
| Cart | 20 | 19 | 1 |
| Smember | 20 | 19 | 1 |
| **Tổng** | **63** | **61** | **2** |

Coverage hiện tại là **100%**; successful coverage là **96,83%**. `TC_Cart_13` cần chuẩn bị lại tiền điều kiện về bảo hành. `TC_Smember_03` cần xác minh giới hạn Google OAuth trong automation. Các số liệu này là trạng thái workbook được cung cấp, không phải kết quả chạy mới.

## VI. TÀI LIỆU ĐẦU RA

- Workbook Group15 có các sheet Test case List, Search_filter, Cart, Smember và Test Report.
- Automation Test Plan, Function Analysis, Test Plan và Defect Analysis.
- Ảnh/video evidence theo module và mã test case khi có.
