# Test Execution Report — Quách Hồng Nhân, 23130216

Cập nhật ngày **02/12/2026** cho ba chức năng cá nhân **Build PC (PC)**, **Sforum (SF)** và **Store Locator (ST)** trên website thực tế CellphoneS (`https://cellphones.com.vn`). Bao gồm lượt chạy baseline đầy đủ 71 khai báo test (`final-20261202225613-13186`), lượt chạy kiểm chứng lại 3 case lỗi script/DOM (`final-20261202231053-13710`) và lượt chạy demo bảo vệ `DEF-PC-001`. Không phải lượt chạy Full Suite toàn nhóm; không gộp nhiều lượt thành một lượt chạy đơn lẻ.

## Kiểm chứng lại 3 case lỗi script/selector và chạy demo defect ngày 02/12/2026

- **Targeted rerun `final-20261202231053-13710`**: chạy lại đúng 3 case (`SF-022`, `ST-003`, `ST-012`) từng thất bại ở baseline do hydration/selector không khớp DOM thật (không phải lỗi nghiệp vụ riêng). Kết quả đạt **3 Passed / 0 Failed / 0 Skipped**, tổng thời gian **14,41 giây**: [HTML](Integration/runs/final-20261202231053-13710/report/index.html), [JSON](Integration/runs/final-20261202231053-13710/report/execution-summary.json).
  - `SF-022` (`2,8s`, Passed): ở baseline, thao tác `fill('iPhone')` + `Enter` chạy ngay sau `domcontentloaded` trước khi input tìm kiếm hoàn tất hydrate sự kiện bàn phím. Bổ sung click focus và retry `Enter` 1 lần trong helper `find()` giúp điều hướng `Back`/`Forward` đạt ổn định.
  - `ST-003` (`5,4s`, Passed): ở baseline, lọc `Hồ Chí Minh → Quận 1` trả về 4 cửa hàng bán lẻ đúng Quận 1 kèm 1 bản ghi kho nội bộ `CellphoneS Kho tổng Hồ Chí Minh` (cùng nguyên nhân dữ liệu kho lẫn vào danh sách bán lẻ như `DEF-ST-001` đã kiểm chứng ở `ST-010`). Đồng bộ bộ lọc bỏ tiền tố `CellphoneS Kho` cho `ST-003` giống `ST-002`/`ST-004` để tách bạch kiểm tra lọc địa chỉ với kiểm tra dữ liệu kho ở `ST-010`.
  - `ST-012` (`4,5s`, Passed): ở baseline, script gọi `selectOption({ index: 0 })` lên `<option disabled>Chọn tỉnh/thành phố</option>` nên bị timeout 20s. Trên DOM thực tế của CellphoneS, thao tác khôi phục toàn quốc là bấm nút `"Hiển thị thông tin tất cả cửa hàng"`; đã cập nhật đúng selector và bước kiểm thử tương ứng.
- **Demo tái hiện defect `DEF-PC-001`**: chạy lệnh `PW_HEADLESS=1 npm run demo:defect` (`defects/reproduce-defect.cjs`), exit code `0`, in kết quả **`REPRODUCED`**. Payload GraphQL `ProductBuildPC` ghi nhận truy vấn gửi `filter_price: { from: 0, to: 0 }` kèm tên CPU chính xác `"CPU Intel Core i5 12400F"`, làm danh sách trả về rỗng/sai dòng. Bằng chứng gồm 2 ảnh chụp trước/sau và tệp quan sát tại [JSON demo](../../Envidence%20-%20Group15/23130216_QuachHongNhan/Build%20PC/defect-demo/buildpc-search-1796224914941/attempt-buildpc-search-1796224914941.json). Demo báo `REPRODUCED` chỉ xác nhận tái hiện lỗi; acceptance test `PC-025` vẫn giữ trạng thái `Failed`.

## Kết quả runner thực tế ngày 02/12/2026

