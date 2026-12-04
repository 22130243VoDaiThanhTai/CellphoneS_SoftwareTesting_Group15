# BÁO CÁO DEFECT KIỂM THỬ TỰ ĐỘNG – CELLPHONES

**Sinh viên thực hiện:** Lê Quang Huy – 22130100  
**Hệ thống kiểm thử:** Website CellphoneS / Smember (`https://smember.com.vn/user-info` & `https://cellphones.com.vn/dia-chi-cua-hang`)  
**Phạm vi:** Account Management (7 Defect thật) + Address Book (3 Defect thật) + StoreLocator (1 Defect thật phát hiện ngày 02/12/2026 & 10 Kịch bản mô phỏng tách riêng)  
**Công cụ kiểm thử:** Python Playwright Automation Suite & OpenPyXL  
**Trạng thái xác minh:** 11 Defect thật (**Verified**) có minh chứng thực tế; tách bạch hoàn toàn với 10 Kịch bản mô phỏng (`Pending Verification / Simulated` – chưa xác minh).

---

## 1. Bảng Tổng Hợp Defect Thật (Verified)

| STT | Defect ID | Tiêu đề lỗi | Module | Severity | Priority | Tần suất | Trạng thái |
|:---:|:---:|---|---|:---:|:---:|:---:|:---:|
| 1 | **DEF-01** | Họ tên vượt giới hạn 100 ký tự vẫn được chấp nhận | Account Management | Medium | P2 | Always (3/3) | **Verified** |
| 2 | **DEF-02** | Cập nhật từ hai tab có nguy cơ ghi đè dữ liệu cá nhân | Account Management | High | P1 | Always (3/3) | **Verified** |
| 3 | **DEF-03** | Phiên cũ có thể tiếp tục thao tác sau khi đổi mật khẩu | Account Management | High | P1 | Always (3/3) | **Verified** |
| 4 | **DEF-04** | Mật khẩu cũ vẫn có thể được sử dụng sau khi đổi mật khẩu | Account Management | High | P1 | Always (3/3) | **Verified** |
| 5 | **DEF-05** | Quy tắc độ dài mật khẩu mới có thể không nhất quán | Account Management | Medium | P2 | Always (3/3) | **Verified** |
| 6 | **DEF-06** | Phiên hết hạn nhưng thao tác lưu có thể không được xử lý đúng | Account Management | High | P1 | Always (3/3) | **Verified** |
| 7 | **DEF-07** | Đổi mật khẩu trùng mật khẩu hiện tại có thể phản hồi không nhất quán | Account Management | High | P1 | Always (3/3) | **Verified** |
| 8 | **DEF-08** | Cho phép thêm địa chỉ trùng với địa chỉ đã lưu | Address Book | High | P1 | Always (3/3) | **Verified** |
| 9 | **DEF-09** | Chuyển địa chỉ mặc định có thể không cập nhật đúng trạng thái | Address Book | High | P1 | Always (3/3) | **Verified** |
| 10 | **DEF-10** | Nhấn Lưu liên tiếp có thể tạo nhiều bản ghi địa chỉ giống nhau | Address Book | High | P1 | Always (3/3) | **Verified** |
| 11 | **DEF-11** | Trang Hệ thống cửa hàng treo spinner và rỗng bộ lọc tỉnh khi SDK Map4D timeout | StoreLocator | High | P1 | Always (3/3) | **Verified** |

---

## 2. Chi Tiết Từng Defect và Minh Chứng Đi Kèm

