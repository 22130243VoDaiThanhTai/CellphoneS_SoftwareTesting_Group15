# Test Execution Report — Group15

Lượt thực thi ngày 04/12/2026 trên website CellphoneS, run `g261204084616-21328`. Chạy bộ điều phối root bằng `npm test -- --headless`, tuần tự 7 runner/module, không cung cấp tài khoản đăng nhập. Thời gian thực: **4.908 giây, khoảng 81,8 phút**. Lượt này dùng source thành viên tại thời điểm bắt đầu; phiên bản tương ứng được lưu bằng SHA-256 trong `source-hashes.json`. Không cộng kết quả lịch sử vào số liệu dưới đây.

## Kết quả của cùng một lượt

| Thành viên / module | Khai báo | Passed | Failed | Skipped | Blocked | NotRun |
|---|---:|---:|---:|---:|---:|---:|
| Trịnh Quang Thông — PD / CP / RV | 83 | 26 | 39 | 18 | 0 | 0 |
| Quách Hồng Nhân — Build PC / Sforum / Store Locator | 71 | 55 | 13 | 3 | 0 | 0 |
| Phạm Vũ Tiến Vinh — Cart / Search & Filter / Smember | 63 | 12 | 1 | 0 | 50 | 0 |
| Võ Đại Thành Tài — Installment | 30 | 3 | 12 | 15 | 0 | 0 |
| Võ Đại Thành Tài — TradeIn | 30 | 26 | 2 | 2 | 0 | 0 |
| Võ Đại Thành Tài — Checkout | 30 | 1 | 0 | 29 | 0 | 0 |
| Lê Quang Huy — StoreLocator | 31 | 17 | 7 | 0 | 0 | 7 |
| **Tổng** | **338** | **140** | **74** | **67** | **50** | **7** |

- Đã có kết quả Pass/Fail: **214 khai báo**. Pass **65,42%**, Fail **34,58%**, mẫu số là 140+74. Không cộng Skipped/Blocked/NotRun vào mẫu số.
- 338 khai báo ánh xạ **353 Test Case ID**. Nhân có 71 test gộp 86 ID; không gọi đây là 353 lần thực thi độc lập.
- Danh mục tài liệu/dữ liệu dùng để đối chiếu có 404 ID. Chưa thấy acceptance runner cho 50 case AccountManagement/AddressBook của Huy và `TC_Filter_15` của Vinh. Chủ phần việc cần bổ sung hoặc xác nhận phạm vi lựa chọn automation; demo defect không thay được acceptance tương ứng.
- Báo cáo HTML có chi tiết từng case, ID liên quan, trạng thái, lỗi, ảnh và log. JSON/CSV gốc vẫn giữ trạng thái của lượt thực thi này.

## Phân tích thất bại và trường hợp không thực thi

| Phần việc | Quan sát trong log/ảnh mới | Phân loại và bước tiếp theo |
|---|---|---|
| Thông: 39 Failed | 20 case dừng khi không tìm thấy `button.button__change-province`; ảnh vẫn hiển thị trang sản phẩm và khu vực Hồ Chí Minh. Các lỗi còn lại liên quan vùng giá, biến thể, gallery, thông số và trang lỗi | Ưu tiên sửa selector/setup theo DOM hiện tại, rồi chạy nhóm case bị ảnh hưởng. Chưa thể dùng những lỗi setup này để kết luận nghiệp vụ sản phẩm sai. Không sửa Expected để ép Pass |
| Nhân: 13 Failed | Ví dụ `PC-025` mong CPU Intel Core i5 12400F nhưng nhận AMD Ryzen 7 7700X; `PC-033` mong 0 linh kiện ở tab B nhưng vẫn thấy 1; `SF-014` mong C++ nhưng tiêu đề còn C; `ST-024` nhận lỗi JS đọc `clientWidth` từ null | Có mismatch hành vi cần triage theo Expected/Actual và ảnh/log; chưa kết luận cùng nguyên nhân gốc với defect lịch sử. Các selector danh mục/tag Sforum không tìm được cần rà script hoặc nội dung động riêng |
| Vinh: 1 Failed | `TC_Smember_17` không tìm được input mật khẩu tại bước 5; URL đang ở homepage `?version=2` | Rà lại luồng mở đăng nhập và selector trước khi kết luận chức năng xác thực hỏng |
| Tài: 12 Failed Installment | 10 lỗi không tìm thấy tab trả góp qua thẻ tín dụng; một lỗi không tìm thấy Home Credit; một lỗi kiểm tra nội dung popup không khớp | Đối chiếu UI/tab/đối tác hiện có với script và đặc tả. Chưa suy đây là 12 defect mới |
| Tài: 2 Failed TradeIn | `TRADE_IN_IMEI_25` chưa quan sát được validation; `TRADE_IN_App_28` nhận href dạng anchor thay vì dạng link mà script yêu cầu | Cần đối chiếu validation bằng UI và xác nhận quy tắc điều hướng. Source đã ghi rõ chưa đủ bằng chứng tự kết luận lỗi IMEI |
| Huy: 7 Failed | SL-02..04 kiểm tra số option quận trước khi thực sự chọn tỉnh; Actual còn gán nguyên nhân Map4D cố định. SL-16..19 dùng trạng thái danh sách sau chuỗi tìm kiếm trước đó, trong khi thông báo vẫn ghi 186 cửa hàng | Rà tiền điều kiện và cách đọc DOM; bỏ diễn giải nguyên nhân cố định khi không có log tương ứng. Không xem nhãn FAIL/Actual viết sẵn là bằng chứng root cause |
| 50 Blocked của Vinh | Thiếu `TEST_PHONE`, `TEST_PASSWORD` hoặc `TEST_EMAIL` theo placeholder trong dữ liệu | Chủ tài khoản cấu hình môi trường riêng rồi chạy lại phần liên quan; không lưu thông tin xác thực vào Git/report |
| 67 Skipped | Thông 18 (gồm 14 phiên account chưa bật và các case chủ động giữ ngoài lượt); Nhân 3; Tài 46, trong đó Checkout 29 chờ Smember nhưng chưa có cấu hình | Giữ nguyên lý do. Không tính là Passed. Một số Skip do UI/fixture không có cần chủ script xác nhận phạm vi |
| 7 NotRun của Huy | Module dừng trước SL-25 vì thiếu phiên Smember, nên SL-25..31 chưa trả kết quả mới | Cần tách case độc lập hoặc chuẩn bị phiên đăng nhập; các case sau SL-25 chưa chạy không có nghĩa tất cả đều yêu cầu tài khoản |

