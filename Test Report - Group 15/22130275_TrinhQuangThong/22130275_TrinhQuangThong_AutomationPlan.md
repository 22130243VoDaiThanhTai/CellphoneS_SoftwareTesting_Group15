# Automation Test Plan — Trịnh Quang Thông, Group15

## Mục tiêu, phạm vi và công cụ

Tự động hóa các case phù hợp của ba chức năng PD28/CP25/RV30 trên website CellphoneS online. Dùng Playwright Test JavaScript; Chrome có giao diện, vi-VN, 1280×800 mặc định, một worker, retries=0. Không phải kế hoạch chạy đầy đủ mọi thành viên.

Nguồn chính: ba file ProductDetail.spec.js, ProductComparison.spec.js, ProductReview.spec.js trong ba thư mục chức năng của `Automation Testing Project - Group 15/22130275_TrinhQuangThong`. URL/tên/màu tại `Automation Testing Project - Group 15/22130275_TrinhQuangThong/test-data/products.json`. Dữ liệu case đặc thù vẫn ở cạnh assertion trong spec để truy vết. Không ghi cứng giá, ưu đãi hoặc tổng ảnh.

## Chọn case và điều kiện

Yes = có implementation đã chuẩn bị; không có nghĩa đã Passed. Có điều kiện = có implementation nhưng cần người dùng đăng nhập thủ công/bật cờ. No = chủ động skip và giữ lý do. 83 khai báo = 65 case công khai + 14 có điều kiện + 4 chủ động skip. Cột cuối bảng là Note workbook trước chuẩn hóa, được giữ để thấy nguồn sai lệch; lựa chọn hiện tại đã đồng bộ vào cột Automation và phần đầu Note. Lý do cũ được gắn nhãn lịch sử.

| ID | Automation hiện tại | Điều kiện / lý do | Note workbook lịch sử |
|---|---|---|---|
| PRODUCT_DETAIL_INFO_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_INFO_View_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_INFO_View_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_INFO_View_03 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_DETAIL_VARIANT_Select_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_VARIANT_Select_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_VARIANT_Switch_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_VARIANT_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_COLOR_Select_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_COLOR_Select_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_VARIANT_Switch_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_GALLERY_Select_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_DETAIL_GALLERY_Navigate_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_DETAIL_GALLERY_Navigate_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_DETAIL_GALLERY_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_DETAIL_INFO_View_04 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_DETAIL_INFO_Open_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_SPECS_View_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_SPECS_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_SPECS_Switch_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_ACTION_Add_01 | Yes, có điều kiện | ALLOW_CART=1; phiên đủ điều kiện; dừng tại giỏ, cleanup | No |
| PRODUCT_DETAIL_ACTION_Buy_01 | Yes, có điều kiện | ALLOW_CART=1; phiên đủ điều kiện; dừng tại giỏ, cleanup | No |
| PRODUCT_DETAIL_COLOR_Switch_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_ERROR_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_ERROR_Security_01 | No | Không mở URL payload vì lịch sử HTTP403 | No |
| PRODUCT_DETAIL_COMPAT_Reload_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_DETAIL_COMPAT_Navigate_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_DETAIL_COMPAT_View_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_PAGE_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Add_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SEARCH_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SEARCH_Search_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Add_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Add_03 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Add_04 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Limit_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Duplicate_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Remove_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Remove_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_LIST_Replace_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SPECS_View_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SPECS_View_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SPECS_View_03 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SPECS_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SEARCH_Search_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SEARCH_Clear_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SEARCH_Input_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SEARCH_Input_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_SEARCH_Input_03 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_PAGE_Reload_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_PAGE_Open_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_PAGE_View_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_COMPARE_PAGE_Responsive_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | No |
| PRODUCT_REVIEW_AUTH_Open_01 | Yes | Context khách sạch; kiểm tra yêu cầu Smember, form hidden, href và đóng popup; không đăng nhập/gửi | Case mới16/11/2026 |
| PRODUCT_REVIEW_SUMMARY_View_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_SUMMARY_View_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_SUMMARY_View_03 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_SUMMARY_View_04 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_SUMMARY_View_05 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Select_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Select_02 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Select_03 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Select_04 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Select_05 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Clear_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Select_06 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FILTER_Select_07 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_LIST_Open_01 | Yes | Assertion UI/URL/text; giữ tiền đề dữ liệu trong case | Yes |
| PRODUCT_REVIEW_FORM_Open_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_FORM_View_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_RATING_Select_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_RATING_Switch_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_CONTENT_View_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_CONTENT_Clear_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_CONTENT_Validate_01 | No | Chỉ kiểm tra thủ công khi được phép gửi; không tự gửi review trong suite | No |
| PRODUCT_REVIEW_CONTENT_Input_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_CONTENT_Input_02 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_CONTENT_Limit_01 | No | Chỉ kiểm tra thủ công khi được phép gửi; không tự gửi review trong suite | No |
| PRODUCT_REVIEW_CONTENT_Validate_02 | No | Chỉ kiểm tra thủ công khi được phép gửi; không tự gửi review trong suite | No |
| PRODUCT_REVIEW_CONTENT_Input_03 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_CONTENT_Input_04 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_CONTENT_Security_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |
| PRODUCT_REVIEW_ATTACHMENT_View_01 | Yes, có điều kiện | ALLOW_REVIEW_SESSION=1; người dùng đăng nhập ở cửa sổ runner; không gửi review | No |

