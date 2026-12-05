# Defect Analysis — Trịnh Quang Thông, 22130275

## Phạm vi và số lượng

Có10 bản ghi có bằng chứng: PD4, CP3, RV3. Chưa có xác nhận duyệt của nhóm/giảng viên/chủ website. Không phải tổng defect cả nhóm. Workbook cùng thư mục và tab Trịnh Quang Thông trên bảng online đã chuyển sang đúng 7 cột của mẫu AB-SD_Defect_Sample.xls ngày 14/11/2026. Mỗi defect gồm dòng tiêu đề và dòng chi tiết; link ảnh/log nằm trong Actual Result. Cột Testcase ID đã đối chiếu và điền case liên quan cho cả10 defect từ workbook test case chính. Đây là liên kết chức năng liên quan, không khẳng định Procedure gốc đã bao phủ toàn bộ bước tái hiện bổ sung: PD_002 đổi màu trong lịch sử; PD_003, CP_002, RV_001 dùng bàn phím; PD_004 lặp chuỗi đổi màu; CP_003 có slug lỗi; RV_002 bổ sung dữ liệu Unicode; RV_003 đổi lọc trong khi tải thêm. Không tạo ID mới, không đổi Result của test case. Đây là chuyển mẫu và bổ sung liên kết từ nội dung đã có, không chạy lại kiểm thử và không thay đổi kết luận lỗi.

- Severity: Medium 10.
- Priority: P3 4, P2 6.
- Đây là phân loại QA đề xuất, không suy tất cả lỗi cùng nguyên nhân chỉ vì cùng severity.

## Phân loại hành vi và minh chứng

Cập nhật liên kết Testcase ID ngày14/11/2026: bảng online đã ghi và đọc lại đủ10 dòng. File Excel chính cùng thư mục đã đồng bộ sau khi người dùng đóng workbook; đã kiểm tra nội dung chỉ đổi tại cột G, giữ nguyên định dạng, độ rộng cột và chiều cao dòng.

| ID | Nhóm lỗi | Ảnh chính | Log |
|---|---|---|---|
| DEF-PD-001 | Functional / State | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_001) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_001) |
| DEF-CP-001 | Integration / State | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Comparison/defects/G15_22130275_CP_001) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Comparison/defects/G15_22130275_CP_001) |
| DEF-PD-002 | State / Data consistency | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_002) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_002) |
| DEF-PD-003 | Functional / Keyboard focus | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_003) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_003) |
| DEF-CP-002 | Functional / Keyboard accessibility | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Comparison/defects/G15_22130275_CP_002) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Comparison/defects/G15_22130275_CP_002) |
| DEF-RV-001 | Functional / Keyboard accessibility | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/defects/G15_22130275_RV_001) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/defects/G15_22130275_RV_001) |
| DEF-PD-004 | State / Gallery data | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_004) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/defects/G15_22130275_PD_004) |
| DEF-CP-003 | Exception handling / Integration | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Comparison/defects/G15_22130275_CP_003) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Comparison/defects/G15_22130275_CP_003) |
| DEF-RV-002 | Input validation / Boundary | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/defects/G15_22130275_RV_002) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/defects/G15_22130275_RV_002) |
| DEF-RV-003 | State / Pagination | [Ảnh](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/defects/G15_22130275_RV_003) | [JSON](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/defects/G15_22130275_RV_003) |

Nhóm lỗi chỉ phân loại theo hành vi. CP_002/RV_001 cần nhóm rà component/fix chung trước tổng hợp; chưa khẳng định root cause khác nhau. PD_005 cắt thông số Pro không tính vào10 vì mức ảnh hưởng chưa đủ rõ; lịch sử giữ ngoài repo, không suy site đã sửa hoặc developer Rejected.

## Năm lỗi tiêu biểu

