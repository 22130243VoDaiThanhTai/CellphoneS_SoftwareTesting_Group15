# Test Execution Report — Trịnh Quang Thông, 22130275

## Chạy lại 20 case sau khi cập nhật giao diện — 05/12/2026

Đã sửa helper và assertion theo DOM CellphoneS hiện tại, rồi chạy lại đúng20 case theo ba nhóm độc lập (không gộp thành một lượt suite): **19 Passed, 1 Failed, 0 Skipped**. Ảnh, trace và log mới nằm trong từng thư mục `Integration/runs` theo Run ID.

| Run ID | Phạm vi | Passed | Failed | Báo cáo |
|---|---|---:|---:|---|
| `final-20261205000156-55872` | Compare: thêm từ PDP, giới hạn ba sản phẩm, mở lại không trùng | 3 | 0 | [HTML](Integration/runs/final-20261205000156-55872/report/index.html) |
| `final-20261205000300-56169` | PDP: chọn màu xanh lá và khuyến mãi đi kèm | 2 | 0 | [HTML](Integration/runs/final-20261205000300-56169/report/index.html) |
| `final-20261205000329-56450` | Review: khách chưa đăng nhập, summary, lọc và mở danh sách | 14 | 1 | [HTML](Integration/runs/final-20261205000329-56450/report/index.html) |

**Failed còn lại — `PRODUCT_REVIEW_AUTH_Open_01`:** popup Smember hiện thông báo yêu cầu đăng nhập và không hiện trường nhập review; tuy nhiên giao diện hiện tại không có link “Đăng ký” với href `https://smember.com.vn/` như Expected trong workbook (hiện là nút/luồng giao diện khác). Giữ Failed vì chưa đáp ứng Expected; không gửi review. Ảnh popup được đính kèm trong HTML report và thư mục `screenshots` của Run ID trên.

Các sửa đổi khác thay selector cũ bằng DOM đang dùng: header vùng giá, gallery ảnh màu (alt mới là mô tả sản phẩm chung, nên xác minh cả URL ảnh `sage` và màu đã chọn), khu vực khuyến mãi, review lazy-load và thanh compare cố định. Không đổi Expected để làm xanh case. Hai lần chạy thử trước khi cập nhật cuối được giữ trong thư mục runs riêng, không tính vào thống kê cuối này.

Cập nhật ngày **16/11/2026**; có baseline ngày14/11 và kiểm tra lại các case Failed ngày16/11, ba chức năng cá nhân PD/CP/RV trên CellphoneS online. Không phải lượt chạy toàn nhóm. Không cộng các lượt hoặc kết quả thủ công thành một run.

## Bổ sung nhánh khách và chạy demo defect ngày16/11

- **Case mới `PRODUCT_REVIEW_AUTH_Open_01`**: hai lượt khách sạch, chưa đăng nhập, đều Passed. Bấm Viết đánh giá hiện popup Smember với “Vui lòng đăng nhập tài khoản Smember để đánh giá.”; form review vẫn hidden, các href Đăng ký/Đăng nhập là `https://smember.com.vn/`; bấm X đóng popup. Không đăng nhập, không gửi form và không suy kiểm soát API/backend từ luồng UI này.
- Lượt1 `final-20261116103939-27368`:1 Passed, khoảng10,1s; [HTML](Product%20Review/runs/verified-final-20261116103939-27368/report/index.html). Lượt2 `final-20261116104143-28128`:1 Passed, khoảng10,3s; [HTML](Product%20Review/runs/verified-final-20261116104143-28128/report/index.html). Ảnh popup chụp trước khi đóng X, mỗi lượt có JSON/ảnh riêng; không cộng thành2 test case khác nhau.
- **Demo PD_001**: chạy lệnh `npm run demo:defect`, exit code0; quan sát gốc ghi `videoBefore=false`, `videoAfterEscape=true`, `reproduced=true` và đã đóng video bằng X. Có3 ảnh trước mở ảnh/ảnh lớn/sau Escape và [báo cáo demo](Product%20Detail/runs/verified-demo-gallery-1794800333488/report/index.html). Demo báo **REPRODUCED**, không phải acceptance Passed; `PRODUCT_DETAIL_GALLERY_Open_01` vẫn Failed. Không gửi form hoặc thao tác giỏ trong demo.
- Workbook tăng từ82 lên**83 case: PD28/CP25/RV30**. Kết quả mới nhất từng ID **81 Passed/1 Failed/1 Untested**; các case không chạy lại giữ nguồn/ngày lịch sử. Chưa có một lượt runner toàn bộ83 case và chưa có full-group suite.