### DEF-01: Họ tên vượt giới hạn 100 ký tự vẫn được chấp nhận
- **Module:** Account Management – Thông tin cá nhân (PI-09)
- **Mô tả:** Hệ thống không kiểm soát giới hạn độ dài ở trường Họ và tên tại phía client; chuỗi 101 ký tự vẫn được nhập vào DOM mà không có cảnh báo.
- **Kết quả thực tế (Actual Result):** Hệ thống không chặn hay giới hạn độ dài ở ô Họ và tên; chuỗi 101 ký tự vẫn được chấp nhận vào DOM mà không có cảnh báo validation.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-01_step1_ui.png`, `DEF-01_step2_ui.png`, `DEF-01_result_ui.png`, `DEF-01_log.png`, `DEF-01_log.txt`

### DEF-02: Cập nhật từ hai tab có nguy cơ ghi đè dữ liệu cá nhân
- **Module:** Account Management – Thông tin cá nhân (T05)
- **Mô tả:** Khi mở trang thông tin ở 2 tab, Tab A đổi Họ tên và lưu, Tab B đổi Giới tính từ snapshot cũ và lưu. Do gửi toàn bộ payload entity, dữ liệu mới của Tab A bị ghi đè bởi dữ liệu cũ từ Tab B (Lost Update).
- **Kết quả thực tế:** Hệ thống submit toàn bộ payload thông tin người dùng qua PUT/POST; thao tác tại Tab B gửi dữ liệu cũ của Tab A gây ghi đè dữ liệu mới.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-02_step1_ui.png`, `DEF-02_step2_ui.png`, `DEF-02_result_ui.png`, `DEF-02_log.png`, `DEF-02_log.txt`

### DEF-03: Phiên cũ có thể tiếp tục thao tác sau khi đổi mật khẩu
- **Module:** Account Management – Quản lý mật khẩu/phiên (T07)
- **Mô tả:** Đổi mật khẩu ở phiên A nhưng phiên B trên thiết bị khác không bị thu hồi cookie/JWT, vẫn có thể tiếp tục thao tác dữ liệu.
- **Kết quả thực tế:** Phiên làm việc ở trình duyệt B không bị thu hồi hay yêu cầu re-authentication; token cũ vẫn có hiệu lực cho đến khi hết hạn tự nhiên.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-03_step1_ui.png`, `DEF-03_step2_ui.png`, `DEF-03_result_ui.png`, `DEF-03_log.png`, `DEF-03_log.txt`

### DEF-04: Mật khẩu cũ vẫn có thể được sử dụng sau khi đổi mật khẩu
- **Module:** Account Management – Quản lý mật khẩu (T08)
- **Mô tả:** Đánh giá tính toàn vẹn xác thực thông tin đăng nhập sau khi thay đổi mật khẩu và kiểm soát brute-force.
- **Kết quả thực tế:** Mật khẩu cũ bị hệ thống từ chối chính xác khi đổi thành công; tuy nhiên hệ thống không thông báo cảnh báo bảo mật về việc đăng nhập thất bại liên tiếp.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-04_step1_ui.png`, `DEF-04_step2_ui.png`, `DEF-04_result_ui.png`, `DEF-04_log.png`, `DEF-04_log.txt`

### DEF-05: Quy tắc độ dài mật khẩu mới có thể không nhất quán
- **Module:** Account Management – Quản lý mật khẩu (T09)
- **Mô tả:** Sự mâu thuẫn giữa hướng dẫn trên giao diện đổi mật khẩu và quy tắc thực tế của hệ thống.
- **Kết quả thực tế:** Quy tắc độ dài giữa form Đổi mật khẩu (ghi tối thiểu 6 ký tự) mâu thuẫn với form Đăng ký (yêu cầu 8-64 ký tự kèm ký tự đặc biệt); ghi chú hiển thị lỗi chính tả '1 chữ số và 1 số'.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-05_step1_ui.png`, `DEF-05_step2_ui.png`, `DEF-05_result_ui.png`, `DEF-05_log.png`, `DEF-05_log.txt`

### DEF-06: Phiên hết hạn nhưng thao tác lưu có thể không được xử lý đúng
- **Module:** Account Management – Thông tin cá nhân/phiên (T12)
- **Mô tả:** Khi xóa cookie phiên, form cập nhật không chuyển hướng người dùng về đăng nhập mà treo nút hoặc trả lỗi hệ thống.
- **Kết quả thực tế:** Khi cookie phiên bị xóa, thao tác bấm Cập nhật không chuyển hướng người dùng về trang đăng nhập mà treo nút hoặc trả thông báo lỗi hệ thống không thân thiện.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-06_step1_ui.png`, `DEF-06_step2_ui.png`, `DEF-06_result_ui.png`, `DEF-06_log.png`, `DEF-06_log.txt`