## Tổ chức, thực thi và thu kết quả

- Một spec cá nhân; project cp/rv/pd/account chọn bằng ID. Mỗi test tự mở trang và tạo tiền đề; account dùng context worker do người dùng đăng nhập thủ công. Không xuất cookie để chuyển phiên.
- Web-first assertion; chờ nội dung/locator cụ thể; xử lý cookie/quảng cáo bằng UI; không bắt lỗi để ép Pass. Dữ liệu rỗng thay đổi thì skip có lý do và ghi trong report.
- Lệnh cài/chạy từng project/cả phần cá nhân nằm trong README root. Full group chưa được tích hợp; không dùng lệnh root hiện tại làm bằng chứng full-group.
- Lượt mới ghi HTML, JSON, log, ảnh và run ID dưới `reports/22130275_TrinhQuangThong/runs/final-*`. HTML cần `data/`. Runtime output chưa chọn mặc định không đưa lên Git.
- Failed: đọc bước lỗi và ảnh, phân loại assertion/selector, fixture/môi trường, hay lỗi website; đối chiếu defect trước khi kết luận. Chạy lại có run ID riêng, không ghi đè baseline hoặc cộng nhiều run thành một lượt.
- Dừng khi chặn403/CAPTCHA. Không đặt hàng/thanh toán/giao hàng, không lặp tự động việc gửi review QA hoặc thực thi payload script.

## Rủi ro và phần còn lại

| Rủi ro | Cách xử lý |
|---|---|
| Giá, tồn kho, số đánh giá, số ảnh thay đổi | Assertion quan hệ/tiền đề; ghi snapshot vào Actual, không đổi Expected để hợp thức hóa lỗi |
| Popup/dữ liệu khu vực tải muộn | Chờ dữ liệu; đóng popup bằng đúng nút UI; không force-click |
| Phiên tài khoản khác cửa sổ Chrome cá nhân | Đăng nhập thủ công tại cửa sổ runner; fixture chờ form, không đọc credential |
| Timeout Back/Forward | Có lượt chạy lại riêng sau chỉnh budget; cần xác nhận lại trên nguồn final, không coi rerun thay baseline |
| Defect chưa duyệt/đôi khi xảy ra | Giữ tần suất và lượt không tái hiện; nhóm rà trùng/root cause |

- [x] Có test case, spec, dữ liệu và helper cho ba chức năng.
- [x] Có report runner lịch sử và bằng chứng manual/account riêng.
- [x] Chuẩn hóa một nguồn cá nhân; lưu bản theo tuần ngoài repo.
- [x] Bổ sung Actual Result/Evidence, tiền đề, input và Automation cho83 ID; đối chiếu kết quả có nguồn theo từng run, giữ lịch sử riêng.
- [x] Rà log ASM9: ASCII14 và U+0020×15 có đối chứng đúng input; giới hạn tối đa vẫn chưa xác minh. Không tự gửi lại.
- [x] Chạy baseline công khai sau tổ chức:68 khai báo,54 Passed,10 Failed/timeout,4 Skipped; có report/ảnh/log. Account là lượt riêng cần người dùng đăng nhập.
- [x] Giữ baseline, các lỗi chuẩn bị phiên, lượt ngắt và rerun trong Test Execution Report; không tự kết luận flaky đã xử lý.
- [x] Kiểm tra lại lỗi công khai và hoàn tất14 account trên đúng tab đăng nhập; run cuối16/11 đạt14 Passed, Escape vẫn Failed. Xem TestExecutionReport.md.
- [ ] Cập nhật bảng online chung, cấp quyền minh chứng, tích hợp và chạy full-group.

