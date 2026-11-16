# CellphoneS_SoftwareTesting_Group15
A university project focused on automated testing of the CellphoneS website. Developed by Group 15 to validate key functionalities, detect potential defects, and evaluate software quality through automated test scripts.


## HongNhan — Assignment 6: Build PC

Thiết kế và thực thi 30 case: **26 Pass, 0 Fail, 2 Blocked, 2 N/A** (23/10/2026).

- [Excel theo mẫu giảng viên](testcases/Group15_23130216_QuachHongNhan.xlsx)
- [Báo cáo và bằng chứng](automation-plan/execution-report.md)
- [Kế hoạch tự động hóa](automation-plan/automation-plan-build-pc.md)
- [Page Object](automation/pages/build-pc.mjs) và [11 test Playwright](automation/tests/build-pc.spec.mjs)

Người thực hiện: **Quách Hồng Nhân — 23130216**. Kết quả hiện tại là kiểm tra UI bằng trình duyệt điều khiển. Bộ Playwright độc lập mới kiểm tra cú pháp, chưa chạy bằng CLI/CI. Cài bằng `npm install`, `npx playwright install chromium`, chạy `npm test`.

Bản Excel được điền trực tiếp từ file mẫu giảng viên, giữ bố cục Cover, Test case List, TestDesign, 8 cột test case và Test Report; bổ sung Automation Plan và Test Data. Hai case N/A ghi `Skipped` theo mẫu và giải thích trong Note. Có `Group15.txt`; bộ ZIP Classroom chờ ảnh xác nhận push thành công.


## Trịnh Quang Thông — 22130275: Final Project

Ba chức năng: Trang chi tiết sản phẩm (PD), So sánh sản phẩm (CP), Đánh giá sản phẩm (RV). Phần dưới chỉ là phạm vi cá nhân; chưa đại diện suite tất cả thành viên.

### Tài liệu và cấu trúc

- `testcases/Group15_22130275_TrinhQuangThong.xlsx`: test design và 83 test case (PD28/CP25/RV30), có Input, Preconditions, Actual Result, Evidence, Automation; nguồn/ngày/run ID ở từng dòng. Thống kê workbook không đại diện một lượt automation chung.
- `testcases/22130275_TrinhQuangThong_FunctionAnalysis.md`: phân tích nghiệp vụ và ngoại lệ của ba chức năng.
- `test_plan/22130275_TrinhQuangThong_AutomationPlan.md`: kế hoạch tự động hóa ba chức năng.
- `test-scripts/22130275_TrinhQuangThong_TestScripts/`: một nguồn script chính, cấu hình và helper cần cho chạy test.
- `test-data/22130275_TrinhQuangThong/products.json`: URL, tên sản phẩm và màu dùng trong script, không chứa credentials.
- `reports/22130275_TrinhQuangThong/`: báo cáo kết quả, Defect Analysis, workbook defect và log thật.
- `screenshots/22130275_TrinhQuangThong/`: ảnh kiểm tra thủ công và ảnh defect được báo cáo.

Các file theo tuần, ZIP đã nộp, slide cá nhân cũ, ghi chú khảo sát, bản sao source và lượt chạy thử đã lưu ngoài repo. Không cần chúng để cài/chạy project cá nhân. Kết quả lịch sử có thể còn ghi tên đường dẫn/run ID cũ; không sửa log để giả thành lượt final.

### Cài và chạy phần cá nhân

Node.js >=20; Google Chrome. Chạy từ thư mục repo:

```bash
cd test-scripts/22130275_TrinhQuangThong_TestScripts
npm ci
npx playwright install chromium
npm run test:pd
npm run test:cp
npm run test:rv
npm test
```

Một worker, retries=0; Chrome có giao diện, locale vi-VN; desktop1280×800 mặc định. Case có viewport riêng vẫn giữ yêu cầu trong source.

Nhóm có tài khoản chạy có điều kiện, người dùng tự đăng nhập ở chính cửa sổ runner:

```bash
ALLOW_REVIEW_SESSION=1 ALLOW_CART=1 npm run test:account
```

Để giữ đúng cửa sổ đăng nhập trong khi xử lý/rerun, dùng hai terminal tại thư mục script cá nhân:

```bash
# Terminal1: cửa sổ kiểm thử riêng, giữ mở; không phải profile Chrome cá nhân.
npm run test:session
# Tự đăng nhập trong cửa sổ đó, mở trang iPhone17 và mở Viết đánh giá (không gửi).
# Terminal2: chỉ nối browser kiểm thử riêng trên loopback.
GROUP15_REVIEW_CDP=http://127.0.0.1:9337/ GROUP15_REVIEW_TARGET_ID=ID_TAB_DO_SESSION_HOST_IN_RA ALLOW_REVIEW_SESSION=1 ALLOW_CART=1 npm run test:account
```

Thay `ID_TAB_DO_SESSION_HOST_IN_RA` bằng target ID không chứa dữ liệu xác thực do Terminal1 in ra; có thể sao chép nguyên lệnh Terminal1 hiển thị. Fixture nhận đúng context và tái sử dụng chính tab gốc, không tạo tab thay thế cho phiên này. Không nối Chrome cá nhân, không xuất cookie/storageState; kết thúc test không đóng cửa sổ do Terminal1 quản lý. Sau khi kiểm tra cleanup giỏ, Ctrl+C Terminal1 để đóng browser. Cách nối tab đã được kiểm chứng bằng run14 account Passed ngày16/11.

