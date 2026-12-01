# Function Analysis — Trịnh Quang Thông, 22130275, Group15

Phạm vi: ba chức năng PD/CP/RV của CellphoneS. Tổng hợp từ workbook chính, source đã có và minh chứng ngày 30/10–08/11/2026. Ngày tổ chức lại: 14/11/2026; không phải ngày chạy test mới. Quy tắc dưới đây phân biệt hành vi đã quan sát với yêu cầu chất lượng đề xuất, không coi mọi hành vi website là đúng nghiệp vụ.

## 1. Trang chi tiết sản phẩm (PD)

**Mục đích:** cung cấp thông tin sản phẩm, hỗ trợ chọn biến thể, xem ảnh/thông số và chuyển sang giỏ. URL cơ sở: https://cellphones.com.vn/iphone-17-256gb.html.

**Luồng chính:** mở trang → xem tên/giá/ảnh → chọn 256GB hoặc 512GB → chọn màu → xem thư viện ảnh/thông số → tùy chọn thêm giỏ hoặc mở trang giỏ bằng nút mua. Kiểm thử dừng trước giao hàng, đặt hàng và thanh toán.

| Thành phần | Input / điều kiện | Output quan sát |
|---|---|---|
| Truy cập | URL hợp lệ, URL không tồn tại | Trang đúng sản phẩm hoặc nội dung lỗi thực tế |
| Dung lượng | 256GB, 512GB; click hoặc mở trực tiếp URL | URL, tên, lựa chọn dung lượng và thông số tương ứng |
| Màu | Xanh Lá Xô Thơm, Đen, Trắng, Xanh Lam Khói, Tím Oải Hương | Dấu chọn, product_id/URL, ảnh và giá theo biến thể |
| Thư viện | Ảnh thu nhỏ, Next/Previous, ảnh lớn, Escape, X | Pane ảnh, chỉ báo x/y, trạng thái ảnh lớn/video |
| Thông số | Xem tất cả, nhóm thông số | Modal/nhóm thông số, giá trị sản phẩm hiện hành |
| Giỏ/mua | Nút thêm giỏ hoặc nút mua hiện trên trang; phiên đủ điều kiện | Phản hồi, trang giỏ và đúng sản phẩm; cleanup khôi phục trạng thái |

**Quy tắc và cơ sở kiểm thử:**

- Giá/tồn kho/khuyến mãi là dữ liệu động; không yêu cầu một mức giá hay số ảnh cố định.
- Giá bán phải hiện hợp lệ. Chỉ đối chiếu giá gốc lớn hơn giá bán khi thực tế có phần tử giá gốc gạch ngang; không bắt buộc luôn có giá gốc hoặc nhãn % giảm.
- Khối Khuyến mãi đi kèm được kiểm tra hiện diện theo case, không cố định nội dung ưu đãi.
- Chọn biến thể phải nhất quán giữa trạng thái UI và URL; kiểm tra trạng thái sau reload, Back/Forward, viewport 390×844.
- Hành vi giữ màu khi đổi dung lượng phải đối chiếu case và dữ liệu thực, không suy mọi SKU đều giữ được cùng màu.
- Lỗi Escape để lại video, Back giữ biến thể sai, focus thoát modal và ảnh lặp là các defect riêng đã ghi nhận; không đổi Expected để chấp nhận các lỗi này.

**Ngoại lệ:** URL lỗi; dữ liệu khu vực còn Đang tải; cookie/quảng cáo; ảnh tải chậm; HTTP403/CAPTCHA; biến thể không đủ tiền đề. Payload script không được mở trong suite vì lịch sử 403. Không tuyên bố đã kiểm tra biến thể hết hàng khi không có dữ liệu thật.

**Độ phủ:** 28 ID PRODUCT_DETAIL_* trong workbook; gồm hiển thị, lựa chọn, điều hướng, ngoại lệ URL, state và responsive. Hai case giỏ/mua chỉ chạy khi bật điều kiện, một case payload chủ động skip.

## 2. So sánh sản phẩm (CP)

**Mục đích:** quản lý danh sách sản phẩm so sánh và đối chiếu thông số cạnh nhau.

