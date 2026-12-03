# 3.4. KẾ HOẠCH KIỂM THỬ TỰ ĐỘNG (AUTOMATION TEST PLAN)

- **Nhóm:** Group 15
- **Thành viên:** Phạm Vũ Tiến Vinh — MSSV `22130326`
- **Website kiểm thử:** `https://cellphones.com.vn`
- **Phạm vi:** Search & Filter, Cart và Smember
- **Công cụ ghi nhận/chạy:** Ghost Inspector và Playwright với Chromium

---

## 1. Phạm vi tự động hóa

Tập kiểm thử có **63 test case** trong ba module:

| Module | Số test case | Dải mã trong workbook | Kết quả ghi nhận |
|---|---:|---|---|
| Search & Filter | 23 | `TC_Search_01` đến `TC_Filter_23` | 23 Pass |
| Cart | 20 | `TC_Cart_01` đến `TC_Cart_20` | 19 Pass, 1 Fail |
| Smember | 20 | `TC_Smember_01` đến `TC_Smember_20` | 19 Pass, 1 Fail |
| **Tổng** | **63** |  | **61 Pass, 2 Fail** |

Phạm vi gồm kiểm tra giao diện, luồng thao tác, dữ liệu hiển thị, validation, điều hướng và trạng thái sau thao tác. Các test case được định danh theo workbook để có thể đối chiếu kết quả và evidence.

## 2. Công cụ và cấu hình

- **Ghost Inspector:** ghi nhận các luồng thao tác ban đầu.
- **Playwright + Chromium:** chạy tự động; theo thông tin trong workbook, phiên chạy hiển thị trình duyệt và có chụp ảnh/quay video evidence.
- **Assertion:** đối chiếu URL, nội dung hiển thị, trạng thái nút, số lượng sản phẩm, tổng tiền, thông báo validation và trạng thái tài khoản.
- **Thiết lập:** dùng cửa sổ trình duyệt riêng cho từng lượt chạy; chờ giao diện cập nhật sau thao tác bất đồng bộ; xóa giá trị cũ trước khi nhập lại.

Tên file script không được ghi trong workbook nguồn, vì vậy tài liệu này tổ chức suite theo module và mã test case thay vì khẳng định tên file script cụ thể.

## 3. Ma trận kiểm thử tự động

| Module | Nhóm nội dung | Assertion cần đối chiếu |
|---|---|---|
| Search & Filter | Tìm chính xác/không dấu, gợi ý, từ khóa không hợp lệ hoặc trống, ký tự đặc biệt, từ khóa dài, tìm theo hãng/danh mục; lọc hãng, giá, tình trạng, khu vực; kết hợp, gỡ và xóa bộ lọc | URL/trang kết quả, nội dung danh sách, chip bộ lọc, trạng thái phân trang và thông báo khi không có kết quả |
| Cart | Đăng nhập và truy cập giỏ; thêm/xóa sản phẩm; tăng/giảm số lượng; mua kèm; bảo hành; voucher; thu cũ; tổng tiền; truy cập trực tiếp `/cart` | Sản phẩm và số lượng trong giỏ, tổng tiền, lựa chọn đi kèm, thông báo và trang đích |
| Smember | Đăng nhập, hạng thành viên, liên kết Google, lịch sử đơn hàng/thu cũ, mã giảm giá, bảo hành, địa chỉ, yêu thích, phản hồi, S-Student/S-Business/S-Teacher, thay đổi mật khẩu | Trạng thái đăng nhập, nội dung hồ sơ, lịch sử, địa chỉ, danh sách yêu thích, kết quả form và thông báo |

## 4. Dữ liệu và điều kiện chạy

- Dùng tài khoản Smember thử nghiệm được phép sử dụng. Không đưa mật khẩu, mã OTP hoặc dữ liệu cá nhân thật vào mã nguồn, ảnh chụp hay báo cáo.
- Khi cần nhiều sản phẩm trong giỏ, chuẩn bị đúng số lượng và trạng thái bảo hành yêu cầu trước mỗi test case.
- Với lọc giá, voucher, đơn hàng và dữ liệu hồ sơ, chỉ dùng dữ liệu thử nghiệm được phép; ghi rõ khi môi trường không có dữ liệu phù hợp.
- Nếu cửa sổ Google OAuth không hoạt động trong trình duyệt tự động, ghi nhận đây là hạn chế của môi trường chạy và thực hiện xác minh thủ công bằng tài khoản thử nghiệm được phép.

## 5. Quy trình thực thi

1. Mở workbook, chọn module và kiểm tra tiền điều kiện của test case.
2. Bắt đầu một phiên trình duyệt sạch, mở trang đích và xử lý popup không bắt buộc nếu có.
3. Thực hiện thao tác theo thứ tự của test case; chờ UI cập nhật sau khi đổi số lượng, lọc, tab hoặc trạng thái tài khoản.
4. Kiểm tra kết quả mong đợi bằng assertion. Lưu trạng thái, thời điểm chạy và ảnh/video khi cần.
5. Khi Fail, lưu thao tác cuối trước lỗi, kết quả thực tế, kết quả mong đợi và bước tái hiện. Chạy lại sau khi xác nhận tiền điều kiện.
6. Tổng hợp theo các trạng thái Pass, Fail, Untested, Blocked và Skipped trong workbook.

## 6. Lưu ý cho hai kết quả Fail hiện tại

- **`TC_Cart_13`:** tiền điều kiện yêu cầu ít nhất hai sản phẩm chưa chọn bảo hành, nhưng luồng trước đó `TC_Cart_10` đã chọn bảo hành cho sản phẩm thứ nhất. Cần tạo giỏ sạch với hai sản phẩm chưa chọn bảo hành rồi chạy lại. Chưa kết luận đây là defect của website.
- **`TC_Smember_03`:** liên kết Google bị chặn trong trình duyệt automation. Cần xác minh thủ công hoặc bằng luồng OAuth thử nghiệm được cấp phép trước khi kết luận chức năng bị lỗi.

Hai trạng thái trên vẫn được giữ là **Fail trong kết quả workbook hiện tại**. Việc phân tích nguyên nhân chỉ ra bước tiếp theo để kiểm tra lại, không tự sửa kết quả đã ghi.

## 7. Evidence và báo cáo

- Lưu ảnh/video theo module và mã test case, ví dụ `Cart/TC_Cart_13`.
- Ghi cả trường hợp Pass và Fail có ý nghĩa; với lỗi, lưu ảnh trước/sau thao tác và thông tin tối thiểu để tái hiện.
- Cập nhật kết quả trong workbook Group15 hiện có. Nếu test case được chạy lại, ghi rõ lượt chạy và lý do thay đổi trạng thái.

## 8. Kết quả cơ sở

Theo workbook nguồn: **63/63 ca đã có trạng thái**, gồm **61 Pass, 2 Fail**, không có Untested/Blocked/Skipped. Test coverage là **100%**; successful coverage là **61/63 = 96,83%**. Đây là số liệu tại thời điểm workbook được cung cấp.
