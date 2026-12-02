# Function Analysis — Quách Hồng Nhân, 23130216, Group 15

Phạm vi: **03 chức năng cá nhân** trên website CellphoneS (`https://cellphones.com.vn`): **Build PC (`PC`)**, **Sforum (`SF`)** và **Hệ thống cửa hàng / Store Locator (`ST`)**.
> Ghi chú: Phân biệt rõ hành vi đã quan sát thực tế trên website với quy tắc nghiệp vụ/yêu cầu chất lượng đề xuất; không coi mọi hành vi hiện tại của website là đúng nghiệp vụ.

---

## 1. Xây dựng và quản lý cấu hình PC — Build PC (`PC`)

* **Mục đích:** Cho phép người dùng tự chọn, thay đổi, xóa, điều chỉnh số lượng linh kiện theo từng nhóm (CPU, Mainboard, RAM, SSD, VGA, PSU, Case, Tản nhiệt...), xem tổng chi phí tạm tính và xuất cấu hình.
* **URL cơ sở:** `https://cellphones.com.vn/may-tinh-de-ban/build-pc.html`
* **Luồng xử lý chính:** Mở trang Build PC (hoặc đi từ danh mục Máy tính để bàn → Build PC) → xem trạng thái rỗng → mở popup chọn linh kiện từng nhóm → tìm kiếm/lọc linh kiện trong popup → chọn sản phẩm → kiểm tra tổng tiền → thay đổi/tăng giảm số lượng/xóa linh kiện → chọn lại từ đầu (Reset) hoặc tải file cấu hình.

| Thành phần | Input / Điều kiện | Output kỳ vọng |
|---|---|---|
| Truy cập & Điều hướng | URL trực tiếp, điều hướng từ danh mục Máy tính để bàn | Mở đúng trang `Build PC`, hiển thị tiêu đề `Build PC` và đầy đủ các nhóm linh kiện |
| Trạng thái rỗng | Phiên mới chưa chọn linh kiện | Hiển thị thông báo "Bạn chưa chọn cấu hình nào", không có dòng linh kiện và không hiển thị tổng tiền sai |
| Danh sách chọn linh kiện | Mở/đóng popup theo từng nhóm (`CPU`, `Mainboard`, `RAM`, `Ổ cứng SSD`, `Card màn hình`, `Nguồn máy tính`, `Case máy tính`, `Tản nhiệt CPU`...) | Popup hiển thị đúng sản phẩm thuộc nhóm đã chọn; đóng popup không chọn giữ nguyên cấu hình |
| Tìm kiếm trong popup | Tên linh kiện hợp lệ, chuỗi không tồn tại (`zzx_no_product_987654`), xóa từ khóa, chuỗi khoảng trắng/ký tự đặc biệt/chuỗi dài | Trả về sản phẩm khớp tên, hiển thị "Không tìm thấy sản phẩm" khi rỗng, khôi phục danh sách ban đầu khi xóa từ khóa |
| Chọn / Thay / Xóa / Số lượng / Reset | Chọn 1 hoặc nhiều nhóm, thay linh kiện trong nhóm, nhấp đúp nút Chọn, tăng/giảm số lượng, xác nhận/hủy Xóa, bấm Chọn lại từ đầu | Cập nhật đúng nhóm, giữ nguyên nhóm khác, tổng tiền luôn bằng $\sum (\text{giá bán} \times \text{số lượng})$, không thêm trùng |
| State & Xuất file | F5 Reload, Back/Forward, mở 2 tab, bấm Tải file cấu hình (`PC-029`) | Trạng thái nhất quán hoặc có thông báo rõ ràng; file tải xuống mở được và khớp danh sách linh kiện |

* **Quy tắc nghiệp vụ (Business Rules):**
  * Giá bán và danh mục sản phẩm là dữ liệu động theo thời điểm; tổng tiền phải bằng tổng `giá bán × số lượng` của các linh kiện đang được chọn (không cộng giá gạch ngang).
  * Mỗi nhóm linh kiện cốt lõi chỉ giữ đúng 1 sản phẩm đang chọn (chọn mới sẽ thay thế sản phẩm cũ của nhóm đó, không ghi đè sang nhóm khác).
  * Giảm số lượng khi đang là `1` phải hiện hộp thoại xác nhận xóa; chọn Hủy phải giữ nguyên linh kiện với số lượng `1`.
  * Nhấp đúp nút Chọn không được cộng trùng 2 lần vào cấu hình.