## Kiểm tra lại 11 case Failed ngày16/11/2026

Đã chạy đủ11 ID từng Failed, theo nhóm nhỏ, không mở URL payload hoặc gửi đánh giá. Kết quả mới nhất của từng ID: **10 Passed, 1 Failed**; không phải một lượt suite82 case. Các bước sửa/rerun của Next có run ID riêng và được giữ nguyên bằng chứng, không xóa hai lượt Failed trước sửa.

| Run ID | Phạm vi | Passed | Failed | Thời gian | Báo cáo |
|---|---|---:|---:|---:|---|
| final-20261116084346-11951 | Mở trang, Next, nhóm thông số, mobile | 3 | 1 | 64,02s | [HTML](Product%20Detail/runs/verified-final-20261116084346-11951/report/index.html) |
| final-20261116084517-13677 | CP thêm thứ ba/giới hạn; RV điểm trải nghiệm/tất cả đánh giá | 4 | 0 | 71,04s | [HTML](Integration/runs/verified-final-20261116084517-13677/report/index.html) |
| final-20261116084649-14279 | Màu, ảnh thu nhỏ, Escape | 2 | 1 | 40,66s | [HTML](Product%20Detail/runs/verified-final-20261116084649-14279/report/index.html) |
| final-20261116084817-14615 | Next sau sửa lần đầu | 0 | 1 | 11,32s | [HTML](Product%20Detail/runs/verified-final-20261116084817-14615/report/index.html) |
| final-20261116084840-14901 | Next sau sửa selector desktop | 1 | 0 | 8,94s | [HTML](Product%20Detail/runs/verified-final-20261116084840-14901/report/index.html) |

### Phân loại sau kiểm tra lại

- **9 case đạt mà không cần sửa assertion:** INFO_Open_01, COLOR_Select_02, GALLERY_Select_01, SPECS_Switch_01, COMPAT_View_01 của PD; LIST_Add_04/LIST_Limit_01 của CP; SUMMARY_View_05/LIST_Open_01 của RV. Lỗi tải trang/modal/ảnh ngày14/11 không tái hiện ở các lượt này. Một lượt đạt chưa đủ để gọi là ổn định hoặc khẳng định nguyên nhân mạng/flaky.
- **1 case sai kỳ vọng/selector cũ:** PRODUCT_DETAIL_GALLERY_Navigate_01. DOM thật512GB hiện có Video → slide `#v2Gallery` Tính năng nổi bật, trong khi script cũ tìm ảnh spotlight có alt đuôi `- 1`. Lượt sửa đầu dùng text trùng giữa desktop/mobile gây strict-mode; đã thu hẹp vào `p.title.desktop` và kiểm tra riêng slide active, ảnh visible/đúng alt, thumbnail cùng nhãn. Lượt sau đạt, không bỏ assertion chuyển slide/hiển thị ảnh. Expected/Procedure/TestDesign được cập nhật đồng bộ theo DOM16/11. [DOM trước](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/runs/verified-final-20261116084840-14901/logs/gallery-dom/before.json), [DOM sau](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/runs/verified-final-20261116084840-14901/logs/gallery-dom/after.json), [ảnh sau Next](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/runs/verified-final-20261116084840-14901/screenshots/next-dom-after.png).
- **1 case lỗi website còn tái hiện:** PRODUCT_DETAIL_GALLERY_Open_01. Escape vẫn để lại hộp video với nút X visible đến hết8s; ảnh chụp trước cleanup có trong report, sau đó script đóng X. Giữ Failed và liên kết DEF-PD-001; không sửa Expected để hợp thức hóa lỗi.
- **RV còn Untested:** PRODUCT_REVIEW_CONTENT_Limit_01 vẫn thiếu đặc tả độ dài tối đa/phản hồi server; giữ nguyên Expected có CẦN XÁC MINH và Test date `-`, không coi1000 ký tự là biên trên.

### Lượt có đăng nhập

**Đã hoàn tất:** run `final-20261116093853-22357` chạy đủ14 case liên tục trên cùng tab gốc đã đăng nhập, **14 Passed/0 Failed/0 Skipped**, thời gian **55,25s**. Không cộng hai lượt riêng trước đó để tạo số14 của lượt này. [HTML](Integration/runs/verified-final-20261116093853-22357/report/index.html), [JSON](Integration/runs/verified-final-20261116093853-22357/report/execution-summary.json).