Các phân loại trên là triage dựa trên kết quả script, không tự tạo hay đóng defect trên bảng chung. [Defect Analysis](DefectAnalysis.md) giữ riêng số mục kê khai và mức độ xác minh.

## Kiểm chứng bộ tích hợp

- Cài được dependency Node, Python và Chromium; `npm run doctor` kiểm tra runtime có sẵn. Chưa thực thi cài đặt trên Windows/Linux trong lượt này.
- `npm run test:list` nhận diện đủ 7 runner/module của năm thành viên, với 338 khai báo/353 ID.
- Smoke toàn nhóm `g261204083323-20233`: **6 Passed, 1 Blocked**, không phải Full Suite.
- Sau khi thêm checkpoint và mặc định tắt video cho runner Node độc lập, smoke riêng Tài `g261204101116-33106`: **3 Passed**. Không cộng ba kết quả này vào Full Suite trên.
- Kiểm tra bộ điều phối: **8/8 đạt**. Có kiểm tra thiếu JSON mới, JSON hỏng, checkpoint chưa hoàn tất, cách tính tỷ lệ, liên kết ảnh và giữ nguyên thời gian khi xuất lại báo cáo.
- Lượt Full Suite đầu dùng chế độ video gốc của các script Node độc lập, khiến bước kết thúc/xuất video kéo dài. Phiên bản hiện tại lưu kết quả sau từng case, mặc định dùng screenshot/log; đặt `GROUP15_VIDEO=1` nếu cần video.
- Khi Checkout đã quan sát website yêu cầu Smember mà thiếu cấu hình, phiên bản mới giữ các case tiếp theo Blocked theo cùng tiền điều kiện; không đổi thành Passed. Lượt Full Suite cũ vẫn giữ nguyên 29 Skipped như thực tế đã ghi nhận.
- Kiểm tra riêng ba case Checkout sau chỉnh: PDP Passed trong 46.847 ms, case vào giỏ Skipped do thiếu Smember trong 54.365 ms, case kế tiếp giữ Skipped cùng tiền điều kiện trong 0 ms; không ghi video. Kết quả này lưu ở `g261204101116-33106/validation-checkout`, không cộng vào ba case smoke hay 338 case Full Suite.

## Tài liệu bàn giao

- [Bộ report và minh chứng mới trên Drive](https://drive.google.com/drive/folders/11mdkYwh0mz4vWY9UN_GHfXgNzPyTUvuL).
- Gói minh chứng giữ hai cây thư mục `Test Report - Group 15/Integration/runs/` và `Envidence - Group15/Integration/runs/` cùng cấp. Giải nén toàn bộ, mở `index.html` trong thư mục run tương ứng để các link ảnh/log hoạt động.
- Code và lệnh cài/chạy nằm trong [README ở root](../../README.md). Các báo cáo cá nhân trước đây được giữ nguyên.

Bộ chạy chung đã hoạt động và có kết quả thực tế. Bản nộp cuối còn cần chủ các phần việc xử lý các khoảng thiếu/selector, chuẩn bị phiên đăng nhập, xác minh các defect có claim chưa nhất quán, cập nhật tài liệu chung và bổ sung link Google Slides. Không tuyên bố toàn nhóm đã hoàn tất mọi Test Case dựa trên tỷ lệ Pass của riêng smoke.