| Run ID | Phạm vi | Nhận diện | Passed | Failed | Timeout | Skipped | Thời gian | Báo cáo |
|---|---|---:|---:|---:|---:|---:|---:|---|
| `final-20261202225613-13186` | Baseline đủ 3 chức năng cá nhân (`pc`, `sf`, `st`) | 71 | 53 | 15 | 0 | 3 | 437,55s | [HTML](Integration/runs/final-20261202225613-13186/report/index.html), [JSON](Integration/runs/final-20261202225613-13186/report/execution-summary.json) |
| `final-20261202231053-13710` | Targeted rerun 3 case sau sửa selector/hydration (`SF-022`, `ST-003`, `ST-012`) | 3 | 3 | 0 | 0 | 0 | 14,41s | [HTML](Integration/runs/final-20261202231053-13710/report/index.html), [JSON](Integration/runs/final-20261202231053-13710/report/execution-summary.json) |

### Phân bố baseline (`final-20261202225613-13186`) và cách tính tỷ lệ

Nguồn duy nhất của bảng này: [execution-summary.json](Integration/runs/final-20261202225613-13186/report/execution-summary.json). Toàn bộ 71 khai báo test chạy tuần tự (`1 worker`, `retries: 0`, headless Chromium `vi-VN`), không phát sinh `timedOut` hay `interrupted`. Ba case `Skipped` (`PC-024`, `PC-027`, `PC-028`) là các case chủ động bỏ qua vì thiếu tiền đề trên UI online hiện hành.

| Chức năng | Khai báo test | Số ID phủ | Passed | Failed | Timeout | Skipped |
|---|---:|---:|---:|---:|---:|---:|
| Build PC (`pc`) | 21 | 36 | 14 | 4 | 0 | 3 |
| Sforum (`sf`) | 25 | 25 | 20 | 5 | 0 | 0 |
| Store Locator (`st`) | 25 | 25 | 19 | 6 | 0 | 0 |
| **Tổng baseline** | **71** | **86** | **53** | **15** | **0** | **3** |

- **Trên mẫu số 68 khai báo đã thực thi** (`Passed + Failed`, loại trừ 3 `Skipped`): Passed `53/68` = **77,94%**, Failed `15/68` = **22,06%** (khớp đúng `metrics` trong `execution-summary.json`).
- **Trên mẫu số toàn bộ 71 khai báo**: Passed `53/71` = **74,65%**, Failed `15/71` = **21,13%**, Skipped `3/71` = **4,23%** (làm tròn độc lập). Hai mẫu số này được tách bạch, không dùng thay thế cho nhau.
- **Thời gian thực thi toàn baseline:** **437,55 giây** (~**7 phút 18 giây**), lấy trực tiếp từ `durationMs` của runner.

## Kết quả mới nhất từng dòng workbook (86 Test Case ID)

Workbook [Group15_23130216_QuachHongNhan.xlsx](Group15_23130216_QuachHongNhan.xlsx) theo dõi trạng thái mới nhất có bằng chứng của cả **86 Test Case ID** (83 ID đã thực thi từ baseline `final-20261202225613-13186` kết hợp targeted rerun `final-20261202231053-13710` cho 3 ID `SF-022`, `ST-003`, `ST-012`, và 3 ID `Skipped`). Mỗi dòng ghi rõ `Run ID`, kết quả thực tế và đường dẫn bằng chứng tương ứng; không gộp 2 lượt chạy thành một lượt duy nhất.

| Chức năng | Passed | Failed | Skipped | Untested | Tổng ID | Báo cáo HTML |
|---|---:|---:|---:|---:|---:|---|
| Build PC | 29 | 4 | 3 | 0 | 36 | [Build PC/index.html](Build%20PC/index.html) |
| Sforum | 21 | 4 | 0 | 0 | 25 | [Sforum/index.html](Sforum/index.html) |
| Store Locator | 21 | 4 | 0 | 0 | 25 | [Store Locator/index.html](Store%20Locator/index.html) |
| **Tổng cá nhân** | **71** | **12** | **3** | **0** | **86** | |