* **Ngoại lệ & Tình huống dễ phát sinh lỗi:**
  * Xóa từ khóa tìm kiếm trong popup CPU từng ghi nhận truy vấn `ProductBuildPC` mang `filter_price` từ `0` đến `0` và thứ tự kết quả tìm tên chính xác không đưa sản phẩm khớp nhất lên đầu (cần xác minh làm defect).
  * Popup quảng cáo ("Bữa khác nha!") / banner cookie che thao tác; SKU hết hàng (`PC-024`); nút tải file cấu hình không kích hoạt download (`PC-029`); kiểm tra lưu/mở cấu hình (`PC-027`, `PC-028`); thao tác bằng bàn phím (Tab/Escape trên popup) và State Management (F5/Back/2 tab).
* **Độ phủ hiện tại:** 30 ID `PC-001`..`PC-030` + 1 luồng số lượng trong workbook (`[Cần bổ sung thêm các case State Management, Boundary, Input Validation, Accessibility cho bản Final]`).

---

## 2. Trang tin tức công nghệ — Sforum (`SF`)

* **Mục đích:** Cung cấp tin tức công nghệ, đánh giá, thủ thuật; cho phép duyệt bài viết theo danh mục, tìm kiếm bài viết theo từ khóa và đọc nội dung chi tiết bài viết.
* **URL cơ sở:** `https://cellphones.com.vn/sforum`
* **Luồng xử lý chính:** Mở trang chủ Sforum → xem bài nổi bật & danh sách bài viết → nhập từ khóa vào ô Tìm kiếm và nhấn Enter → xem danh sách kết quả tìm kiếm → mở bài viết chi tiết → điều hướng theo danh mục (ví dụ `Tin công nghệ`) → bấm logo quay về trang chủ Sforum.

| Thành phần | Input / Điều kiện | Output kỳ vọng |
|---|---|---|
| Trang chủ Sforum | Truy cập `/sforum` | Hiển thị logo `#logo-header`, menu danh mục, mục `NỔI BẬT NHẤT` và danh sách bài viết (`h3`) |
| Tìm kiếm bài viết | Từ khóa hợp lệ (`iPhone`), có dấu/không dấu, hoa/thường, không khớp (`zzxnoarticle987654`), rỗng/khoảng trắng, ký tự đặc biệt/HTML (`<b>test</b>`), từ khóa dài | Điều hướng đúng `/sforum/search?tim_kiem=...`, tiêu đề `h1` khớp từ khóa, hiển thị bài liên quan hoặc thông báo "Không có kết quả bạn cần tìm" mà không lỗi/không render HTML thô |
| Chi tiết bài viết | Nhấp bài từ trang chủ hoặc trang kết quả tìm kiếm | Chuyển khỏi trang search, `h1` khớp tiêu đề bài đã chọn, thẻ `article` hiển thị nội dung đầy đủ |
| Danh mục & Điều hướng | Nhấp danh mục (`Tin công nghệ`...), bấm logo `#logo-header`, Back/Forward, F5 Reload, viewport mobile | URL khớp `href` danh mục, `h1` đúng tên danh mục, có danh sách bài; bấm logo quay về `/sforum` |

* **Quy tắc nghiệp vụ (Business Rules):**
  * Kết quả tìm kiếm phải phản ánh đúng từ khóa người dùng nhập (lưu ý quan sát ASM8: UI tự xóa dấu `_` trong chuỗi `zzx_no_article_987654` thành `zzxnoarticle987654` — cần kiểm tra kỹ tính nhất quán Input Validation).
  * Bài viết mở từ danh sách tìm kiếm phải đúng bài trong vùng kết quả chính, không mở nhầm bài sidebar.
  * Nội dung người dùng nhập vào ô tìm kiếm phải được escape an toàn, không gây trang trắng/HTTP 500.
* **Ngoại lệ & Tình huống dễ phát sinh lỗi:**
  * Banner cookie Sforum có cơ chế đổi nút ("Từ chối" → "Xác nhận") không tự biến mất ngay; Hydration chậm của menu React.
  * Từ khóa có ký tự đặc biệt (`_`, `%`, `&`, `#`, HTML tag), tìm kiếm rỗng/khoảng trắng, phân trang/tải thêm bài viết, slug bài viết không tồn tại, Back/Forward từ chi tiết bài viết về trang tìm kiếm.
* **Độ phủ hiện tại:** 6 case nền tảng `SF-001`..`SF-006` (`[Cần mở rộng lên ~25–30 TC phủ đủ 8 nhóm Test Scenarios và nhập vào sheet Sforum của workbook Excel]`).

---

## 3. Hệ thống cửa hàng — Store Locator (`ST`)

