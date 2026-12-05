# Automation Test Plan — Quách Hồng Nhân, Group15

## Mục tiêu, phạm vi và công cụ

Tự động hóa các case phù hợp của ba chức năng cá nhân **Build PC (36 ID)**, **Sforum (25 ID)** và **Store Locator (25 ID)** — tổng **86 Test Case ID** trên website thực tế `https://cellphones.com.vn`. Công cụ sử dụng: **Playwright Test (JavaScript / Node.js)**, trình duyệt Chromium, locale `vi-VN`, viewport mặc định `1280×800` (riêng 3 case responsive mobile dùng `390×844`), `1 worker`, `retries: 0`. Đây là kế hoạch automation cá nhân của thành viên `23130216_QuachHongNhan`, không phải kế hoạch chạy toàn bộ 5 thành viên của nhóm.

Nguồn chính: ba file spec `Build PC/BuildPC.spec.mjs` (21 khai báo test phủ 36 ID), `Sforum/Sforum.spec.cjs` (25 khai báo test phủ 25 ID) và `Store Locator/StoreLocator.spec.cjs` (25 khai báo test phủ 25 ID) nằm trong `Automation Testing Project - Group 15/23130216_QuachHongNhan`. Page Object đặt tại `pages/build-pc.mjs`, fixture/guard/reporter dùng chung đặt tại `support/`, dữ liệu kiểm thử đặt tại `test-data/data.json` và script demo bảo vệ đặt tại `defects/reproduce-defect.cjs`. Không ghi cứng giá sản phẩm, khuyến mãi hay số lượng cửa hàng cố định.

## Chọn case và điều kiện

Quy ước: `Yes` = đã cài đặt tự động trong spec (không đồng nghĩa đã `Passed`; 12 case acceptance khớp defect thật giữ `Failed` trung thực); `Yes, có điều kiện` = đã tự động nhưng phụ thuộc popup/tab xuất cấu hình của trình duyệt; `No` = chủ động `test.skip` có lý do rõ ràng vì thiếu tiền đề trên UI online hiện hành. Tổng cộng **86 ID = 82 Yes + 1 Yes (có điều kiện) + 3 No (Skipped)** (tương ứng 71 khai báo test Playwright).