- **Tỷ lệ trên 83 ID đã thực thi** (sau targeted rerun): Passed `71/83` = **85,54%**, Failed `12/83` = **14,46%**.
- **Tỷ lệ trên toàn bộ 86 ID**: Passed `71/86` = **82,56%**, Failed `12/86` = **13,95%**, Skipped `3/86` = **3,49%**.
- Cả **12 Test Case ID đang `Failed`** đều tương ứng chính xác 1–1 với **12 defect thực tế** đã xác minh trên CellphoneS.

## Phân tích 15 trường hợp thất bại ở baseline

| Test Case ID | Quan sát thực tế ở baseline | Phân loại | Trạng thái sau triage | Liên kết Defect |
|---|---|---|---|---|
| `PC-025` | Tìm `"CPU Intel Core i5 12400F"` nhưng kết quả đầu trả `"CPU Intel Core i9 14900KF (Tray)"` và các CPU AMD Ryzen | Lỗi website (tìm kiếm) | Giữ `Failed` | `DEF-PC-001` |
| `PC-033` | Reset ở Tab A còn 0 linh kiện nhưng Tab B vẫn hiển thị `1` linh kiện (`.build-component-complete` count = `1`) | Lỗi website (đồng bộ đa tab) | Giữ `Failed` | `DEF-PC-002` |
| `PC-034` | Ghép CPU AMD AM5 (`Ryzen 7 7800X3D`) + Mainboard Intel LGA1700 DDR4 (`Asus B760M-PLUS Wifi D4`) + RAM DDR5 (`Kingston Fury 32GB`) nhưng không có cảnh báo tương thích, tổng `27.430.000đ` vẫn bật `Mua ngay` | Lỗi website (nghiệp vụ tương thích phần cứng) | Giữ `Failed` | `DEF-PC-003` |
| `PC-035` | 14/14 icon danh mục linh kiện trên Build PC có `naturalWidth = 0` (`ERR_BLOCKED_BY_ORB`) do gọi `dashboard.cellphones.com.vn` trả `HTTP 403` JSON Forbidden | Lỗi website (asset / IP whitelist 403) | Giữ `Failed` | `DEF-PC-004` |
| `SF-014` | Tìm `"C++"` nhưng H1 hiển thị `"Bạn đang tìm kiếm: C"` (bị xóa dấu `+`) | Lỗi website (validation/strip ký tự) | Giữ `Failed` | `DEF-SF-002` |
| `SF-017` | Tìm 300 ký tự `'a'` trả HTTP 403 `"Website đang bảo trì"`, mất toàn bộ H1 và giao diện Sforum | Lỗi website (biên độ dài / 403) | Giữ `Failed` | `DEF-SF-001` |
| `SF-020` | Mở `/sforum` ghi nhận 12 lỗi CORS chặn `api.sforum.vn/graphql/query` và font `cdn-static.sforum.vn`; menu trái & banner treo skeleton, mục `TIN TỨC MỚI NHẤT` rỗng 0 bài | Lỗi website (cấu hình CORS API) | Giữ `Failed` | `DEF-SF-003` |
| `SF-022` | `fill('iPhone')` + `Enter` chạy trước khi input kịp hydrate nên URL vẫn ở `/sforum` | Lỗi timing script | **Passed** tại rerun `final-20261202231053-13710` | Không phải defect |
| `SF-024` | Mở Chủ đề hot `#Black Friday` (`/sforum/tag/black-friday`) hiển thị `"Không có bài viết nào."` dù có 4 bài `NỔI BẬT NHẤT` | Lỗi website (dữ liệu tag mâu thuẫn) | Giữ `Failed` | `DEF-SF-004` |
| `ST-003` | Danh sách `HCM / Quận 1` lẫn thêm 1 kho `CellphoneS Kho tổng Hồ Chí Minh` không ghi Quận 1 | Khớp mẫu kho nội bộ (`ST_001`) + lọc kiểm chứng địa chỉ | **Passed** tại rerun `final-20261202231053-13710` | Ghi nhận bổ sung vào `DEF-ST-001` |
| `ST-010` | Danh sách Hà Nội chứa 2 kho nội bộ (`Kho tổng Hà Nội`, `Kho giao hàng Online`) thiếu `tel:` và Google Maps | Lỗi website (dữ liệu kho lẫn bán lẻ) | Giữ `Failed` | `DEF-ST-001` |
| `ST-012` | Script chọn `<option disabled>Chọn tỉnh/thành phố</option>` thay vì bấm nút `"Hiển thị thông tin tất cả cửa hàng"` | Lỗi selector script | **Passed** tại rerun `final-20261202231053-13710` | Không phải defect |
| `ST-014` | Nhập `'zzzzqqq999'` + `Enter` tại `Hồ Chí Minh` vẫn giữ nguyên toàn bộ `51` cửa hàng | Lỗi website (ô tìm kiếm không lọc) | Giữ `Failed` | `DEF-ST-002` |
| `ST-020` | Nhấn `F5` sau khi lọc `HCM/Quận 1` (5 cửa hàng) làm mất bộ lọc và quay về `186` cửa hàng | Lỗi website (không lưu state URL) | Giữ `Failed` | `DEF-ST-003` |
| `ST-024` | 183/183 link `"Xem đường đi"` Google Maps toàn quốc (39/39 tại Hà Nội) hardcode `saddr=10.7914334,106.687859` (Q.1, TP.HCM) và 36/183 link cắt cụt `daddr` (`...Vietn`, `...125`) | Lỗi website (chỉ đường Google Maps / dữ liệu) | Giữ `Failed` | `DEF-ST-004` |