* **Mục đích:** Giúp khách hàng tra cứu danh sách cửa hàng CellphoneS trên toàn quốc, lọc theo Tỉnh/Thành phố và Quận/Huyện, tìm kiếm theo địa chỉ, xem giờ mở cửa, số điện thoại liên hệ và liên kết chỉ đường Google Maps.
* **URL cơ sở:** `https://cellphones.com.vn/dia-chi-cua-hang`
* **Luồng xử lý chính:** Mở trang Hệ thống cửa hàng → chờ tải danh sách cửa hàng và dropdown Tỉnh/Thành → xem tổng số cửa hàng → chọn Tỉnh/Thành (`Hồ Chí Minh`, `Hà Nội`...) → chọn Quận/Huyện (`Quận 1`...) → đổi Tỉnh/Thành để kiểm tra reset Quận/Huyện → xem thông tin chi tiết cửa hàng (địa chỉ, giờ mở cửa, số điện thoại `tel:`) và liên kết `Xem đường đi` (Google Maps).

| Thành phần | Input / Điều kiện | Output kỳ vọng |
|---|---|---|
| Tải trang & Danh sách | Truy cập `/dia-chi-cua-hang` | Dropdown Tỉnh/Thành tải đủ lựa chọn (>1 option), danh sách thẻ `.boxMap-store` hiển thị và khớp số đếm ở `.boxMap-store-count` |
| Lọc Tỉnh/Thành & Quận/Huyện | Chọn `Hồ Chí Minh`, chọn `Quận 1`, đổi sang `Hà Nội`, đổi nhanh liên tiếp nhiều tỉnh | Địa chỉ các cửa hàng vật lý thuộc đúng tỉnh/quận (chấp nhận định dạng `TP HCM`/`TP. HCM`, ghi nhận rõ ngoại lệ `CellphoneS Kho giao hàng Online`); đổi tỉnh phải reset dropdown quận về giá trị mặc định (`0`) |
| Tìm kiếm cửa hàng | Tên đường hợp lệ, có dấu/không dấu, hoa/thường, khoảng trắng, ký tự đặc biệt, từ khóa không tồn tại | Lọc đúng cửa hàng tương ứng hoặc hiển thị trạng thái không có kết quả rõ ràng, không lỗi giao diện |
| Thông tin & Chỉ đường | Thẻ cửa hàng trong danh sách | Có tên `CellphoneS`, giờ mở cửa đúng định dạng (`\d{1,2}h\d{2}`), số điện thoại hợp lệ khớp `href="tel:..."`, link `Xem đường đi` trỏ `https://www.google.com/maps?daddr=...` hợp lệ |
| State & Ngoại lệ | F5 Reload, Back/Forward, mở 2 tab, viewport mobile (`390x844`), timeout SDK bản đồ bên thứ ba | Giữ trải nghiệm ổn định; không treo spinner vĩnh viễn khi dịch vụ bản đồ ngoài gặp sự cố |

* **Quy tắc nghiệp vụ (Business Rules):**
  * Số lượng hiển thị ở dòng tổng `.boxMap-store-count` phải khớp với số thẻ `.boxMap-store` thực tế đang hiển thị.
  * Đổi Tỉnh/Thành bắt buộc reset Quận/Huyện về trạng thái mặc định và làm mới lại danh sách cửa hàng theo tỉnh mới.
  * Ngoại lệ `CellphoneS Kho giao hàng Online` (không có địa chỉ vật lý) cần được kiểm soát rõ, không che lấp lỗi sai địa phương của cửa hàng vật lý.
* **Ngoại lệ & Tình huống dễ phát sinh lỗi:**
  * Lỗi dịch vụ bản đồ ngoài (`Map4D` SDK timeout gây `ReferenceError: map4d is not defined` làm treo spinner `.lds-ring` và rỗng dropdown tỉnh — cần kiểm tra lại tại thời điểm chạy Final).
  * Chuyển lọc Tỉnh nhanh liên tiếp (Race Condition), kết hợp Tỉnh + từ khóa mâu thuẫn, tỉnh ít/0 cửa hàng, responsive trên màn hình nhỏ.
* **Độ phủ hiện tại:** 6 case nền tảng `ST-001`..`ST-006` (`[Cần mở rộng lên ~25–30 TC phủ đủ 8 nhóm Test Scenarios và nhập vào sheet Store Locator của workbook Excel; lưu ý thống nhất phân công với thành viên cùng nhóm để tránh trùng lặp chức năng]`).

---

## 4. Traceability & Đồng bộ tài liệu online
* Toàn bộ Test Scenarios, Test Steps, Test Data, Expected/Actual Result và Evidence được quản lý đồng bộ tại `Group15_23130216_QuachHongNhan.xlsx` và cập nhật trực tiếp lên **Google Sheets 1 dùng chung của nhóm**.
* Danh sách tối thiểu 10 Defects được quản lý tại `23130216_QuachHongNhan_Defects.xlsx`, phân tích tại `DefectAnalysis.md` và cập nhật lên **Google Sheets `Group15_Defects`** của nhóm.
