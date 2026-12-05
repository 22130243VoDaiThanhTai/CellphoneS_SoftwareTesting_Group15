# Function Analysis — Quách Hồng Nhân, 23130216, Group15

Phạm vi: ba chức năng cá nhân **Build PC (PC)**, **Sforum (SF)** và **Store Locator (ST)** trên website thực tế CellphoneS (`https://cellphones.com.vn`). Tổng hợp từ bài ASM8, khảo sát thực tế trên DOM/GraphQL ngày 02/12/2026, workbook kiểm thử chính và bộ script Playwright cá nhân. Quy tắc dưới đây phân biệt hành vi quan sát được trên website với tiêu chuẩn chất lượng kỳ vọng, không coi mọi hành vi hiện hữu của website là đúng nghiệp vụ.

## 1. Xây dựng và quản lý cấu hình PC (Build PC — PC)

**Mục đích:** hỗ trợ khách hàng tự chọn tổ hợp linh kiện PC theo 14 nhóm (8 nhóm cốt lõi: CPU, Mainboard, RAM, Ổ cứng SSD, Card màn hình, Nguồn máy tính, Case máy tính, Tản nhiệt CPU; và 6 nhóm bổ sung: Ổ cứng HDD, Màn hình máy tính, Chuột, Bàn phím, Tai nghe, Loa), theo dõi tổng chi phí tạm tính, điều chỉnh số lượng, thay thế/xóa từng linh kiện, xuất file cấu hình hoặc làm lại từ đầu. URL cơ sở: `https://cellphones.com.vn/may-tinh-de-ban/build-pc.html`.

**Luồng chính:** mở trang Build PC (hoặc đi từ danh mục Máy tính để bàn → Build PC) → kiểm tra 14 nhóm linh kiện ở trạng thái rỗng (`0đ`) → bấm **Chọn** mở popup chọn linh kiện → tìm kiếm hoặc chọn linh kiện đầu tiên → đối chiếu danh sách đã chọn và tổng tiền tạm tính → tăng/giảm số lượng (`+`/`-`), thay đổi hoặc xóa linh kiện → tải file cấu hình hoặc **Chọn lại từ đầu** (Reset). Kiểm thử dừng trước đặt hàng/thanh toán và không thao tác ghi vào tài khoản khách hàng.

| Thành phần | Input / điều kiện | Output quan sát |
|---|---|---|
| Truy cập & danh mục | URL trực tiếp `/may-tinh-de-ban/build-pc.html` hoặc từ `Máy tính để bàn` → `Build PC` | Hiển thị tiêu đề `Build PC`, đủ 14 nhóm linh kiện, tạm tính `0đ` khi chưa chọn |
| Popup chọn linh kiện | Nhấn `Chọn` tại nhóm linh kiện; đóng bằng nút `X`, phím `Escape` | Mở popup tương ứng category (gọi GraphQL `ProductBuildPC`), tải danh sách thẻ `.product-info`; đóng `X` giữ nguyên trạng thái trước đó |
| Tìm kiếm trong popup | Tên CPU chính xác, chuỗi không khớp (`zzx_no_product_987654`), chuỗi khoảng trắng (`'     '`), xóa trắng từ khóa | Gửi GraphQL `ProductBuildPC`; chuỗi không khớp hiển thị `Không tìm thấy sản phẩm`, xóa từ khóa khôi phục danh sách |
| Chọn / Thay / Xóa / Reset | Chọn 1–8 nhóm cốt lõi, nhấp đúp nút `Chọn`, thay sản phẩm khác tên, xóa 1 nhóm, bấm `Chọn lại từ đầu` | Cập nhật thẻ đã chọn, giữ nguyên các nhóm khác, tính lại tổng tiền tạm tính, Reset đưa cấu hình về 0 linh kiện (`0đ`) |
| Số lượng & Xuất cấu hình | Nút `+`, `-`, xác nhận xóa khi giảm tại 1 (`Không`), bấm `Tải file cấu hình` | Tổng tiền cập nhật theo `đơn giá × số lượng`; bấm `-` tại 1 hiện modal `Bạn có muốn xoá sản phẩm này ?`; nút tải mở tab xem/xuất cấu hình |
| Trạng thái & Responsive | `F5` Reload, mở 2 tab cùng phiên rồi Reset ở Tab A, viewport mobile `390×844` | `localStorage.buildPc` khôi phục cấu hình sau `F5`; kiểm tra đồng bộ đa tab và chống tràn ngang trên mobile |