| Run ID | Phạm vi | Passed | Failed | Giây | Bằng chứng |
|---|---|---:|---:|---:|---|
| final-20261116093106-20607 | 12 case form, phiên có hiệu lực ở tab gốc nhưng helper mở tab mới | 0 | 12 | 164,77 | [HTML](Product%20Review/runs/verified-final-20261116093106-20607/report/index.html) |
| final-20261116093447-21633 | 12 case form sau sửa dùng chính target ID tab gốc | 12 | 0 | 40,11 | [HTML](Product%20Review/runs/verified-final-20261116093447-21633/report/index.html) |
| final-20261116093707-21976 | Thêm giỏ và Mua ngay, có hoàn tác | 2 | 0 | 23,71 | [HTML](Product%20Detail/runs/verified-final-20261116093707-21976/report/index.html) |
| final-20261116093853-22357 | 14 case account liên tục với source cuối | 14 | 0 | 55,25 | [HTML](Integration/runs/verified-final-20261116093853-22357/report/index.html) |

- Lỗi12 case ở lượt đầu là lỗi chuẩn bị tab: tab gốc có form mở, còn các tab mới hiện Đăng nhập/Smember. Không kết luận cơ chế lưu xác thực từ biểu hiện này, không đọc/copy cookie, token hay sessionStorage. Fixture đã nhận đúng context và tái sử dụng chính target ID tab gốc; không đóng tab trước khi hoàn thành.
- Đóng quảng cáo/cookie trước khi mở form; không giữ handler bấm lớp nằm dưới modal. Chờ nhãn tài khoản tải xong trước thao tác Viết đánh giá. Mỗi case về lại URL và tự chuẩn bị dữ liệu; chỉ dùng chung tiền đề phiên đăng nhập.
- 12 case form chỉ kiểm tra hiển thị, sao, nhập/xóa nội dung và thuộc tính tùy chọn ảnh. Không bấm GỬI ĐÁNH GIÁ, không upload tệp, không suy validation server từ thao tác nhập. Đã kiểm tra ô nội dung rỗng sau lượt cuối.
- Hai case giỏ đã đạt các assertion gốc về thông báo/counter hoặc URL, tab Mua ngay và đúng biến thể. Nút `.action .minus button.remove-item` được kiểm tra trên DOM thật là giảm1, không phải xóa cả dòng. Sau mỗi test đối chiếu lại toàn snapshot số lượng/checkbox. Kiểm tra cuối độc lập: vẫn3 dòng sản phẩm ban đầu, tổng4 đơn vị, Tím trở lại2, không còn Đen thêm thử và các checkbox giữ trạng thái ban đầu. Không đặt hàng/checkout/thanh toán.
- Workbook14 dòng account có nguồn runner16/11 thật thay cho bằng chứng helper06/11 làm kết quả mới nhất. Lịch sử vẫn ở Note/report; sau bổ sung case khách, Result toàn workbook **81 Passed/1 Failed/1 Untested trên83 case** gồm các case khác không chạy lại; không gọi đây là một run83 case.

#### Các lượt chuẩn bị trước khi sửa (giữ nguyên kết quả gốc)

Run `final-20261116084857-15160` nhận diện14 case, kết thúc với1 Failed ở fixture và13 chưa chạy. Người dùng đã đăng nhập đúng: snapshot cuối của chính runner có header tên tài khoản; form review vẫn hidden trong600s sau cookie handler. Đây là lỗi chuẩn bị phiên, chưa tới nghiệp vụ giỏ/form; không dùng kết quả setup này để đổi14 case workbook sang Failed.

Run `final-20261116091132-17712` thử tách2 case giỏ theo phiên khách, kết thúc2 Failed ở bước nhận diện giỏ trống trước khi thêm/bấm mua. UI hiện hiển thị cả câu “Giỏ hàng của bạn đang trống. Hãy chọn thêm sản phẩm để mua sắm nhé”, khác literal cũ. Khảo sát tiếp qua UI ở context khách riêng xác nhận bấm Thêm vào giỏ mở Smember, giỏ vẫn0; chưa có sản phẩm cần hoàn tác trong hai lượt runner này.