| ID | Automation hiện tại | Điều kiện / lý do | Note workbook lịch sử |
|---|---|---|---|
| PC-001 | Yes | Assertion UI/URL/14 nhóm linh kiện; phiên khách sạch | Yes (ASM8) |
| PC-002 | Yes | Assertion trạng thái rỗng ban đầu (0 linh kiện, 0đ) | Yes (ASM8) |
| PC-003 | Yes | Điều hướng danh mục Máy tính để bàn -> Build PC | Yes (ASM8) |
| PC-004 | Yes | Mở modal chọn CPU và kiểm tra danh sách sản phẩm | Yes (ASM8) |
| PC-005 | Yes | Đóng modal CPU không chọn và giữ trạng thái rỗng | Yes (ASM8) |
| PC-006 | Yes | Chọn CPU đầu tiên và xác nhận hiển thị | Yes (ASM8) |
| PC-007 | Yes | Chọn nhóm Mainboard trong tổ hợp 8 nhóm cốt lõi | Yes (ASM8) |
| PC-008 | Yes | Chọn nhóm RAM trong tổ hợp 8 nhóm cốt lõi | Yes (ASM8) |
| PC-009 | Yes | Chọn nhóm Ổ cứng SSD trong tổ hợp 8 nhóm cốt lõi | Yes (ASM8) |
| PC-010 | Yes | Chọn nhóm Card màn hình trong tổ hợp 8 nhóm cốt lõi | Yes (ASM8) |
| PC-011 | Yes | Chọn nhóm Nguồn máy tính trong tổ hợp 8 nhóm cốt lõi | Yes (ASM8) |
| PC-012 | Yes | Chọn nhóm Case máy tính trong tổ hợp 8 nhóm cốt lõi | Yes (ASM8) |
| PC-013 | Yes | Chọn nhóm Tản nhiệt CPU trong tổ hợp 8 nhóm cốt lõi | Yes (ASM8) |
| PC-014 | Yes | Xác nhận đủ 8 nhóm cốt lõi và tổng tiền cộng dồn | Yes (ASM8) |
| PC-015 | Yes | Thay CPU bằng CPU khác tên | Yes (ASM8) |
| PC-016 | Yes | Thay RAM bằng RAM khác giữ nguyên SSD | Yes (ASM8) |
| PC-017 | Yes | Xóa RAM khỏi cấu hình và giữ nguyên SSD | Yes (ASM8) |
| PC-018 | Yes | Chọn 3 linh kiện và bấm Chọn lại từ đầu (Reset) | Yes (ASM8) |
| PC-019 | Yes | Kiểm tra tổng tiền tạm tính với 1 linh kiện | Yes (ASM8) |
| PC-020 | Yes | Kiểm tra tổng tiền tạm tính với 3 linh kiện | Yes (ASM8) |
| PC-021 | Yes | Kiểm tra chênh lệch tổng tiền khi thay CPU | Yes (ASM8) |
| PC-022 | Yes | Kiểm tra giảm tổng tiền khi xóa RAM | Yes (ASM8) |
| PC-023 | Yes | Kiểm tra giá trị tạm tính 0đ khi cấu hình rỗng | Yes (ASM8) |
| PC-024 | No | Chủ động skip: catalog online hiện tại không có SKU hết hàng khả dụng | No (ASM8) |
| PC-025 | Yes | Acceptance giữ đúng Expected (tìm đúng tên CPU); khớp `DEF-PC-001` | Yes (ASM8) |
| PC-026 | Yes | Tìm chuỗi không khớp hiện rỗng và xóa từ khóa khôi phục danh sách | Yes (ASM8) |
| PC-027 | No | Chủ động skip: UI Build PC hiện hành chưa hỗ trợ Lưu cấu hình vào tài khoản | No (ASM8) |
| PC-028 | No | Chủ động skip: phụ thuộc PC-027 (chưa có chức năng Mở lại cấu hình đã lưu) | No (ASM8) |
| PC-029 | Yes, có điều kiện | Bấm Tải file cấu hình kiểm tra mở tab xuất/tải tệp trên phiên khách | Yes (ASM8) |
| PC-030 | Yes | Nhấp đúp nút chọn không thêm trùng CPU hoặc sai số lượng | Yes (ASM8) |
| PC-031 | Yes | Tăng/giảm số lượng (+ / -) và hủy xác nhận xóa tại SL = 1 | Case mới Final |
| PC-032 | Yes | F5 Reload vẫn giữ nguyên cấu hình từ `localStorage.buildPc` | Case mới Final |
| PC-033 | Yes | Acceptance đồng bộ đa tab khi Reset; khớp `DEF-PC-002` | Case mới Final |
| PC-034 | Yes | Acceptance tương thích phần cứng (CPU AMD AM5 + Mainboard Intel DDR4 + RAM DDR5); khớp `DEF-PC-003` | Nâng cấp Final (05/12) |
| PC-035 | Yes | Acceptance tải đủ 14/14 icon danh mục linh kiện Build PC (`naturalWidth > 0`); khớp `DEF-PC-004` | Nâng cấp Final (05/12) |
| PC-036 | Yes | Responsive mobile 390×844 không tràn ngang | Case mới Final |
| SF-001 | Yes | Smoke trang chủ Sforum: logo `#logo-header` và danh sách bài viết | Yes (ASM8) |
| SF-002 | Yes | Tìm kiếm `'iPhone'` bằng Enter, kiểm tra URL, H1 và bài liên quan | Yes (ASM8) |
| SF-003 | Yes | Tìm từ khóa không tồn tại `'zzxnoarticle987654'` hiện trạng thái rỗng | Yes (ASM8) |
| SF-004 | Yes | Mở bài từ kết quả tìm kiếm, đối chiếu H1 và nội dung `<article>` | Yes (ASM8) |
| SF-005 | Yes | Điều hướng danh mục Đánh giá (`/sforum/danh-gia`) | Yes (ASM8) |
| SF-006 | Yes | Bấm logo `#logo-header` từ trang tìm kiếm quay về trang chủ `/sforum` | Yes (ASM8) |
| SF-007 | Yes | Mở trực tiếp bài viết thực từ trang chủ Sforum | Case mới Final |
| SF-008 | Yes | Điều hướng danh mục Thủ thuật (`/sforum/thu-thuat`) | Case mới Final |
| SF-009 | Yes | Bấm nút `Xem thêm` tải thêm bài không trùng lặp tiêu đề | Case mới Final |
| SF-010 | Yes | Tìm tiếng Việt có dấu (`điện thoại`) và không dấu (`dien thoai`) | Case mới Final |
| SF-011 | Yes | Tìm kiếm không phân biệt hoa/thường (`IPHONE`) | Case mới Final |
| SF-012 | Yes | Nhấn Enter khi ô tìm kiếm rỗng giữ nguyên trang chủ | Case mới Final |
| SF-013 | Yes | Nhập chuỗi 5 khoảng trắng và Enter không điều hướng lỗi | Case mới Final |
| SF-014 | Yes | Acceptance từ khóa kỹ thuật `C++`; khớp `DEF-SF-002` | Case mới Final |
| SF-015 | Yes | Nhập thẻ HTML `<b>test</b>` không render HTML (an toàn XSS) | Case mới Final |
| SF-016 | Yes | Từ khóa biên tối thiểu 1 ký tự (`a`) hoạt động không lỗi | Case mới Final |
| SF-017 | Yes | Acceptance từ khóa biên 300 ký tự `'a'`; khớp `DEF-SF-001` | Case mới Final |
| SF-018 | Yes | URL bài viết không tồn tại trả về HTTP 404 và trang thông báo rõ ràng | Case mới Final |
| SF-019 | Yes | Truy cập trực tiếp `/sforum/search` thiếu tham số không lỗi 5xx | Case mới Final |
| SF-020 | Yes | Acceptance trang chủ Sforum không lỗi CORS `api.sforum.vn` và mục `TIN TỨC MỚI NHẤT` hiển thị bài; khớp `DEF-SF-003` | Nâng cấp Final (05/12) |
| SF-021 | Yes | Tải lại trang (`F5`) tại kết quả tìm kiếm giữ nguyên từ khóa và danh sách | Case mới Final |
| SF-022 | Yes | Điều hướng `Back`/`Forward` giữa chi tiết bài viết và kết quả tìm kiếm | Case mới Final |
| SF-023 | Yes | Mở 2 tab Sforum độc lập tìm `'iPhone'` và `'Samsung'` không xung đột | Case mới Final |
| SF-024 | Yes | Acceptance trang Chủ đề hot (chọn động thẻ đầu tiên trên `CHỦ ĐỀ HOT`, ví dụ `#Black Friday` / `#ĐTCL mùa 19`); khớp `DEF-SF-004` | Case mới Final |
| SF-025 | Yes | Responsive mobile 390×844 không tràn ngang | Case mới Final |
| ST-001 | Yes | Smoke Store Locator: số thẻ `.boxMap-store` khớp `.boxMap-store-count` | Yes (ASM8) |
| ST-002 | Yes | Lọc `Hồ Chí Minh` kiểm tra địa chỉ cửa hàng vật lý cùng tỉnh | Yes (ASM8) |
| ST-003 | Yes | Lọc `Hồ Chí Minh` + `Quận 1` đối chiếu địa chỉ Quận 1 | Yes (ASM8) |
| ST-004 | Yes | Đổi tỉnh từ `Hồ Chí Minh (Quận 1)` sang `Hà Nội` reset quận về `'0'` | Yes (ASM8) |
| ST-005 | Yes | Kiểm tra địa chỉ, giờ mở cửa và SĐT `tel:` của cửa hàng bán lẻ đầu tiên | Yes (ASM8) |
| ST-006 | Yes | Kiểm tra liên kết `Xem đường đi` trỏ `www.google.com/maps?daddr=...` | Yes (ASM8) |
| ST-007 | Yes | Lọc tỉnh miền Trung (`Đà Nẵng`) khớp số lượng và địa chỉ | Case mới Final |
| ST-008 | Yes | Lọc tỉnh miền Tây (`Cần Thơ`) hiển thị cửa hàng thuộc Cần Thơ | Case mới Final |
| ST-009 | Yes | Bản đồ Map4D hiển thị `canvas`/`iframe` và tắt spinner `.lds-ring` | Case mới Final |
| ST-010 | Yes | Acceptance mọi cửa hàng Hà Nội có đủ `tel:` và Maps; khớp `DEF-ST-001` | Case mới Final |
| ST-011 | Yes | Không có bản ghi địa chỉ cửa hàng trùng lặp trong `Hồ Chí Minh` | Case mới Final |
| ST-012 | Yes | Bấm `"Hiển thị thông tin tất cả cửa hàng"` khôi phục danh sách toàn quốc | Case mới Final |
| ST-013 | Yes | Dropdown có `>50` tỉnh/thành và danh sách quận cập nhật theo tỉnh | Case mới Final |
| ST-014 | Yes | Acceptance ô tìm kiếm cửa hàng với `'zzzzqqq999'`; khớp `DEF-ST-002` | Case mới Final |
| ST-015 | Yes | Nhập `<b>test</b>` vào ô tìm kiếm cửa hàng không render HTML (XSS) | Case mới Final |
| ST-016 | Yes | Nhập chuỗi 5 khoảng trắng không gây treo hay lộ lỗi backend | Case mới Final |
| ST-017 | Yes | Nhập ký tự đặc biệt `@#$%^&*()[]{}` không gây crash giao diện | Case mới Final |
| ST-018 | Yes | Nhập biên 1 ký tự và 255 ký tự không gây HTTP 500/trắng trang | Case mới Final |
| ST-019 | Yes | 100% liên kết `a[href^="tel:"]` tại Hồ Chí Minh đúng định dạng `tel:0...` | Case mới Final |
| ST-020 | Yes | Acceptance `F5` sau khi lọc `HCM/Quận 1` giữ bộ lọc; khớp `DEF-ST-003` | Case mới Final |
| ST-021 | Yes | Điều hướng sang trang chủ `/` rồi `Back` về `/dia-chi-cua-hang` | Case mới Final |
| ST-022 | Yes | Đổi nhanh liên tiếp 3 tỉnh (`HCM -> Hà Nội -> Đà Nẵng`) đúng tỉnh cuối | Case mới Final |
| ST-023 | Yes | Mở 2 tab Store Locator lọc 2 tỉnh khác nhau độc lập không xung đột | Case mới Final |
| ST-024 | Yes | Acceptance link Google Maps Hà Nội không hardcode `saddr` TP.HCM và không cắt cụt `daddr`; khớp `DEF-ST-004` | Nâng cấp Final (05/12) |
| ST-025 | Yes | Responsive mobile 390×844 không tràn ngang | Case mới Final |