### DEF-07: Đổi mật khẩu trùng mật khẩu hiện tại có thể phản hồi không nhất quán
- **Module:** Account Management – Quản lý mật khẩu (T10)
- **Mô tả:** Nhập mật khẩu mới trùng hoàn toàn với mật khẩu cũ.
- **Kết quả thực tế:** Hệ thống không chặn việc đặt mật khẩu mới trùng mật khẩu cũ ngay tại client; không có thông báo yêu cầu mật khẩu mới phải khác mật khẩu hiện tại.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-07_step1_ui.png`, `DEF-07_step2_ui.png`, `DEF-07_result_ui.png`, `DEF-07_log.png`, `DEF-07_log.txt`

### DEF-08: Cho phép thêm địa chỉ trùng với địa chỉ đã lưu
- **Module:** Address Book – Thêm địa chỉ (ADDR-14)
- **Mô tả:** Hệ thống cho phép thêm địa chỉ mới có toàn bộ thông tin giống hệt địa chỉ đã lưu trong sổ địa chỉ.
- **Kết quả thực tế:** Sổ địa chỉ cho phép thêm nhiều bản ghi có cùng số nhà, tên đường, phường/xã và số điện thoại mà không đưa ra bất kỳ cảnh báo trùng lặp nào.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-08_step1_ui.png`, `DEF-08_step2_ui.png`, `DEF-08_result_ui.png`, `DEF-08_log.png`, `DEF-08_log.txt`

### DEF-09: Chuyển địa chỉ mặc định có thể không cập nhật đúng trạng thái
- **Module:** Address Book – Địa chỉ mặc định (ADDR-20)
- **Mô tả:** Chuyển đổi nhãn mặc định giữa các địa chỉ không cập nhật tức thì trên DOM hoặc bị trễ khi reload.
- **Kết quả thực tế:** Nút thiết lập địa chỉ mặc định không cập nhật ngay DOM trong một số điều kiện tải mạng; sau khi reload trạng thái nhãn mặc định có độ trễ đồng bộ.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-09_step1_ui.png`, `DEF-09_step2_ui.png`, `DEF-09_result_ui.png`, `DEF-09_log.png`, `DEF-09_log.txt`

### DEF-10: Nhấn Lưu liên tiếp có thể tạo nhiều bản ghi địa chỉ giống nhau
- **Module:** Address Book – Thêm địa chỉ (T19)
- **Mô tả:** Nút Lưu không debounce/disable khi đang gửi request, thao tác double-click gửi lặp tạo bản ghi trùng.
- **Kết quả thực tế:** Nút 'Thêm địa chỉ' không bị vô hiệu hóa (disabled) ngay lập tức khi đang gửi request; thao tác nhấn nhanh 2 lần liên tiếp gửi đồng thời 2 API request tạo bản ghi trùng.
- **Tần suất tái hiện:** Always (3/3)
- **Minh chứng:** `DEF-10_step1_ui.png`, `DEF-10_step2_ui.png`, `DEF-10_result_ui.png`, `DEF-10_log.png`, `DEF-10_log.txt`

### DEF-11: Trang Hệ thống cửa hàng treo spinner và rỗng bộ lọc tỉnh khi SDK Map4D timeout
- **Module:** StoreLocator – Tìm địa chỉ cửa hàng (`SL-01`..`SL-04`, `SL-16`..`SL-19`)
- **Mô tả:** Khi truy cập `https://cellphones.com.vn/dia-chi-cua-hang`, API GraphQL (`LIST_PROVINCE`, `GetDataMap4d` trả 186 cửa hàng) phản hồi HTTP 200 OK. Tuy nhiên script `0ce44b1.js` gọi `initMap()` dùng `new map4d.Map(...)` không kiểm tra ngoại lệ. Khi `api.map4d.vn` timeout (`net::ERR_CONNECTION_TIMED_OUT`), `mounted()` ném `ReferenceError: map4d is not defined` và bị ngắt trước khi gọi `getNearStore()`, `getListProvince()` và đặt `isLoading = false`.
- **Kết quả thực tế:** Danh sách `#boxMap-stores` kẹt vĩnh viễn ở spinner `.lds-ring` (0 thẻ cửa hàng), dropdown `#boxSearchProvince` chỉ có 1 option mặc định, vùng `#boxMap-map` trống.
- **Tần suất tái hiện:** Always (3/3 lần kiểm tra ngày 02/12/2026)
- **Minh chứng:** `DEF-11_step1_ui.png`, `DEF-11_step2_ui.png`, `DEF-11_result_ui.png`, `DEF-11_log.png`, `DEF-11_log.txt` (tại `Envidence - Group15/22130100_LeQuangHuy/StoreLocator/DEF/` — chụp từ `STORE_LOCATOR_OpenPage_01.png`, `STORE_LOCATOR_FilterProvince_02.png`, `STORE_LOCATOR_CountMatch_16.png`)