Không lưu mật khẩu/cookie/storageState. Không đặt hàng/thanh toán. Giỏ chỉ bật theo biến môi trường, dừng ở giỏ và dọn đúng sản phẩm đã thêm. URL payload và ba validation RV vẫn skip có lý do. Dừng khi HTTP403/CAPTCHA; không thử vượt chặn. Không coi nhập được textarea là server chấp nhận review.

### Báo cáo và minh chứng

Mỗi lần chạy sinh `reports/22130275_TrinhQuangThong/runs/final-<run-id>/`: `report/index.html`, JSON kết quả và `logs/`. Với HTML gốc do Playwright sinh, dùng `npx playwright show-report <đường-dẫn-report>`; giữ thư mục `data/` đi kèm. Với báo cáo HTML gọn trong `verified-final-*`, mở trực tiếp `report/index.html` bằng trình duyệt; đây không phải định dạng report dùng cho lệnh `show-report`.

Kết quả thực thi và giới hạn: [Test Execution Report](reports/22130275_TrinhQuangThong/TestExecutionReport.md). Baseline công khai ngày14/11:54 Passed,10 Failed/timeout,4 Skipped trên68 khai báo; account và các lượt chạy lại báo riêng. Không cộng Pass giữa các lượt hoặc dùng kết quả cũ để che lỗi mới.

Các báo cáo đã chọn nằm trong `runs/verified-final-*`: HTML gọn sinh từ JSON thực tế, ảnh/log kèm theo. HTML/trace/raw đầy đủ lưu ngoài repo trong kho lưu trữ cá nhân; các path attachment trong JSON gốc là dấu vết lúc chạy. Dùng liên kết ảnh trong HTML gọn hoặc cột Evidence của workbook. Lượt runtime mới `final-*` mặc định được Git bỏ qua để không đưa mọi trace vào repo.

Demo lỗi thư viện ảnh, độc lập với acceptance suite:

```bash
npm run demo:defect
```

Lệnh demo dùng assertion xác nhận biểu hiện lỗi đã báo cáo, không có nghĩa chức năng sản phẩm Passed. Đã chạy `npm run demo:defect` ngày16/11, kết quả **REPRODUCED**: trước mở ảnh không có video, sau Escape hộp video xuất hiện; đã đóng X cleanup. [Demo có3 ảnh và JSON gốc](reports/22130275_TrinhQuangThong/runs/verified-demo-gallery-1794800333488/report/index.html). Acceptance `PRODUCT_DETAIL_GALLERY_Open_01` vẫn Failed; không đổi Expected để phù hợp lỗi.

### Tài liệu online và phần còn lại

- [Bảng defect](https://docs.google.com/spreadsheets/d/1raN93Q8VS51ekrUidXBCDqCdNf7R1-McFFS72GFmVjQ/edit).
- [Ảnh/log defect trên Drive](https://drive.google.com/drive/folders/1S9sNCrVr3dX9A0dfcvFtcAlZgGb9ik7u). Cần cấp quyền cho nhóm/giảng viên; chưa khẳng định link công khai.
- Bảng riêng là bản chuẩn bị theo lựa chọn người dùng; final yêu cầu cập nhật trực tiếp tài liệu chung. Chưa có link bảng phân công/tiến độ và Google Slides final chính thức trong phần cá nhân.
- Root package/config và file thành viên khác giữ nguyên. `npm test` ở thư mục root hiện không phải lệnh chạy toàn nhóm. Chưa tạo entry point full-group khi chưa thống nhất và tích hợp đủ source nhóm.
- Đã commit các mốc tổ chức Final và14 case account trên QuangThong; chưa push/PR các cập nhật Final này. Còn quy tắc tối đa nội dung đánh giá chưa xác minh; tài liệu online chung, full-group và tám nhóm link trong `Group15.txt` cần nhóm phối hợp.

Ngày16/11/2026 đã kiểm tra lại11 ID từng Failed theo nhóm nhỏ: kết quả mới nhất10 Passed/1 Failed. Next512GB đã sửa kỳ vọng/selector theo DOM Video → Tính năng nổi bật; Escape còn tái hiện lỗi tự mở video và giữ Failed. Run `final-20261116093853-22357` chạy14 account liên tục:14 Passed trong55,25s, không gửi review/đặt hàng/thanh toán và đã khôi phục giỏ. Bổ sung `PRODUCT_REVIEW_AUTH_Open_01` kiểm tra khách chưa đăng nhập:2/2 lượt độc lập Passed, chỉ kiểm tra popup Smember/chặn form UI. Workbook và TestDesign hiện đủ83 ID; trạng thái cuối từng dòng81 Passed/1 Failed/1 Untested gồm cả lịch sử các case không chạy lại. Các lượt lỗi chuẩn bị/tab mới vẫn giữ nguyên, xem TestExecutionReport.md. Case giới hạn nội dung RV còn thiếu đặc tả nên giữ Untested. Nhóm hiện chỉ có form mẫu, chưa có bộ tài liệu online chung; không coi link mẫu là tài liệu Final đã hoàn thành.
