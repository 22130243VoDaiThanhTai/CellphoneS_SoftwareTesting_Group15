# CellphoneS Software Testing — Group15

Project kiểm thử website [CellphoneS](https://cellphones.com.vn), tích hợp Playwright Node.js, script Node độc lập và Playwright Python. Bộ điều phối ở root chạy từng thành viên hoặc toàn bộ source hiện có, lưu báo cáo và minh chứng theo từng lượt. Chi tiết Expected/Actual và defect nằm trong tài liệu thành viên.

## Thành viên và phạm vi

| MSSV | Thành viên | Chức năng | Script |
|---|---|---|---|
| 22130100 | Lê Quang Huy | AccountManagement, AddressBook, StoreLocator | [Hướng dẫn](<Automation Testing Project - Group 15/22130100_LeQuangHuy/README.md>) |
| 22130243 | Võ Đại Thành Tài | Installment, TradeIn, Checkout Form | [Hướng dẫn](<Automation Testing Project - Group 15/22130243_VoDaiThanhTai/README.md>) |
| 22130275 | Trịnh Quang Thông | Product Detail, Product Comparison, Product Review | [Hướng dẫn](<Automation Testing Project - Group 15/22130275_TrinhQuangThong/README.md>) |
| 22130326 | Phạm Vũ Tiến Vinh | Search & Filter, Cart, Smember | [Source](<Automation Testing Project - Group 15/22130326_PhamVuTienVinh/>) |
| 23130216 | Quách Hồng Nhân | Build PC, Sforum, Store Locator | [Hướng dẫn](<Automation Testing Project - Group 15/23130216_QuachHongNhan/README.md>) |

## Cài đặt

Yêu cầu Node.js >=20, Python >=3.11 và mạng truy cập website. Từ root repo, dùng cùng các lệnh trên Windows PowerShell, macOS hoặc Linux:

```bash
npm ci
npm run setup
npm run doctor
npm run test:list
```

`setup` tạo `.venv`, cài các phiên bản trong `requirements.txt` và tải Chromium. Nếu máy dùng tên lệnh Python khác, đặt biến `PYTHON` trước setup. Node dùng dependency Playwright chung ở root; không cần cài lại trong từng folder để chạy qua bộ điều phối.

Windows nên clone vào đường dẫn ngắn, ví dụ `C:\g15`. Với lỗi `Filename too long`, dùng `git -c core.longpaths=true clone <repo-url> C:/g15`. Không commit `.env`, `.venv`, `node_modules` hay dữ liệu xác thực.

## Chạy chung hoặc từng thành viên

```bash
# Smoke: một khai báo đầu tiên mỗi runner/module, kiểm tra tích hợp.
npm run test:smoke -- --headless

# Toàn bộ khai báo nhận diện được, một worker/một module mỗi lần.
npm test -- --headless

# Có cửa sổ trình duyệt: bỏ --headless.
npm test -- --member=22130275
npm test -- --member=22130243 --headless
npm test -- --member=22130100 --headless
npm test -- --member=22130326 --headless
npm test -- --member=23130216 --headless

# Kiểm tra bộ điều phối, không truy cập website.
npm run test:integration
```

Runner Python StoreLocator hiện giữ chế độ headless theo source thành viên. Các runner Node nhận tùy chọn `--headless` của bộ điều phối.

Lượt nhóm mặc định lưu screenshot/log; đặt `GROUP15_VIDEO=1` nếu cần video của ba module Node độc lập. Kết quả các module này được checkpoint sau từng case để không mất toàn bộ lượt nếu bước đóng browser hoặc xuất video bị lỗi. Khi Checkout đã xác nhận cần đăng nhập nhưng chưa cấu hình tài khoản, các case Checkout tiếp theo giữ Blocked theo cùng tiền điều kiện, tránh lặp lại thời gian chờ đăng nhập.

Lỗi thật giữ Failed. Process hỏng hoặc không trả kết quả mới giữ NotRun, không lấy JSON cũ để tính Pass. HTTP403/CAPTCHA được ghi rõ và dừng phần tiếp theo của lượt, không vượt chặn. Test gộp nhiều ID vẫn là một khai báo thực thi; các ID liên quan được ghi riêng.

## Tài khoản và giới hạn

Luồng khách không cần `.env`. Export yêu cầu tài khoản nhưng thiếu `TEST_PHONE`, `TEST_PASSWORD`, `TEST_EMAIL` được ghi Blocked. Chủ tài khoản tự cấu hình môi trường theo `.env.example`; không gửi mật khẩu vào chat/GitHub. Phần account của Thông tiếp tục dùng cửa sổ đăng nhập thủ công và CDP target do session-host in ra, theo README cá nhân. Acceptance không tự gửi đánh giá hoặc hoàn tất đơn hàng/thanh toán.

Source hiện còn thiếu acceptance runner cho 50 TC AccountManagement/AddressBook của Huy và `TC_Filter_15` của Vinh so với JSON dữ liệu. Một số assertion/Actual của Huy và Vinh cần chủ script rà lại. Demo defect không tính thay acceptance. Cần giải quyết các khoảng thiếu trước khi tuyên bố đã thực thi đầy đủ Test Cases toàn nhóm.

## Báo cáo và minh chứng

```text
integration/                         Bộ điều phối, config, adapter và kiểm tra tích hợp
Automation Testing Project - Group 15/<MSSV_HoTen>/<Function>/
Test Report - Group 15/Integration/runs/<run-id>/
  index.html                        Báo cáo nhóm, lọc theo thành viên/ID/trạng thái
  summary.json, results.csv          Kết quả máy đọc được
  TestExecutionReport.md             Kết quả thực thi và giới hạn
  <MSSV>/<module>/                   HTML/JSON gốc và console.log mới
Envidence - Group15/Integration/runs/<run-id>/
  <MSSV>/<module>/                   Screenshot và artifact mới
```

Mở đường dẫn `GROUP REPORT` in trong Terminal. `npm run report` in đường dẫn báo cáo mới nhất. HTML nhóm mở trực tiếp bằng browser; HTML Playwright gốc dùng `npx playwright show-report "<đường-dẫn-html>"`. Tỷ lệ tính trên Passed+Failed; Skipped, Blocked, NotRun, Interrupted hiển thị riêng. Báo cáo cá nhân lịch sử vẫn giữ nguyên, không cộng các lượt cũ thành một Full Suite mới.

Các link chung nằm trong [Group15.txt](Group15.txt). Google Slides Final chung còn chờ nhóm cung cấp link.

Kết quả tích hợp ngày 04/12/2026 nằm trong [Test Execution Report](<Test Report - Group 15/Integration/TestExecutionReport.md>), [Defect Analysis](<Test Report - Group 15/Integration/DefectAnalysis.md>) và [Drive minh chứng nhóm](https://drive.google.com/drive/folders/11mdkYwh0mz4vWY9UN_GHfXgNzPyTUvuL). Đây là snapshot có Failed/Skipped/Blocked, không phải tuyên bố mọi case của nhóm đã đạt.

## Phạm vi tích hợp theo ASM10

Bộ chạy ở root đáp ứng phần cài đặt, cấu hình, chạy riêng/chung và sinh báo cáo của mục 3.7–3.8. `manifest.cjs` đăng ký thành viên; Node Playwright dùng config/reporter chung, ba script Node độc lập và Python được gọi bằng process riêng. Mỗi process ghi vào thư mục run mới, sau đó tổng hợp về một báo cáo nhóm.

Test Execution Report và Defect Analysis là hai nội dung riêng. Failed trong lượt chạy không tự thêm một defect vào bảng chung. Nhóm cần đối chiếu Expected/Actual, loại lỗi trùng và chọn 3–5 defect có bằng chứng để phân tích; sử dụng các hồ sơ defect của từng thành viên đã lưu trong ba thư mục chính. Bản nộp cuối còn cần đủ tài liệu trực tuyến, link Slides và quyền truy cập của giảng viên theo đề.