**Luồng chính:** thêm từ PDP hoặc mở bảng bằng URL → mở hộp chọn → tìm tên → chọn sản phẩm → xem các cột → xóa một/xóa tất cả → kiểm tra danh sách khi mở lại/reload/tab mới. Khay so sánh không phải giỏ hàng.

| Thành phần | Input / điều kiện | Output quan sát |
|---|---|---|
| Danh sách | 0/1/2/3 sản phẩm; thử vượt giới hạn theo case | Số ô/cột, trạng thái điều khiển và phản hồi thực tế |
| Tìm sản phẩm | Tên hợp lệ, từ khóa không có kết quả, ký tự đặc biệt theo case | Kết quả phù hợp hoặc trạng thái rỗng; nội dung được hiển thị an toàn |
| Thêm/xóa | Cùng/khác hãng, khác loại, thêm trùng, xóa một/tất cả | Danh sách và bảng thông số tương ứng |
| State | URL danh sách, reload, tab mới, quay lại khay PDP | Tính nhất quán dữ liệu và đường dẫn |
| Hiển thị | Desktop và viewport nhỏ | Cột sản phẩm/thông số, điều khiển còn dùng được |

**Quy tắc và cơ sở kiểm thử:**

- Giới hạn/dữ liệu biên phải lấy từ case đã xác minh; không gõ một thông báo lỗi do suy đoán. Bộ case hiện xét danh sách đến ba sản phẩm và nhánh thêm vượt giới hạn.
- Bảng phải thể hiện đúng các sản phẩm đang chọn; không gán thông số hãng/loại khác sang cột sai.
- Xóa từ bảng không được làm sản phẩm tự xuất hiện lại khi mở bằng khay cùng phiên mà chưa thêm lại (CP_001).
- Ô thêm cần có đường sử dụng bằng bàn phím hoặc đường tương đương; đây là tiêu chí khả năng sử dụng, chưa phải cam kết chứng nhận WCAG của website.
- URL chứa slug không tồn tại cần xử lý rõ ràng; không để thao tác tìm/thêm hợp lệ bị hỏng như CP_003. Không dùng payload script.

**Ngoại lệ:** bộ lọc/hộp tìm tải động; từ khóa rỗng/không khớp; danh sách trùng; slug lỗi; dữ liệu khác loại; popup và chặn website. Giữ control case cùng sản phẩm/từ khóa để loại trừ dữ liệu không tồn tại.

**Độ phủ:** 25 ID PRODUCT_COMPARE_* trong workbook và script. Mỗi case tự chuẩn bị danh sách và dọn khay khi thao tác có thay đổi.

## 3. Đánh giá sản phẩm (RV)

**Mục đích:** xem tổng hợp/chi tiết đánh giá, lọc danh sách và nhập nội dung đánh giá khi có phiên tài khoản phù hợp.

**Luồng công khai:** mở PDP → xem điểm/số lượng/thống kê sao → lọc theo sao/hình ảnh/đã mua → xóa lọc → mở trang tất cả đánh giá → tải thêm.

**Luồng form:** người dùng đăng nhập thủ công trong Chrome kiểm thử → mở Viết đánh giá → xem/chọn sao → nhập/xóa nội dung → quan sát trạng thái trước gửi. Bộ acceptance không gửi review thật. Các lần gửi QA để xác minh defect đã được cho phép riêng và được ghi rõ trong bằng chứng, không tự động lặp lại.

| Thành phần | Input / điều kiện | Output quan sát |
|---|---|---|
| Tổng hợp | Dữ liệu đánh giá hiện tại | Điểm trung bình, tổng, thống kê theo sao |
| Bộ lọc | Tất cả, 1–5 sao, Có hình ảnh, Đã mua hàng | Active filter và các mục/trạng thái rỗng đúng tiền đề |
| Tải thêm | Danh sách nhiều trang, đổi bộ lọc trong quá trình tải | Tập mục không thiếu/trùng; trạng thái nút tải phản ánh dữ liệu |
| Form | Có/không phiên đăng nhập, chọn/đổi sao | Form hoặc yêu cầu đăng nhập thực tế; sao đang chọn |
| Nội dung | Rỗng, ký tự thường, Unicode/emoji, chuỗi đặc biệt, nội dung dài, dấu cách | Giá trị/điều khiển form; phản hồi validation chỉ khi có bằng chứng gửi |