**Quy tắc và cơ sở kiểm thử:**

- Giá linh kiện, tên SKU và khuyến mãi là dữ liệu động trên production; không ghi cứng một mức giá hay mã CPU cố định trong assertion.
- Tổng tiền tạm tính luôn phải bằng tổng `đơn giá × số lượng` của tất cả linh kiện đang chọn; thay/xóa một nhóm không làm mất hoặc sai giá các nhóm khác.
- Không cho phép thêm trùng sản phẩm vào cùng một nhóm khi người dùng nhấp đúp nút chọn; giảm số lượng từ `1` phải yêu cầu xác nhận trước khi xóa.
- Tìm kiếm đúng tên sản phẩm đang tồn tại trong nhóm phải trả về sản phẩm khớp ở đầu kết quả; chuỗi toàn khoảng trắng phải được `trim()` như tìm kiếm rỗng.
- Các lỗi đã xác minh gồm: tìm chính xác tên CPU trả sai dòng/khác hãng hoặc rỗng khi `filter_price: 0..0` (`DEF-PC-001`), mất đồng bộ giữa 2 tab khi Reset (`DEF-PC-002`), không kiểm tra tương thích phần cứng cho phép ghép CPU AMD AM5 + Mainboard Intel LGA1700 DDR4 + RAM DDR5 (`DEF-PC-003`), và 14/14 icon danh mục linh kiện bị vỡ ảnh do trỏ `dashboard.cellphones.com.vn` trả HTTP 403 / `ERR_BLOCKED_BY_ORB` (`DEF-PC-004`). Giữ nguyên Expected ở các test case tương ứng, không hạ chuẩn để ép Pass.

**Ngoại lệ:** popup voucher `#subscriberEmail`, banner cookie, popup khuyến mãi `"Bữa khác nha!"` che nút bấm; mạng chậm khi tải tuần tự 8 modal; danh mục hiện hành không có SKU hết hàng (`PC-024`) và UI chưa cung cấp tính năng Lưu/Mở lại cấu hình vào tài khoản (`PC-027`, `PC-028` — chủ động ghi nhận `Skipped` có lý do); dừng toàn bộ khi gặp HTTP 403/CAPTCHA.

**Độ phủ:** **36 ID (`PC-001`..`PC-036`)** trong workbook và **21 khai báo test** trong `Build PC/BuildPC.spec.mjs` (33 ID thực thi tự động, 3 ID chủ động skip vì thiếu tiền đề trên UI online). Bao phủ đầy đủ Positive, Negative, Boundary, Input Validation, Business Logic, Exception, State Management, Accessibility và Responsive.

## 2. Trang tin tức công nghệ (Sforum — SF)

**Mục đích:** cổng tin tức công nghệ của CellphoneS giúp người dùng duyệt bài viết nổi bật, đọc chi tiết bài viết, duyệt theo danh mục (`Đánh giá`, `Thủ thuật`), khám phá `Chủ đề hot` (Tag) và tìm kiếm bài viết theo từ khóa. URL cơ sở: `https://cellphones.com.vn/sforum`.

**Luồng chính:** mở trang chủ `/sforum` → xem `CHỦ ĐỀ HOT` và `NỔI BẬT NHẤT` → mở trực tiếp bài viết từ trang chủ hoặc điều hướng sang danh mục (`Đánh giá`, `Thủ thuật`) → nhập từ khóa vào ô `Tìm kiếm` và nhấn `Enter` → đối chiếu danh sách kết quả, bấm `Xem thêm` tải trang tiếp theo → mở chi tiết bài viết và kiểm tra `Back`/`Forward`/`F5`/đa tab → nhấp logo `#logo-header` quay về trang chủ.