| Defect | Bằng chứng / ảnh hưởng | Giả thuyết cần kiểm tra ở source | Suggested Fix | Rủi ro còn lại |
|---|---|---|---|---|
| PD_002: Back về URL Xanh nhưng UI Đen | Ba lượt đối chứng sạch; Reload cùng URL khôi phục Xanh. Người dùng có thể hiểu sai biến thể/giá; chưa kiểm tra đơn hàng sai SKU | Đồng bộ state khi lịch sử route thay đổi có thể chưa cập nhật đủ; chưa có source CellphoneS để kết luận | Đồng bộ biến thể từ route ở Back/Forward, cập nhật chọn/ảnh/giá như khi tải trực tiếp; thêm regression test | Dữ liệu giá động; không khẳng định server nhận sai SKU |
| CP_001: sản phẩm xóa xuất hiện lại | Xóa Pro trong bảng còn1; khay PDP vẫn2 và mở lại có Pro | Có thể hai nguồn state chưa đồng bộ; không khẳng định dùng storage cụ thể | Dùng một nguồn danh sách hoặc phát sự kiện đồng bộ khi xóa; kiểm tra khay/bảng/URL sau mở lại | Cần xác nhận chính sách danh sách dùng chung khi nhóm triage |
| PD_003: focus thoát modal | Modal đang mở nhưng Tab/Enter kích hoạt512GB ở nền, đổi route | Modal có thể thiếu focus containment và inert nền | Đưa focus vào modal, giữ Tab trong modal, khóa tương tác nền, trả focus sau đóng | W3C là cơ sở chất lượng, chưa phải cam kết chứng nhận của site |
| RV_002: 5 ký tự hiển thị vượt tối thiểu15 | Emoji ghép đủ15 UTF-16 được API200/isError=false/OK; đối chứng5 grapheme khác bị chặn | Có thể đếm UTF-16 thay vì ký tự hiển thị; không khẳng định code backend | Thống nhất đơn vị đếm UX/frontend/backend; dùng Unicode-aware segmentation khi quy tắc là ký tự hiển thị; thêm boundary/emoji tests | Đặc tả đơn vị đếm chưa được bên sản phẩm duyệt; chưa xác minh review công khai/xóa |
| RV_003: đổi lọc khi tải thêm bỏ sót trang | Một lượt13/18, thiếu vị trí6–10, nút còn nhưng không tăng; Reload đủ18. Một lượt khác không lỗi | Có thể response cũ/state trang không reset cùng bộ lọc; chưa xác định root cause | Gắn response với bộ lọc/request hiện hành, bỏ response cũ, reset page/list/hasMore nhất quán; test thứ tự response khác nhau | Sometimes:1/2 lượt hoàn tất,1 lượt khác dừng; không ghi Always;18/13 chỉ snapshot |

## Quyền truy cập, chất lượng và bảo vệ

- Kiểm tra lại ngày16/11/2026: acceptance `PRODUCT_DETAIL_GALLERY_Open_01` vẫn Failed, nút X hộp video visible sau Escape đến hết8s; đã chụp trước cleanup rồi đóng video. [Báo cáo mới](Product%20Detail/runs/verified-final-20261116084649-14279/report/index.html). Đây là đối chứng mới cho PD_001, không phải defect mới; các defect khác không được suy là đã chạy lại.