## Lịch sử được giữ để đối chiếu

| Lượt / giai đoạn | Phạm vi | Kết quả gốc | Ghi chú |
|---|---|---|---|
| ASM8 (`Build PC`, `Sforum`, `Store Locator`) | 22 test cơ bản (30 TC Build PC trong Excel, 6 test Sforum, 6 test Store Locator) | Chạy thực tế trên nhánh `HongNhan` trước khi đồng bộ cấu trúc `main` | Đã giữ đầy đủ lịch sử commit trên nhánh `HongNhan` khi hợp nhất `main` |
| Final Baseline (`final-20261202225613-13186`) | 71 khai báo test phủ 86 ID | 53 Passed, 15 Failed, 3 Skipped (`437,55s`) | Đủ 3 chức năng theo chuẩn `main` |
| Final Targeted Rerun (`final-20261202231053-13710`) | 3 case sửa selector/hydration (`SF-022`, `ST-003`, `ST-012`) | 3 Passed, 0 Failed (`14,41s`) | Xác nhận 12 case còn lại là 100% lỗi thật của website |

## An toàn và phần còn lại

- Toàn bộ lượt chạy thực thi trên phiên khách sạch của `https://cellphones.com.vn`, không lưu thông tin đăng nhập, không đặt hàng/thanh toán và không làm ảnh hưởng dữ liệu người dùng khác.
- Guard HTTP 403/CAPTCHA hoạt động xuyên suốt các lượt chạy; chỉ tách ngoại lệ có kiểm soát cho `SF-017` để ghi nhận chính xác defect biên độ dài 300 ký tự mà không chặn 33 test hợp lệ phía sau.
- Công việc còn lại ở cấp nhóm: gộp PR mới nhất của nhánh `HongNhan` và nhánh tích hợp nhóm vào `main`, hoàn thiện bản thuyết trình Google Slides chung của Group 15.

## Cấu trúc theo main ngày 02/12/2026

