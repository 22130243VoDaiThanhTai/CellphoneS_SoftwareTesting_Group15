# Automation cá nhân — Quách Hồng Nhân, 23130216

Theo cấu trúc nhánh `main` của Group 15: mã nguồn kiểm thử tự động chia theo thư mục thành viên và 3 thư mục chức năng phụ trách (`Build PC`, `Sforum`, `Store Locator`), phủ **86 Test Case ID** (`PC-001`..`PC-036`, `SF-001`..`SF-025`, `ST-001`..`ST-025`) qua **71 khai báo test Playwright**. Page Object nằm trong `pages/`, helper/reporter dùng chung nằm trong `support/`, dữ liệu kiểm thử trong `test-data/` và kịch bản tái hiện lỗi khi bảo vệ trong `defects/`.

## Cài đặt và chạy

Yêu cầu: Node.js `>= 20`, trình duyệt Chromium của Playwright (hoặc Google Chrome khi truyền `PW_CHANNEL=chrome`). Từ thư mục gốc repository:

```bash
cd "Automation Testing Project - Group 15/23130216_QuachHongNhan"
npm ci
npx playwright install chromium
npm run test:list
npm run test:pc
npm run test:sf
npm run test:st
npm test
```

- `npm run test:list` chỉ kiểm tra nhận diện đủ 71 khai báo test trong 3 file spec (không truy cập mạng).
- Cấu hình mặc định: `1 worker`, `retries: 0`, locale `vi-VN`, viewport `1280×800` (các case responsive mobile dùng `390×844`). Hỗ trợ chạy headless bằng tiền tố `PW_HEADLESS=1` (ví dụ `PW_HEADLESS=1 npm test`).
- `npm test` tại thư mục này chỉ chạy bộ kịch bản cá nhân của thành viên `23130216_QuachHongNhan`, không phải Full Suite toàn nhóm.
- Chạy một chức năng riêng lẻ: `npx playwright test "Sforum" --project=sf` hoặc `npm run test:st`.

## Ràng buộc an toàn

- Toàn bộ 3 chức năng chỉ kiểm thử luồng khách công khai trên `https://cellphones.com.vn`; không lưu mật khẩu, không xuất cookie/`storageState`, không đặt hàng hay thanh toán.
- Ba case thiếu tiền đề trên UI online hiện hành (`PC-024`, `PC-027`, `PC-028`) được đánh dấu `test.skip` có lý do tường minh.
- Guard tự động trong `support/fixtures.cjs` dừng các test còn lại khi trang thông thường gặp HTTP 403/CAPTCHA; không tự động thử lại hay vượt chặn.
- Mười hai acceptance test tương ứng 12 defect thực tế (`G15_23130216_PC_001..004`, `SF_001..004`, `ST_001..004`) giữ nguyên kỳ vọng chuẩn nên báo `Failed` trung thực; không hạ assertion để ép `Pass`.

## Báo cáo và demo

- [Báo cáo thực thi cá nhân](<../../Test Report - Group 15/23130216_QuachHongNhan/TestExecutionReport.md>)
- [Phân tích lỗi (12 Defects)](<../../Test Report - Group 15/23130216_QuachHongNhan/DefectAnalysis.md>)
- [Phân tích chức năng](<../../Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_FunctionAnalysis.md>)
- [Kế hoạch Automation](<../../Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_AutomationPlan.md>)
- Báo cáo HTML di động theo từng chức năng: [Build PC](<../../Test Report - Group 15/23130216_QuachHongNhan/Build PC/index.html>), [Sforum](<../../Test Report - Group 15/23130216_QuachHongNhan/Sforum/index.html>), [Store Locator](<../../Test Report - Group 15/23130216_QuachHongNhan/Store Locator/index.html>)
- Lượt chạy mới sinh HTML/JSON tại `../../Test Report - Group 15/23130216_QuachHongNhan/Integration/runs/final-<run-id>/` và ảnh chụp tại `../../Envidence - Group15/23130216_QuachHongNhan/Integration/runs/final-<run-id>/`.
- Demo tái hiện defect khi bảo vệ: chạy `npm run demo:defect` (hoặc `PW_HEADLESS=1 npm run demo:defect`) để tái hiện trực tiếp lỗi `G15_23130216_PC_001` (tìm kiếm tên CPU chính xác trong Build PC). Kết quả và ảnh chụp lưu tại `../../Envidence - Group15/23130216_QuachHongNhan/Build PC/defect-demo/`. Demo in `REPRODUCED` không làm thay đổi trạng thái `Failed` của acceptance case `PC-025`.