- [Báo cáo lỗi fixture14 case](Product%20Detail/runs/verified-final-20261116084857-15160/report/index.html).
- [Báo cáo2 case khách dừng ở tiền đề](Product%20Detail/runs/verified-final-20261116091132-17712/report/index.html).
- Các sửa lỗi chuẩn bị sau đó đã được kiểm chứng bằng lượt14 Passed ở đầu mục này. Các lượt lỗi setup vẫn giữ nguyên JSON/HTML; không đổi chúng thành Passed hồi tố.
- Hai case giỏ vẫn cần ALLOW_CART=1 và phiên phù hợp; dùng UI giỏ mới để hoàn tác đúng dữ liệu thử trước khi kết luận đạt. Không đặt hàng/thanh toán.

## Kết quả runner thực tế ngày 14/11/2026

| Run ID | Nhận diện | Passed | Failed/timeout | Skipped | Interrupted | Chưa chạy | Thời gian | Báo cáo |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| final-20261114094331-17023 | 68 | 54 | 10 | 4 | 0 | 0 | 1803.17s | [HTML](Integration/runs/verified-final-20261114094331-17023/report/index.html), [JSON](Integration/runs/verified-final-20261114094331-17023/report/execution-summary.json) |
| final-20261114095703-24525 | 14 | 0 | 1 | 0 | 0 | 13 | 24.42s | [HTML](Product%20Detail/runs/verified-final-20261114095703-24525/report/index.html), [JSON](Product%20Detail/runs/verified-final-20261114095703-24525/report/execution-summary.json) |
| final-20261114101418-34209 | 14 | 0 | 1 | 0 | 0 | 13 | 46.71s | [HTML](Product%20Detail/runs/verified-final-20261114101418-34209/report/index.html), [JSON](Product%20Detail/runs/verified-final-20261114101418-34209/report/execution-summary.json) |
| final-20261114101525-35303 | 14 | 0 | 0 | 0 | 1 | 13 | 251.23s | [HTML](Product%20Detail/runs/verified-final-20261114101525-35303/report/index.html), [JSON](Product%20Detail/runs/verified-final-20261114101525-35303/report/execution-summary.json) |
| final-20261114101538-35655 | 11 | 0 | 3 | 0 | 1 | 7 | 249.31s | [HTML](Integration/runs/verified-final-20261114101538-35655/report/index.html), [JSON](Integration/runs/verified-final-20261114101538-35655/report/execution-summary.json) |
| final-20261114102018-38175 | 14 | 0 | 1 | 0 | 0 | 13 | 258.62s | [HTML](Product%20Detail/runs/verified-final-20261114102018-38175/report/index.html), [JSON](Product%20Detail/runs/verified-final-20261114102018-38175/report/execution-summary.json) |
| final-20261114102547-41066 | 14 | 0 | 0 | 0 | 1 | 13 | 302.91s | [HTML](Product%20Detail/runs/verified-final-20261114102547-41066/report/index.html), [JSON](Product%20Detail/runs/verified-final-20261114102547-41066/report/execution-summary.json) |
| final-20261114103331-44021 | 14 | 0 | 1 | 0 | 0 | 13 | 45.48s | [HTML](Product%20Detail/runs/verified-final-20261114103331-44021/report/index.html), [JSON](Product%20Detail/runs/verified-final-20261114103331-44021/report/execution-summary.json) |
| final-20261114103832-44851 | 1 | 0 | 1 | 0 | 0 | 0 | 26.37s | [HTML](Product%20Detail/runs/verified-final-20261114103832-44851/report/index.html), [JSON](Product%20Detail/runs/verified-final-20261114103832-44851/report/execution-summary.json) |

HTML trong các thư mục `verified-final-*` là bản trình bày gọn từ JSON runner, không phải giao diện mặc định của Playwright. Trạng thái, lỗi và run ID giữ nguyên; có ảnh và log. Native HTML/trace/raw đầy đủ lưu ngoài repo tại `~/Documents/CellphoneS_Group15_Archive/final-reorganization-2026-11-14/final-runtime/`. Không xóa bằng chứng lỗi hoặc ghi đè baseline.