**Quy tắc và cơ sở kiểm thử:**

- Số đánh giá/điểm và các nhánh rỗng phụ thuộc dữ liệu online. Case rỗng chỉ chạy khi tiền đề dữ liệu đúng; không sửa assertion để ép Pass.
- UI đã quan sát hướng dẫn tối thiểu 15 kí tự. Đối chứng ASCII14/dấu cách và Unicode thuộc khảo sát defect; chưa có đặc tả chính thức về mọi đơn vị đếm hoặc độ dài tối đa.
- 1000 ký tự là dữ liệu thử, chưa phải giới hạn tối đa được xác nhận. Nhập được vào textarea không chứng minh server chấp nhận, đã đăng bài hoặc không có stored XSS.
- RV_002 có bằng chứng API chấp nhận chuỗi chỉ 5 grapheme; không suy đã xuất bản review hoặc đã dọn bản ghi QA.
- RV_003 phải ghi tần suất thực: một lượt lỗi trong hai lượt đối chứng hoàn tất, một lượt khác dừng; không ghi Always.
- Không lưu mật khẩu/cookie/storageState; không tự vượt đăng nhập, CAPTCHA hoặc HTTP403.

**Độ phủ:** 30 ID PRODUCT_REVIEW_* trong workbook; 15 case công khai, 12 case form có điều kiện và 3 validation còn giới hạn bằng chứng/đặc tả. Nhánh khách mới `PRODUCT_REVIEW_AUTH_Open_01` kiểm tra bấm Viết đánh giá hiện yêu cầu Smember, form review vẫn ẩn và đóng được popup; hai lượt16/11 Passed. Chỉ kết luận chặn luồng UI, chưa kiểm tra phân quyền API/backend. Đã đối chiếu log ASM9 cho ASCII14 và U+0020×15; giới hạn tối đa vẫn chưa xác minh, không suy từ1000 ký tự ở ô nhập sang server.

## Traceability và điểm cần hoàn thiện

- Test Scenarios/TestDesign, steps, input đang lồng trong Procedure và Expected nằm trong workbook chính; không tạo một bản test case Markdown trùng lặp.
- Workbook chính có cột riêng Related Function, Preconditions, Test Data / Input, Actual Result, Evidence và Automation. Sau bổ sung nhánh khách16/11:83 ID (PD28/CP25/RV30), TestDesign có tiêu chí tương ứng. Case khách có hai lượt Playwright thật; các case khác giữ nguồn/ngày riêng ở Actual/Evidence, không suy83 case thuộc cùng một run.
- Function Analysis này là bản cá nhân chuẩn bị; cần cập nhật trực tiếp vào tài liệu online chung theo đề final khi nhóm mở giai đoạn đó.
- Ngày16/11 đã có lượt Playwright runner14 account liên tục đạt14 Passed trên chính tab đã đăng nhập; không chuyển/copy dữ liệu xác thực sang tab mới. Hai thao tác giỏ được hoàn tác bằng giảm đúng một đơn vị và đối chiếu toàn snapshot số lượng/checkbox. Không gửi review hoặc đặt hàng/thanh toán; số Passed của workbook vẫn phân biệt từng nguồn/ngày, không coi82 case là cùng một lượt.


## Cấu trúc theo main ngày01/12/2026

Script đã chia thành Product Detail/ProductDetail.spec.js, Product Comparison/ProductComparison.spec.js và Product Review/ProductReview.spec.js trong thư mục thành viên của Automation Testing Project - Group 15. Cấu hình và helper ở cùng thư mục thành viên. Báo cáo/Excel ở Test Report - Group 15; ảnh/log ở Envidence - Group15, chia theo chức năng. Các lượt hỗn hợp ở Integration để không nhân bản JSON hoặc cộng nhầm kết quả. Đây là thay đổi tổ chức, không phải lượt chạy website mới.