- [Bảng online hiện tại](https://docs.google.com/spreadsheets/d/1raN93Q8VS51ekrUidXBCDqCdNf7R1-McFFS72GFmVjQ/edit). Tên final `Group15_Defects` cần nhóm thống nhất; chưa tự đổi tài liệu chung.
- [59 ảnh/log trên Drive](https://drive.google.com/drive/folders/1S9sNCrVr3dX9A0dfcvFtcAlZgGb9ik7u). Đã đọc lại59 file sau upload; lần kiểm tra quyền gần nhất chỉ owner. Cần cấp quyền nhóm/giảng viên.
- Giữ đủ lượt lỗi, lượt không tái hiện và tiền đề lỗi trong log; không chỉ chọn ảnh lỗi rồi bỏ đối chứng. Ảnh/log hiện trong repo là phần được dùng để báo cáo, bản thô khảo sát lưu ngoài repo.
- Có các request gửi QA thật trong giai đoạn tìm lỗi được người dùng cho phép; chưa xác minh đã duyệt công khai hay dọn bản ghi. Không chạy lại gửi tự động trong suite final.
- Chọn PD_001 làm demo an toàn đầu tiên: chỉ mở ảnh/nhấn Escape/đóng video, không cần login/giỏ. Đã chạy script `defects/reproduce-gallery.cjs` qua `npm run demo:defect` ngày16/11/2026, kết quả **REPRODUCED**, exit code0; JSON gốc ghi trước mở ảnh không có video, sau Escape có video, rồi cleanup bằng X. [Demo và3 ảnh](Product%20Detail/runs/verified-demo-gallery-1794800333488/report/index.html), [JSON quan sát](Product%20Detail/runs/verified-demo-gallery-1794800333488/attempt-gallery-1794800333488.json). Acceptance `PRODUCT_DETAIL_GALLERY_Open_01` vẫn Failed, không đổi thành Passed; demo này không làm tăng số defect.

## Demo chính khi bảo vệ — DEF-CP-001 (05/12/2026)

Demo hiện tại dùng DEF-CP-001: thêm iPhone17 và Pro vào khay, mở bảng rồi xóa Pro, quay lại PDP và mở bảng lại. Expected là khay/bảng giữ danh sách đã xóa; biểu hiện đã kiểm tra lại là khay vẫn có2 sản phẩm và Pro xuất hiện lại trong bảng. Đây là kiểm tra tình trạng hiện tại của một defect đã có, không thêm defect mới và không cộng vào số acceptance Passed.

Minh chứng lượt kiểm tra05/12/2026: [JSON](<../../Envidence - Group15/22130275_TrinhQuangThong/Product Comparison/defects/G15_22130275_CP_001/demo-20261205/observation.json>) và bốn ảnh cùng thư mục. Kết quả `REPRODUCED`; bảng sau xóa còn1 sản phẩm, sau mở lại có2, cleanup qua UI đã hoàn tất.

Chạy `npm run demo:defect` trong thư mục script cá nhân. Mã nguồn nằm ở `defects/reproduce-compare.cjs`; ảnh và `observation.json` sinh tại `Envidence - Group15/22130275_TrinhQuangThong/Product Comparison/defect-demo/`. Script chỉ dùng UI, không cần đăng nhập/giỏ và dọn danh sách so sánh sau kiểm tra. Nếu website thay đổi phải đọc đúng `REPRODUCED`, `NOT_REPRODUCED` hoặc `ERROR` của lượt hiện tại.

Demo Escape lịch sử giữ ở `npm run demo:gallery`. Lượt05/12/2026 không tái hiện video xuất hiện sau Escape; các kết quả và ảnh ngày07–16/11 vẫn là bằng chứng tại thời điểm ghi nhận, không suy website còn cùng biểu hiện.

## Các bước demo PD_001 lịch sử

1. Giải thích tiền đề: context khách sạch, mở đúng ảnh tĩnh JPG, chưa chọn Video.
2. Nêu Expected: Escape đóng ảnh và trả về trang; không tự mở video.
3. Chạy `npm run demo:gallery` trong thư mục script cá nhân; chỉ thao tác UI, không cần tài khoản hoặc mua hàng.
4. Đối chiếu3 ảnh và JSON: trước mở ảnh không có video, sau Escape video xuất hiện; đóng X cleanup.
5. Giải thích `REPRODUCED` là xác nhận biểu hiện defect, còn acceptance vẫn Failed. Nếu buổi bảo vệ không tái hiện, báo đúng quan sát/lỗi setup và dùng bằng chứng lịch sử để đối chiếu; không sửa assertion để ép tái hiện.
- Khi bảo vệ: giải thích tiền đề, Expected, Actual, ảnh/log và mức ảnh hưởng; nếu không còn tái hiện phải ghi nhận thay đổi, không tạo bằng chứng giả.


## Cấu trúc theo main ngày01/12/2026

Script đã chia thành Product Detail/ProductDetail.spec.js, Product Comparison/ProductComparison.spec.js và Product Review/ProductReview.spec.js trong thư mục thành viên của Automation Testing Project - Group 15. Cấu hình và helper ở cùng thư mục thành viên. Báo cáo/Excel ở Test Report - Group 15; ảnh/log ở Envidence - Group15, chia theo chức năng. Các lượt hỗn hợp ở Integration để không nhân bản JSON hoặc cộng nhầm kết quả. Đây là thay đổi tổ chức, không phải lượt chạy website mới.

## Quy ước Defect ID

Từ ngày 04/12/2026, mã hiển thị dùng DEF-PD-nnn, DEF-CP-nnn và DEF-RV-nnn theo mẫu DEF-module-số của nhóm. MSSV và người phát hiện nằm trong thông tin thành viên. Tên thư mục minh chứng và log gốc giữ định danh lịch sử để bảo toàn đường dẫn, dấu thời gian và nội dung đã ghi nhận. Đối chiếu theo module và số thứ tự, không tính các tên lịch sử thành defect mới.