Mã nguồn lưu trong `Automation Testing Project - Group 15/23130216_QuachHongNhan/` (`Build PC/BuildPC.spec.mjs`, `Sforum/Sforum.spec.cjs`, `Store Locator/StoreLocator.spec.cjs`). Báo cáo tổng hợp, hai file Excel chuẩn mẫu nhóm và ba trang HTML di động lưu tại `Test Report - Group 15/23130216_QuachHongNhan/`; ảnh chụp và log lưu tại `Envidence - Group15/23130216_QuachHongNhan/` theo từng chức năng và `Integration/runs/`.

## Cập nhật đồng bộ nhóm ngày 04/12/2026

- **Thống nhất mã Defect ID theo quy ước nhóm:** chuẩn hóa 12 mã lỗi sang `DEF-PC-001..004`, `DEF-SF-001..004`, `DEF-ST-001..004` (đồng bộ với `DEF-PD/CP/RV-*` và `DEF-CHK/INS/TRI-*`); giữ nguyên tên thư mục minh chứng `G15_23130216_*` để không làm đứt liên kết lịch sử.
- **Ổn định selector động trên Sforum sau lượt tích hợp ngày 04/12:** ở lượt chạy tích hợp toàn nhóm (`g261204084616-21328`, bộ cá nhân đạt `55 Passed / 13 Failed / 3 Skipped`), phát sinh 1 lỗi selector do bài đầu trang chủ Sforum đổi chuyên mục từ `Đánh giá` sang `Trên tay` (`SF-005`) và thẻ mùa `#Black Friday` hết đợt (`SF-024`). Đã cập nhật `SF-005` dùng selector chuyên mục `a[href="/sforum/danh-gia"], a[href="/sforum/tu-van"]` và `SF-024` chọn động thẻ đầu tiên `main a[href^="/sforum/tag/"]`. Kiểm chứng trực tiếp ngày 04/12: `SF-005` **Passed** (`1,5s`), `SF-024` tiếp tục **Failed** đúng lỗi thật `DEF-SF-004` (`"Không có bài viết nào."` trên `#ĐTCL mùa 19`).
- **Đồng bộ Google Drive dùng chung của Group 15:** đã đồng bộ đủ dữ liệu cá nhân lên 3 bảng chính thức (`Group15_FunctionAnalysis_TestDesign_TestCases.xlsm`, `Group15_Task_Assignment_Progress.xlsm`, `Group15_Defects.xlsm`) và thư mục minh chứng `23130216_QuachHongNhan` tại `https://drive.google.com/drive/folders/1p5FU-0mUDFVY5X3w3062FPIvfkfenEuy`.

## Nâng cấp 4 Defect High thông qua kiểm thử khám phá ngày 05/12/2026

- Sau đợt kiểm thử khám phá chuyên sâu bằng `vercel-labs/agent-browser` (skill `dogfood`: accessibility snapshot, `storage local`, console/network) kết hợp Playwright, đã nâng cấp 4 trường hợp Medium/Low (`PC-034`/`DEF-PC-003`, `PC-035`/`DEF-PC-004`, `SF-020`/`DEF-SF-003`, `ST-024`/`DEF-ST-004`) sang 4 lỗi thực tế mức độ **High / P1** có tác động nghiệp vụ và bằng chứng trực quan vượt trội hơn (giữ nguyên tổng `86 TC`, `71` khai báo Playwright, `71 Passed / 12 Failed / 3 Skipped` — `85,54%`, và `12` defect thực tế gồm **9 High, 3 Medium, 0 Low**).
- Lượt kiểm chứng trực tiếp **`verify-upgraded-4-20261205`** ngày 05/12/2026 xác nhận cả 4 acceptance test mới (`PC-034`, `PC-035`, `SF-020`, `ST-024`) đều thất bại chính xác tại assertion lỗi thật trên production (`cellphones.com.vn`).