| Thành phần | Input / điều kiện | Output quan sát |
|---|---|---|
| Trang chủ & Danh mục | `/sforum`, liên kết `/sforum/danh-gia` (`Đánh giá`), `/sforum/thu-thuat` (`Thủ thuật`) | Logo `#logo-header`, khu vực `NỔI BẬT NHẤT`, các thẻ bài viết `h3` và trang danh mục đúng `h1` |
| Tìm kiếm cơ bản | `'iPhone'`, `'IPHONE'`, `'điện thoại'`, `'dien thoai'`, `'zzxnoarticle987654'` | Điều hướng `/sforum/search?tim_kiem=...`, `h1` phản ánh từ khóa, danh sách bài viết liên quan hoặc thông báo `Không có kết quả bạn cần tìm` |
| Phân trang & Chi tiết bài | Nút `Xem thêm` tại trang tìm kiếm; nhấp bài viết từ kết quả tìm kiếm hoặc trang chủ | Số bài viết tăng không trùng tiêu đề; chi tiết bài viết có `h1` khớp tiêu đề và thẻ `<article>` chứa nội dung đầy đủ |
| Biên & Validation tìm kiếm | Chuỗi rỗng `''`, khoảng trắng `'     '`, 1 ký tự `'a'`, 300 ký tự `'a'`, ký tự kỹ thuật `'C++'`/`'C#'`/`'test_123_abc'`, thẻ HTML `'<b>test</b>'` | Rỗng/khoảng trắng giữ nguyên trang chủ; `<b>test</b>` không render HTML (an toàn XSS); 1 ký tự hoạt động bình thường |
| Ngoại lệ URL & Chủ đề hot | `/sforum/khong-ton-tai-slug-999999`, `/sforum/search`, `/sforum/search?tim_kiem=`, `/sforum/tag/black-friday` | Slug không tồn tại trả HTTP 404 rõ ràng; kiểm tra phản hồi khi thiếu/rỗng tham số và tính nhất quán danh sách bài viết của trang Chủ đề hot |
| Trạng thái & Responsive | `F5` trên trang tìm kiếm, `Back`/`Forward`, 2 tab tìm `'iPhone'` & `'Samsung'`, viewport mobile `390×844` | Giữ từ khóa sau `F5`, `Back`/`Forward` đúng lịch sử, 2 tab độc lập và không tràn ngang trên mobile |

**Quy tắc và cơ sở kiểm thử:**

- Danh sách bài viết và chủ đề hot thay đổi theo thời điểm xuất bản; assertion dựa trên mẫu liên kết/tiêu đề thực tế của từng phiên chạy thay vì cố định tên bài viết.
- Ô tìm kiếm phải xử lý an toàn đầu vào XSS (không render thẻ HTML), chấp nhận tiếng Việt có dấu/không dấu và không phân biệt hoa thường, đồng thời không được tự ý xóa ký tự kỹ thuật (`#`, `+`, `_`) hay đẩy người dùng ra màn hình lỗi HTTP 403 khi nhập chuỗi dài.
- Bấm `Xem thêm` phải tải thêm bài mới và không sinh tiêu đề trùng lặp; truy cập trang Chủ đề hot có bài nổi bật không được mâu thuẫn báo `"Không có bài viết nào."`.
- Bốn defect thực tế đã xác minh trên Sforum: tìm kiếm 300 ký tự không kiểm soát `maxlength` làm văng sang trang HTTP 403 `"Website đang bảo trì"` (`DEF-SF-001`), tự xóa ký tự đặc biệt `#`, `+`, `_` (`DEF-SF-002`), lỗi cấu hình CORS chặn `api.sforum.vn/graphql/query` và font `cdn-static.sforum.vn` làm treo khung xám skeleton toàn bộ thanh menu trái, banner, `Góc Chọn & Mua` và làm rỗng mục `TIN TỨC MỚI NHẤT` (`DEF-SF-003`), và toàn bộ 8/8 trang Chủ đề hot (`#Black Friday`, `#ĐTCL mùa 19`, `#GTA 6`, `#Xiaomi 18 Pro Max`…) báo `"Không có bài viết nào."` + `<h1>` rỗng dù ngay phía trên có bài `NỔI BẬT NHẤT` (`DEF-SF-004`).

**Ngoại lệ:** thanh menu trên Sforum đã thay đổi cấu trúc (không còn mục top-level `Tin công nghệ`, thay bằng danh mục `Đánh giá` và `Thủ thuật`); trên trang chủ có thẻ hashtag `#Black Friday` dùng `<h3>` nên cần phân biệt với bài viết thực; banner cookie xuất hiện trễ ở góc dưới trái.