Lượt baseline công khai 68 khai báo: **54 Passed, 10 Failed/timeout, 4 Skipped**; không gồm 14 case account. Hai lượt chuẩn bị account đầu thất bại trước thao tác nghiệp vụ: lần đầu navigation15s, lần sau chờ nút Viết đánh giá15s. Không có nghĩa đã kiểm tra nghiệp vụ giỏ hàng và phát hiện lỗi. Lượt account chờ thủ công và lượt rerun công khai tiếp theo bị chủ động ngắt khi người dùng không tìm thấy cửa sổ; Interrupted/Chưa chạy được ghi riêng.

### Phân bố baseline và cách tính tỷ lệ

Nguồn duy nhất của bảng này: `runs/verified-final-20261114094331-17023/report/execution-summary.json`. Failed bên dưới gồm cả `failed` và `timedOut`, giữ phân loại gốc trong JSON. Bốn Skipped vẫn thuộc68 khai báo nhưng không nằm trong mẫu số case đã thực thi.

| Chức năng | Khai báo | Passed | Failed | Timeout | Skipped |
|---|---:|---:|---:|---:|---:|
| PD công khai | 26 | 19 | 2 | 4 | 1 |
| CP | 25 | 23 | 2 | 0 | 0 |
| RV công khai | 17 | 12 | 1 | 1 | 3 |
| Tổng baseline | 68 | 54 | 5 | 5 | 4 |

- Đã thực thi và có kết quả Passed/Failed:64; Passed54/64 = **84,38%**, Failed/timeout10/64 = **15,63%** (làm tròn độc lập).
- Nếu lấy toàn bộ68 khai báo: Passed **79,41%**, Failed/timeout **14,71%**, Skipped **5,88%**. Không dùng hai mẫu số này thay thế cho nhau.
- Thời gian toàn baseline: **1.803,17 giây**, khoảng **30 phút03 giây**, lấy từ `durationMs`; không cộng thời gian từng test/rerun để gọi là thời gian baseline.
- Baseline14/11 không phải full suite82 case tại thời điểm đó: không gồm14 account. Account đã có lượt14 Passed riêng ngày16/11; không cộng lượt này vào baseline. Suite hiện có83 case sau khi thêm nhánh khách.

## Kết quả cuối từng dòng workbook

Workbook là sổ theo dõi kết quả mới nhất có bằng chứng của mỗi ID, có cả lịch sử thủ công/Ghost Inspector. Số dưới đây không phải một lượt automation chung. Cột Actual Result, Test date và Evidence xác định nguồn từng dòng.

| Chức năng | Passed | Failed | Untested | Tổng |
|---|---:|---:|---:|---:|
| Trang chi tiết SP | 27 | 1 | 0 | 28 |
| So sánh SP | 25 | 0 | 0 | 25 |
| Đánh giá SP | 29 | 0 | 1 | 30 |
| Tổng | 81 | 1 | 1 | 83 |

- Gallery Open: Expected cũ cho phép video ngoài ý muốn sau Escape không còn được dùng làm acceptance. TestDesign/workbook và script đã yêu cầu đóng ảnh mà không tự mở video. Run `final-20261114103832-44851` ngày14/11 Failed: sau Escape nút X hộp video còn visible đến hết assertion8s; đã chụp ảnh trước khi bấm X cleanup. Baseline Passed của assertion cũ không ghi đè trạng thái này.
- RV ASCII14 `QA TEST 123456` và U+0020×15 có đối chứng QA thật ngày 08/11/2026 trong log ASM9; chỉ kết luận đúng các input đã kiểm tra. Suite không tự gửi lại review.
- RV CONTENT_Limit_01 vẫn Untested: đã nhập 1000 ký tự nhưng chưa xác minh giới hạn tối đa/quy tắc server; không suy 1000 là giá trị biên hợp lệ. Payload URL PD chủ động skip do lịch sử403, không truy cập lại.

## Phân tích lỗi ngày14/11 và mức độ chắc chắn

- CP Add_04/Limit_01 baseline: cookie handler chạy lúc modal đang mở nhưng chưa hiện, sau đó popup không còn. Đã bổ sung theo dõi bước mở table/tray và khôi phục tìm kiếm qua UI. Rerun vẫn chưa thành công (kết quả tìm Pro rỗng/timeout); chưa kết luận sửa xong hay là defect CellphoneS.
- RV Summary_View_05: vùng Xem giá tại còn Đang tải quá30s, thất bại ở bước chuẩn bị dữ liệu; chưa kiểm chứng assertion điểm trải nghiệm trong lượt lỗi này.
- Một số PD: ảnh chính trắng, ảnh lớn có vòng tải; ảnh/trace ghi phần tử ảnh hidden và request chưa hoàn tất. Chưa xác định lỗi CDN/mạng hay website. Không bỏ assertion visible để ép Pass.
- Các timeout mở trang/chuyển mục/responsive và mở toàn bộ review phải xem bước lỗi thật trong JSON. Không tự gán tất cả là flaky hoặc lỗi sản phẩm. Rerun không thành công hoặc bị ngắt vẫn được giữ.
- Phần chuẩn bị account dùng budget navigation30s như cấu hình chung; mở nút Đăng nhập bằng UI, chờ người dùng mở form. Không ghi trace/network trong project account để tránh lưu xác thực.