## Tổ chức, thực thi và thu kết quả

- Mỗi chức năng là một project Playwright độc lập (`pc`, `sf`, `st`) trong `playwright.config.js`, cho phép chạy riêng lẻ từng chức năng (`npm run test:pc`, `npm run test:sf`, `npm run test:st`) hoặc chạy toàn bộ bộ test cá nhân (`npm test`).
- Dùng web-first assertions (`expect(locator)...`, `expect.poll(...)`), xử lý popup voucher (`#subscriberEmail`), cookie và popup khuyến mãi qua `page.addLocatorHandler` trong `support/fixtures.cjs`; không dùng `force: true` để che lỗi giao diện và không nuốt lỗi để ép Pass.
- Mỗi lượt chạy qua `run-suite.cjs` tự tạo `Run ID` duy nhất (`final-YYYYMMDDHHMMSS-PID`), lưu log lệnh (`command.json`), mã băm mã nguồn (`source-hashes.json`), báo cáo Playwright HTML/JSON, file tổng hợp `execution-summary.json` (từ `support/summary-reporter.cjs`) tại `Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/<run-id>/` và ảnh chụp từng test tại `Envidence - Group15/23130216_QuachHongNhan/Integration/runs/<run-id>/screenshots/`.
- Phân loại mọi case `Failed`: kiểm tra lỗi selector/hydration/tiền đề so với lỗi thật của website; khi sửa script luôn giữ nguyên baseline run cũ và chạy targeted rerun với `Run ID` riêng, không cộng gộp nhiều lượt thành một lượt chạy duy nhất.
- Dừng tự động toàn bộ suite khi trang thông thường gặp HTTP 403/CAPTCHA (`support/site-guard.cjs`), trừ trường hợp được gắn nhãn tường minh `allow-boundary-403` cho phép thử biên 300 ký tự trên `SF-017` để không làm gián đoạn các test hợp lệ phía sau.