**Độ phủ:** **25 ID (`SF-001`..`SF-025`)** tương ứng **25 khai báo test** trong `Sforum/Sforum.spec.cjs`, phủ đủ 8 nhóm kỹ thuật kiểm thử.

## 3. Hệ thống cửa hàng (Store Locator — ST)

**Mục đích:** giúp khách hàng tra cứu danh sách cửa hàng CellphoneS toàn quốc, lọc theo Tỉnh/Thành phố và Quận/Huyện, tìm vị trí gần nhất, xem giờ mở cửa, gọi điện trực tiếp (`tel:`), xem vị trí trên bản đồ Map4D và mở chỉ đường trên Google Maps. URL cơ sở: `https://cellphones.com.vn/dia-chi-cua-hang`.

**Luồng chính:** mở trang `/dia-chi-cua-hang` → đối chiếu tổng số cửa hàng toàn quốc và trạng thái bản đồ Map4D → lọc theo Tỉnh/Thành phố (`Hồ Chí Minh`, `Hà Nội`, `Đà Nẵng`, `Cần Thơ`) → lọc tiếp theo Quận/Huyện (`Quận 1`) → đổi sang tỉnh khác để kiểm tra reset quận và chọn lại mặc định `Chọn tỉnh/thành phố` → kiểm tra thông tin cửa hàng (địa chỉ, giờ mở cửa, `tel:`, Google Maps `daddr`) → thử tìm kiếm ở ô vị trí và kiểm tra `F5`, `Back`, đổi tỉnh nhanh liên tiếp, đa tab, mobile.

| Thành phần | Input / điều kiện | Output quan sát |
|---|---|---|
| Danh sách & Bản đồ | Mở `/dia-chi-cua-hang` | Tải `>50` tỉnh/thành, hiển thị tổng số cửa hàng toàn quốc khớp số thẻ `.boxMap-store`, bản đồ Map4D hiển thị `canvas`/`iframe` và tắt spinner `.lds-ring` |
| Bộ lọc Tỉnh / Quận | `Hồ Chí Minh`, `Hồ Chí Minh` + `Quận 1`, đổi sang `Hà Nội`, `Đà Nẵng`, `Cần Thơ`, chọn lại mặc định | Dòng `.boxMap-store-count` cập nhật đúng khu vực; đổi tỉnh tự reset dropdown quận về `'0'`; chọn lại mặc định khôi phục toàn bộ danh sách |
| Thông tin & Liên kết | Thẻ `.boxMap-store` bán lẻ | Hiển thị địa chỉ `CellphoneS`, giờ mở cửa định dạng `XhXX`, số điện thoại `0XXXXXXXXX` khớp `a[href^="tel:"]` và nút `Xem đường đi` trỏ `www.google.com/maps?daddr=...` |
| Ô tìm kiếm vị trí | `'zzzzqqq999'`, `'Nguyễn Huệ'`, `'<b>test</b>'`, `'     '`, `'@#$%^&*()[]{}'`, `'a'`, 255 ký tự `'a'` | Không render HTML (an toàn XSS), không crash/HTTP 500; kiểm tra khả năng lọc thực tế của ô tìm kiếm |
| Trạng thái, Ngoại lệ & Mobile | `F5` sau khi lọc `HCM/Quận 1`, đi `/` rồi `Back`, đổi nhanh 3 tỉnh, 2 tab độc lập, `pageerror`, viewport `390×844` | `Back`, đổi nhanh 3 tỉnh, 2 tab và mobile hoạt động ổn định; ghi nhận hành vi mất bộ lọc khi `F5` và lỗi JS runtime khi tải trang |

**Quy tắc và cơ sở kiểm thử:**