### Lịch sử 11 case Failed trước lượt kiểm tra lại16/11

Các hàng dưới phân tích lỗi ngày14/11 để giữ lịch sử. Sau kiểm tra lại16/11,10 ID đã Passed và1 Escape vẫn Failed như mục đầu báo cáo; không đọc bảng lịch sử này thành11 lỗi hiện tại. Với lỗi timeout/tiền đề, chưa có căn cứ gán defect sản phẩm. Các báo cáo liên quan: [baseline](Integration/runs/verified-final-20261114094331-17023/report/index.html), [rerun CP/RV](Integration/runs/verified-final-20261114101538-35655/report/index.html), [Escape](Product%20Detail/runs/verified-final-20261114103832-44851/report/index.html).

| Test Case ID | Quan sát từ bằng chứng | Phân loại hiện tại | Bước xác minh tiếp theo |
|---|---|---|---|
| PRODUCT_DETAIL_INFO_Open_01 | `page.goto` trang256GB không hoàn tất `domcontentloaded` trong30s | Lỗi điều hướng/tiền đề, chưa xác định mạng hay website | Ghi HTTP/navigation khi mở lại; chỉ kiểm tra heading sau khi trang tải |
| PRODUCT_DETAIL_COLOR_Select_02 | Ảnh có alt Xanh Lá Xô Thơm nhưng locator ảnh chính nhận `hidden` sau15s | Hiển thị ảnh chưa đạt; chưa xác định CDN, trạng thái pane hay locator | Đối chiếu pane đang active, visibility và request ảnh; giữ yêu cầu ảnh đúng màu |
| PRODUCT_DETAIL_GALLERY_Select_01 | Ảnh JPG trong `.spl-pane` thứ hai còn `hidden` đến hết8s | Lỗi ảnh/pane hoặc selector cần điều tra | Xác minh pane đang xem và chỉ báo; không bỏ assertion hiển thị ảnh |
| PRODUCT_DETAIL_GALLERY_Navigate_01 | Mở URL512GB bị timeout30s trước thao tác Next | Chưa kiểm tra được nghiệp vụ Next ở lượt này | Tách tiền đề navigation và thao tác chuyển ảnh khi chạy lại |
| PRODUCT_DETAIL_GALLERY_Open_01 | Rerun14/11: Escape đóng ảnh nhưng nút X hộp video vẫn visible8s | Khớp biểu hiện defect DEF-PD-001 | Giữ Failed; demo lỗi độc lập, không đổi Expected để chấp nhận video |
| PRODUCT_DETAIL_SPECS_Switch_01 | Test timeout30s; log chưa chỉ ra đủ nguyên nhân cuối | Chưa xác định; không tự gọi flaky | Đọc trace gốc ngoài repo và quan sát mở modal/chọn nhóm trước khi sửa selector |
| PRODUCT_DETAIL_COMPAT_View_01 | Chờ `scrollIntoViewIfNeeded` tại `.box-product-promotion` hết30s | Bị chặn ở bước chuẩn bị viewport/khối khuyến mãi | Kiểm tra locator trên bố cục mobile; giữ assertion vừa khung cho vùng được yêu cầu |
| PRODUCT_COMPARE_LIST_Add_04 | Baseline: hộp chọn mất sau cookie handler; rerun tiếp tục timeout | Tiền đề modal/tìm kiếm, chưa chứng minh giới hạn bảng sai | Xác minh modal còn mở, kết quả Pro và thao tác thêm thứ ba trước khi assert cột |
| PRODUCT_COMPARE_LIST_Limit_01 | Baseline: popup chọn khay không hiện; rerun timeout | Chưa tới được phép thử sản phẩm thứ tư ổn định | Chuẩn bị đủ ba sản phẩm, chụp khay trước thao tác thứ tư; không gán lỗi vượt giới hạn từ setup |
| PRODUCT_REVIEW_SUMMARY_View_05 | Nút khu vực còn “Đang tải”; baseline chờ30s, rerun timeout | Lỗi tải tiền đề; chưa kiểm tra được điểm trải nghiệm | Phân biệt lỗi tải dữ liệu khu vực với assertion nhóm điểm |
| PRODUCT_REVIEW_LIST_Open_01 | Test timeout60s trong luồng mở tất cả đánh giá; chưa đủ bước lỗi chi tiết | Chưa xác định điều hướng/tab mới hay điều khiển tải thêm | Kiểm tra tab mới, URL review và trạng thái tải thêm theo từng bước |

