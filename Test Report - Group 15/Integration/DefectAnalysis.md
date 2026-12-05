# Defect Analysis — Group15

Ngày đối chiếu hồ sơ: 04/12/2026. Nguồn là năm workbook Defects và báo cáo cá nhân đang có trên main `18c0eb7`. Đây là kiểm kê các mục đã báo cáo, không phải chứng nhận đã tái hiện tất cả lỗi trong ngày này. Kết quả Full Suite mới được lưu riêng theo run ID.

## Số lượng và mức độ

| Thành viên | Bản ghi kê khai | Severity nguyên bản | Phân bố chức năng |
|---|---:|---|---|
| [Lê Quang Huy](../22130100_LeQuangHuy/22130100_LeQuangHuy_Defects.xlsx) | 11 | High 9; Medium 2 | Account Management 7; Address Book 3; StoreLocator 1 |
| [Võ Đại Thành Tài](../22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Defects.xlsx) | 36 | Serious 14; Medium 15; Minor 7 | Checkout 12; Installment 12; TradeIn 12 |
| [Trịnh Quang Thông](../22130275_TrinhQuangThong/22130275_TrinhQuangThong_Defects.xlsx) | 10 | Medium 10 | Product Detail 4; Comparison 3; Review 3 |
| [Phạm Vũ Tiến Vinh](../22130326_PhamVuTienVinh/22130326_PhamVuTienVinh_Defects.xlsx) | 10 | High 4; Medium 6 | Cart 3; Smember 3; Search & Filter 4 |
| [Quách Hồng Nhân](../23130216_QuachHongNhan/23130216_QuachHongNhan_Defects.xlsx) | 12 | High 5; Medium 5; Low 2 | Build PC 4; Sforum 4; Store Locator 4 |
| **Tổng kê khai** | **79** | **High 18; Serious 14; Medium 38; Minor 7; Low 2** | **Chưa loại trùng hành vi giữa thành viên** |

Không cộng dòng mẫu `#0` của Vinh hoặc 10 kịch bản `StoreLocator_Simulated` của Huy. Vinh `#7` còn ghi là mẫu chưa xác minh; vì vậy 79 không phải số defect đã xác nhận. Các nhãn High/Serious và Low/Minor được giữ theo nguồn, chưa tự quy đổi sang một thang chung. Cần nhóm triage trước khi dùng số liệu làm kết luận cuối.

Hồ sơ Huy ghi 11 mục Verified, nhưng đây là trạng thái do hồ sơ thành viên cung cấp. Các demo có nhánh Actual/Verified cố định không đủ để tự xác minh lại trạng thái đó. Những claim về bảo mật/đổi mật khẩu cần kiểm tra bằng thao tác và kết quả thực, không chỉ bằng tên file hay giá trị trả về của script.

## Năm vấn đề đại diện và hướng xử lý

| Mục | Nhóm lỗi / ảnh hưởng | Phân tích và đề xuất | Bằng chứng / giới hạn |
|---|---|---|---|
| Nhân `G15_23130216_PC_001`, TC `PC-025` | Functional / dữ liệu tìm kiếm: trả CPU khác tên được nhập | Đối chiếu request và response tìm kiếm, thời điểm metadata sẵn sàng; tránh gửi khoảng giá 0..0 khi chưa có dữ liệu. Kiểm tra tên CPU phù hợp trong kết quả. Chưa có source website để khẳng định nguyên nhân backend | [Hồ sơ](../23130216_QuachHongNhan/DefectAnalysis.md), [ảnh/log lịch sử](../../Envidence%20-%20Group15/23130216_QuachHongNhan/Build%20PC/defects/G15_23130216_PC_001/). Lượt nhóm 04/12 cũng có assertion tên CPU không khớp; xem log mới trước khi kết luận cùng nguyên nhân |
| Thông `DEF-CP-001` | Integration / State: sản phẩm đã xóa trong bảng xuất hiện lại khi mở từ khay | Có thể hai nguồn trạng thái chưa đồng bộ. Đề xuất một nguồn danh sách hoặc sự kiện đồng bộ, kiểm tra bảng/khay/URL sau xóa và mở lại | [Phân tích](../22130275_TrinhQuangThong/DefectAnalysis.md), [ảnh/log](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Comparison/defects/G15_22130275_CP_001/). Không suy lượt chạy mới đã tái hiện khi script dừng ở bước setup |
| Tài `DEF-CHK-001` | State / dữ liệu nhận hàng: giao diện chọn giao tận nơi nhưng hồ sơ ghi trạng thái cửa hàng cũ còn tồn tại | Kiểm tra tính loại trừ giữa hai phương thức nhận hàng; khi chuyển phương thức cần xóa trường không còn hợp lệ, đồng bộ UI và dữ liệu gửi. Không cần đặt đơn thật để kiểm tra trạng thái form | [Workbook và TC liên quan](../22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Defects.xlsx), [phân tích cá nhân](../22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Defect_Analysis.md). Claim payload trong hồ sơ cần chủ script chỉ ra log tương ứng khi demo |
| Tài `DEF-INS-001` | Business logic / tiền: giá trị tính trả góp có thể giữ lựa chọn trước | Đề xuất tính lại từ cặp tỷ lệ trả trước–kỳ hạn hiện hành, hủy response cũ nếu có; đối chiếu tất cả khoản tiền sau mỗi lần đổi. Chưa khẳng định website dùng cơ chế xử lý nào | [Phân tích](../22130243_VoDaiThanhTai/22130243_VoDaiThanhTai_Defect_Analysis.md). Lượt mới có nhiều case không tìm thấy tab/điều khiển theo selector cũ; cần sửa/đối chiếu điều khiển trước khi dùng kết quả này xác nhận lỗi phép tính |
| Thông `DEF-RV-002` | Input validation / Boundary: đơn vị đếm Unicode có thể khác ký tự người dùng thấy | Thống nhất quy tắc đếm ký tự hiển thị hoặc code unit giữa UX/frontend/backend; thêm đối chứng emoji ghép và văn bản thường. Chưa có đặc tả do website phê duyệt | [Phân tích và rủi ro](../22130275_TrinhQuangThong/DefectAnalysis.md), [ảnh/log](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/defects/G15_22130275_RV_002/). Không gửi đánh giá mới trong lượt nhóm |

## Rủi ro còn lại và điều kiện chốt

- Loại trùng hành vi/nguồn lỗi, nhất là các module Store Locator và các modal dùng chung. ID khác nhau chưa chứng minh defect khác nhau.
- Đối chiếu tiêu đề với Actual. Ví dụ Huy `DEF-04` có tiêu đề về mật khẩu cũ còn dùng được, nhưng phần Actual của báo cáo lại ghi mật khẩu cũ bị từ chối; cần chủ báo cáo thống nhất trước khi bảo vệ.
- Xác nhận quy tắc nghiệp vụ cho các mục như giỏ khách chưa đăng nhập, giới hạn ký tự và giá trị biên. Không tự đặt quy tắc để tăng số lỗi.
- Giữ riêng lỗi locator/tải trang, thiếu tài khoản, case mô phỏng và mismatch nghiệp vụ. Chỉ thêm defect khi có Expected, Actual, bước tái hiện và minh chứng phù hợp.
- Cập nhật trạng thái và link trên bảng chung sau triage; chưa thay số liệu online bằng số kê khai 79 này. Mỗi thành viên chuẩn bị tái hiện ít nhất một defect của mình theo ASM10.