## Rủi ro và phần còn lại

| Rủi ro | Cách xử lý |
|---|---|
| Giá linh kiện, danh sách bài viết Sforum, tổng cửa hàng thay đổi động | Dùng assertion quan hệ và đối chiếu động (`tổng tiền = ∑ đơn giá × SL`, số thẻ khớp `.boxMap-store-count`), không ghi cứng giá trị tĩnh |
| Popup voucher `#subscriberEmail` và banner cookie xuất hiện ngẫu nhiên che nút bấm | Đóng bằng đúng nút UI qua `addLocatorHandler` trong `support/fixtures.cjs` và `BuildPcPage.dismissPromotion()` |
| Hydration chậm trên trang Sforum hoặc mạng chậm khi mở 8 modal Build PC | Tăng timeout hợp lý cho `PC-007..014` (150s) và hỗ trợ retry nhấn `Enter` một lần trong helper `find()` của Sforum |
| Phép thử biên 300 ký tự trên Sforum nhận HTTP 403 bảo trì từ edge/WAF | Cô lập ngoại lệ bằng annotation `allow-boundary-403` cho riêng `SF-017`, giữ chặt guard 403 cho mọi trang bình thường còn lại |
| Chức năng Store Locator trùng tên phạm vi với thành viên Lê Quang Huy trên `main` | Giữ đủ 3 chức năng theo phân công ASM8 của cá nhân và ghi chú rõ để nhóm điều phối khi tổng hợp báo cáo chung |