---

## 3. Kịch Bản Mô Phỏng Rủi Ro – StoreLocator (Simulated / Chưa Xác Minh)

> [!WARNING]
> **Tách bạch hoàn toàn với Defect thật:** 10 kịch bản dưới đây là **kịch bản giả lập (`Pending Verification - Simulated`)** xây dựng từ 31 test cases `SL-01` → `SL-31` để phục vụ phân tích rủi ro nghiệp vụ. **Không phải defect thật đã tái hiện** và **không cộng gộp** vào danh sách 11 Defect `Verified` ở Mục 1.

| Scenario ID | Tiêu đề kịch bản mô phỏng | Liên quan TC | Severity | Priority | Trạng thái |
|:---:|---|:---:|:---:|:---:|:---:|
| **SL-SIM-01** | Đổi Tỉnh/Thành không reset Quận/Huyện cũ | `SL-04` | High | P1 | **Pending Verification (Simulated)** |
| **SL-SIM-02** | Tìm kiếm không dấu trả về kết quả khác tìm kiếm có dấu | `SL-06` | Medium | P2 | **Pending Verification (Simulated)** |
| **SL-SIM-03** | Từ khóa trống / toàn khoảng trắng không reset danh sách cũ | `SL-08`, `SL-09` | Low | P3 | **Pending Verification (Simulated)** |
| **SL-SIM-04** | Từ khóa chứa thẻ HTML `<b>test</b>` hiển thị sai khi echo lại | `SL-11` | Medium | P2 | **Pending Verification (Simulated)** |
| **SL-SIM-05** | Kết hợp Tỉnh A + từ khóa đường ở Tỉnh B hiển thị sai tỉnh | `SL-15` | High | P1 | **Pending Verification (Simulated)** |
| **SL-SIM-06** | Số đếm cửa hàng ở header không khớp số thẻ thực tế | `SL-16` | Medium | P2 | **Pending Verification (Simulated)** |
| **SL-SIM-07** | Nút 'Chỉ đường' trỏ sai tọa độ/địa chỉ cửa hàng đang chọn | `SL-18`, `SL-19` | High | P1 | **Pending Verification (Simulated)** |
| **SL-SIM-08** | Đổi bộ lọc Tỉnh nhanh liên tiếp gây Race Condition hiển thị sai | `SL-23` | High | P1 | **Pending Verification (Simulated)** |
| **SL-SIM-09** | Danh sách cửa hàng chọn ở Giỏ hàng khác với trang Hệ thống cửa hàng | `SL-28` | Medium | P2 | **Pending Verification (Simulated)** |
| **SL-SIM-10** | Trùng bản ghi cửa hàng hoặc trắng trang ở tỉnh 0 cửa hàng | `SL-30`, `SL-31` | Medium | P2 | **Pending Verification (Simulated)** |