Một case Untested là `PRODUCT_REVIEW_CONTENT_Limit_01`: bằng chứng chỉ xác nhận nhập được1000 ký tự, không có đặc tả giới hạn tối đa/server. Không tự chuyển Passed, không tự đặt1000 thành biên trên.

## Lịch sử được giữ để đối chiếu

| Lượt / phương pháp | Kết quả gốc | Bằng chứng |
|---|---|---|
| Runner đầy đủ 06/11 | 63 Passed, 1 timeout, 18 Skipped /82 | [JSON](Integration/runs/asm7-20261106161457-99450/report/execution-summary.json) |
| Rerun Back/Forward06/11 | 1 Passed /1 | [JSON](Product%20Detail/runs/asm7-20261106193846-10479/report/execution-summary.json) |
| Runner account trước sửa fixture06/11 | 14 lỗi chuẩn bị phiên /14 | [JSON](Integration/runs/asm7-20261106190541-6289/execution-summary.json) |
| Helper assertion trong Chrome đã đăng nhập06/11 | 12 RV và2 PD thành công; khác Playwright Test runner | [RV](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Review/manual/review-session-2026-11-06/execution.json), [PD](../../Envidence%20-%20Group15/22130275_TrinhQuangThong/Product%20Detail/manual/cart-session-2026-11-06/execution.json) |

## An toàn và phần còn lại

Không đặt hàng/thanh toán/giao hàng. Giỏ chỉ chạy khi người dùng cho phép, phải dừng tại giỏ và hoàn tác đúng biến thể/số lượng/checkbox ban đầu. Phiên đăng nhập chỉ trong bộ nhớ, không xuất cookie/storageState hay lưu mật khẩu. Gặp403/CAPTCHA phải dừng, không vượt chặn. Không dùng kết quả nhập textarea để kết luận server chấp nhận.

Ngày14/11, người dùng xác nhận Chrome cá nhân đã đăng nhập Smember. Công cụ nhận diện được tab CellphoneS nhưng các API điều khiển tab báo `Cannot read properties of undefined (reading 'timeoutMs')`; chưa thao tác được trên phiên đó. Không xuất cookie/profile hoặc ghi runner Passed cho14 case account. Workbook giữ kết quả helper ngày06/11 có bằng chứng, phân biệt rõ với lần chạy hôm nay. Các lần chuẩn bị phiên thất bại/Interrupted không chứng minh nghiệp vụ giỏ hay form Failed. Hôm nay chưa thêm giỏ, chưa bấm mua, chưa gửi review.

Sau các lượt16/11,14 account đã hoàn tất trên tab gốc;11 ID từng Failed có10 Passed và1 Escape còn Failed; case khách mới Passed ở2 lượt và demo Escape đã REPRODUCED. Phần còn lại là theo dõi defect Escape, xác minh đặc tả giới hạn nội dung RV và cập nhật tài liệu online chung theo giai đoạn nhóm. Chưa có full-group suite hoặc kết quả toàn nhóm trong báo cáo này.


## Cấu trúc theo main ngày01/12/2026

Script đã chia thành Product Detail/ProductDetail.spec.js, Product Comparison/ProductComparison.spec.js và Product Review/ProductReview.spec.js trong thư mục thành viên của Automation Testing Project - Group 15. Cấu hình và helper ở cùng thư mục thành viên. Báo cáo/Excel ở Test Report - Group 15; ảnh/log ở Envidence - Group15, chia theo chức năng. Các lượt hỗn hợp ở Integration để không nhân bản JSON hoặc cộng nhầm kết quả. Đây là thay đổi tổ chức, không phải lượt chạy website mới.