- [x] Hoàn thiện Function Analysis, Automation Plan, 86 Test Case ID và 71 khai báo test cho 3 chức năng (`pc`, `sf`, `st`).
- [x] Chuẩn hóa toàn bộ Workbook Test Cases (7 sheet, 14 cột A–N, công thức động) và Workbook Defects (7 cột, 2 dòng/defect) theo đúng mẫu nhóm.
- [x] Thực thi baseline toàn bộ 71 test (`final-20261202225613-13186`: 53 Passed, 15 Failed, 3 Skipped, 437,55s).
- [x] Triage 3 lỗi script/selector (`SF-022`, `ST-003`, `ST-012`), sửa đúng theo DOM thực và chạy targeted rerun (`final-20261202231053-13710`: 3/3 Passed, 14,41s).
- [x] Xác minh 12 defect thực tế (4 Build PC, 4 Sforum, 4 Store Locator) với đầy đủ ảnh chụp, log JSON và giữ 12 acceptance test ở trạng thái `Failed`.
- [x] Chạy kiểm chứng script demo bảo vệ `npm run demo:defect` cho `DEF-PC-001` (`REPRODUCED`, exit code `0`).
- [x] Đã đồng bộ dữ liệu cá nhân lên cả 3 bảng dùng chung Google Drive (`Group15_Defects.xlsm`, `Group15_FunctionAnalysis_TestDesign_TestCases.xlsm`, `Group15_Task_Assignment_Progress.xlsm`), tải báo cáo/minh chứng lên thư mục Drive chung, tạo Pull Request (`PR #16`, `PR #22`) vào `main` và tham gia chạy tích hợp toàn nhóm ngày 04/12/2026.

## Đối chiếu Final ngày 02/12/2026

Workbook [Group15_23130216_QuachHongNhan.xlsx](Group15_23130216_QuachHongNhan.xlsx) và 3 báo cáo HTML di động (`Build PC/index.html`, `Sforum/index.html`, `Store Locator/index.html`) phản ánh đúng **86 Test Case ID** với trạng thái mới nhất từng dòng là **71 Passed / 12 Failed / 3 Skipped** (nguồn từng dòng ghi rõ `Run ID` tương ứng giữa baseline `final-20261202225613-13186` và rerun `final-20261202231053-13710`). Chi tiết số liệu và phân tích lỗi trình bày tại [TestExecutionReport.md](TestExecutionReport.md) và [DefectAnalysis.md](DefectAnalysis.md).

```mermaid
flowchart LR
 A[Phân tích 3 chức năng PC/SF/ST] --> B[TestDesign và 86 test case]
 B --> C[Chọn case và tiền đề]
 C --> D[Chạy Playwright pc, sf, st]
 D --> E[HTML JSON ảnh log theo run]
 E --> F[Đối chiếu Actual với Expected]
 F --> G[Phân loại 12 defect và demo PC_001]
 G --> H[Đồng bộ báo cáo nhóm và PR main]
```

## Cấu trúc theo main ngày 02/12/2026

Mã nguồn đặt tại `Automation Testing Project - Group 15/23130216_QuachHongNhan/` (`Build PC/BuildPC.spec.mjs`, `Sforum/Sforum.spec.cjs`, `Store Locator/StoreLocator.spec.cjs`, `pages/`, `support/`, `test-data/`, `defects/`). Báo cáo/Excel/HTML đặt tại `Test Report - Group 15/23130216_QuachHongNhan/`; ảnh chụp và log đặt tại `Envidence - Group15/23130216_QuachHongNhan/` chia theo từng chức năng và `Integration/`.