- Tổng số cửa hàng toàn quốc và từng khu vực có thể thay đổi khi CellphoneS mở rộng/đóng cửa hàng; luôn đối chiếu động giữa số đếm ở `.boxMap-store-count` và số phần tử `.boxMap-store` thực tế.
- Mọi bản ghi hiển thị trong danh sách cửa hàng bán lẻ phải có đủ thông tin tối thiểu để khách đến mua hoặc liên hệ (địa chỉ hợp lệ, giờ mở cửa, `tel:` đúng định dạng, liên kết Google Maps) và không trùng lặp hoàn toàn địa chỉ.
- Bốn defect thực tế đã xác minh trên Store Locator: danh sách bán lẻ lẫn 3 kho nội bộ toàn quốc (`CellphoneS Kho tổng Hà Nội`, `CellphoneS Kho giao hàng Online` tại Hà Nội và `CellphoneS Kho tổng Hồ Chí Minh` tại TP.HCM) thiếu SĐT `tel:` và link Google Maps (`DEF-ST-001`), ô tìm kiếm vị trí không lọc danh sách cửa hàng khi nhập từ khóa + Enter (`DEF-ST-002`), bộ lọc Tỉnh/Quận không đồng bộ URL nên mất sạch khi `F5` (`DEF-ST-003`), và 183/183 liên kết `"Xem đường đi"` Google Maps toàn quốc (kể cả Hà Nội, Đà Nẵng) hardcode tọa độ xuất phát tại Quận 1 TP.HCM (`saddr=10.7914334,106.687859`) cùng 36/183 link bị cắt cụt địa chỉ đích `daddr` (`DEF-ST-004`).

**Ngoại lệ:** thời gian nạp dữ liệu tỉnh/quận và bản đồ Map4D phụ thuộc kết nối mạng; một số cửa hàng tại tỉnh có thể chứa kho nội bộ; cần dừng ngay nếu gặp HTTP 403/CAPTCHA.

**Độ phủ:** **25 ID (`ST-001`..`ST-025`)** tương ứng **25 khai báo test** trong `Store Locator/StoreLocator.spec.cjs`, phủ đủ các nhóm chức năng, dữ liệu, validation, biên, trạng thái, ngoại lệ và responsive.

## Traceability và điểm cần hoàn thiện

- Toàn bộ Test Scenarios (`TestDesign`), điều kiện đầu vào (`Preconditions`, `Test Data / Input`), các bước (`Test procedure`), `Expected Result`, `Actual Result`, `Evidence` và cột `Automation` của cả **86 Test Case ID (PC 36 / SF 25 / ST 25)** được quản lý tập trung trong workbook chính [Group15_23130216_QuachHongNhan.xlsx](Group15_23130216_QuachHongNhan.xlsx) theo đúng mẫu 7 sheet, 14 cột A–N của nhóm; không tạo bảng test case Markdown trùng lặp.
- Cả **12 defect thực tế** đều được liên kết hai chiều tới Test Case ID trong [23130216_QuachHongNhan_Defects.xlsx](23130216_QuachHongNhan_Defects.xlsx) (đúng mẫu 7 cột, 2 dòng/defect) và [DefectAnalysis.md](DefectAnalysis.md).
- Về phạm vi chức năng nhóm: `Store Locator` hiện có trùng tên chức năng với thành viên Lê Quang Huy trên nhánh `main`; trong phạm vi cá nhân, bộ kịch bản vẫn giữ đủ 3 chức năng từ ASM8 theo quyết định đã thống nhất và cần nhóm lưu ý khi tổng hợp báo cáo cấp nhóm.
- Tài liệu phân tích cá nhân này đã được đồng bộ trực tiếp ngày 04/12/2026 lên bộ tài liệu trực tuyến dùng chung của Group 15 (sheet `Function Analysis`, `TestDesign`, `PC_23130216`, `SF_23130216`, `ST_23130216` trên `Group15_FunctionAnalysis_TestDesign_TestCases.xlsm` và sheet `23130216_QuachHongNhan` trên `Group15_Defects.xlsm`).

## Cấu trúc theo main ngày 02/12/2026

Script cá nhân đã tổ chức đúng theo cấu trúc nhánh `main` gồm `Build PC/BuildPC.spec.mjs`, `Sforum/Sforum.spec.cjs` và `Store Locator/StoreLocator.spec.cjs` trong `Automation Testing Project - Group 15/23130216_QuachHongNhan`, kèm cấu hình Playwright, Page Object (`pages/`), helper chung (`support/`), dữ liệu (`test-data/`) và kịch bản demo bảo vệ (`defects/reproduce-defect.cjs`). Báo cáo/Excel/HTML nằm trong `Test Report - Group 15/23130216_QuachHongNhan`; ảnh và log minh chứng nằm trong `Envidence - Group15/23130216_QuachHongNhan`, chia đúng theo từng chức năng và `Integration/`.