## Đối chiếu Final ngày16/11/2026

Workbook và TestDesign hiện có83 ID sau khi bổ sung AUTH_Open_01; các trường bắt buộc và đường dẫn Evidence đã đối chiếu. Đã chạy lại11 ID từng Failed theo nhóm nhỏ: kết quả cuối10 Passed/1 Failed, có các lượt sửa Next/rerun riêng; không cộng thành một run. AUTH_Open_01 Passed ở2 lượt khách sạch; demo PD_001 REPRODUCED và không đổi acceptance Failed. Trạng thái mới nhất từng dòng81 Passed/1 Failed/1 Untested, gồm các case khác giữ nguồn/ngày lịch sử. TestExecutionReport.md phân biệt baseline14/11, lịch sử lỗi và các lượt16/11.

- [x] Đồng bộ bảng defect cá nhân sang7 cột mẫu cô và liên kết Testcase ID liên quan cho10 defect; không suy mọi Procedure gốc đã chứa đầy đủ bước khảo sát lỗi.
- [x] Bổ sung cách tính tỷ lệ/thời gian, phân biệt failed với timeout và lỗi chuẩn bị phiên trong báo cáo.
- [x] Reporter có metrics và đã sinh báo cáo cho các lượt16/11; không sửa JSON/HTML lịch sử thành kết quả mới.
- [x] Chạy lại11 ID lỗi, sửa Next theo DOM thật, giữ lỗi Escape là Failed; lưu baseline và từng run ID.
- [x] Chạy demo `npm run demo:defect`: REPRODUCED, có3 ảnh và JSON; đã đóng video sau ghi nhận. Không coi demo là acceptance Passed.
- [x] Bổ sung AUTH_Open_01 cho khách chưa đăng nhập:2/2 lượt Passed; không kết luận về phân quyền API/backend.
- [x] Hoàn tất14 account trong run final-20261116093853-22357:14 Passed,55,25s. Nhận đúng target ID tab gốc, không xuất cookie/profile; giỏ được khôi phục, không gửi review/đặt hàng/thanh toán.
- [ ] Xác minh đặc tả độ dài tối đa RV; hiện giữ Untested thay vì suy giới hạn từ1000 ký tự.
- [ ] Nhóm tạo tài liệu online chung và cấp quyền; người dùng xác nhận ngày16/11 hiện chỉ có form mẫu, chưa có bộ tài liệu online chung. Link form mẫu không được dùng như link bàn giao.
- [ ] Sau khi tài liệu chung có sẵn, trực tiếp cập nhật phần cá nhân, thống nhất tên `Group15_Defects` và quyền giảng viên.
- [ ] Tích hợp source tất cả thành viên/chạy full-group, hoàn thiện Google Slides chung và tám nhóm link trong Group15.txt; không nhận phần cá nhân là hoàn tất cấp nhóm.

```mermaid
flowchart LR
 A[Phân tích 3 chức năng] --> B[TestDesign và 83 test case]
 B --> C[Chọn case và tiền đề]
 C --> D[Chạy PD CP RV hoặc account]
 D --> E[HTML JSON ảnh log theo run]
 E --> F[Đối chiếu Actual với Expected]
 F --> G[Phân loại lỗi và liên kết defect]
 G --> H[Cập nhật tài liệu chung và báo cáo cuối]
```


## Cấu trúc theo main ngày01/12/2026

Script đã chia thành Product Detail/ProductDetail.spec.js, Product Comparison/ProductComparison.spec.js và Product Review/ProductReview.spec.js trong thư mục thành viên của Automation Testing Project - Group 15. Cấu hình và helper ở cùng thư mục thành viên. Báo cáo/Excel ở Test Report - Group 15; ảnh/log ở Envidence - Group15, chia theo chức năng. Các lượt hỗn hợp ở Integration để không nhân bản JSON hoặc cộng nhầm kết quả. Đây là thay đổi tổ chức, không phải lượt chạy website mới.
