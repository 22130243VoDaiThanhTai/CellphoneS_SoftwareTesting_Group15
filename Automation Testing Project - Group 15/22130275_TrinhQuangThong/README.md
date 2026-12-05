# Automation cá nhân — Trịnh Quang Thông, 22130275

Theo hướng dẫn README trên main: script chia theo thành viên và chức năng. Ba thư mục Product Detail, Product Comparison, Product Review chứa28/25/30 test. Helper dùng chung ở support; dữ liệu ở test-data; không có bản script tổng trùng lặp.

## Cài đặt và chạy

Node.js>=20, Google Chrome. Từ thư mục repository:

```bash
cd "Automation Testing Project - Group 15/22130275_TrinhQuangThong"
npm ci
npx playwright install chromium
npm run test:list
npm run test:pd
npm run test:cp
npm run test:rv
npm test
```

`test:list` chỉ kiểm tra nhận diện. Một worker, retries0, có giao diện, vi-VN, mặc định1280x800. Case riêng mobile giữ390x844. `npm test` ở đây chỉ chạy phần cá nhân, không phải full suite nhóm. Chạy một chức năng: `npx playwright test "Product Comparison" --project=cp`.

## Phiên đăng nhập và giỏ

```bash
# Terminal1, trong thư mục script cá nhân:
npm run test:session
# Người dùng tự đăng nhập ở đúng tab runner; dùng lệnh có target ID do host in ra ở Terminal2.
# Mẫu lệnh Terminal2:
GROUP15_REVIEW_CDP=http://127.0.0.1:9337/ GROUP15_REVIEW_TARGET_ID=ID_TAB_DO_SESSION_HOST_IN_RA ALLOW_REVIEW_SESSION=1 ALLOW_CART=1 npm run test:account
```

Không xuất cookie/storageState, không lưu tài khoản/mật khẩu, không nối profile cá nhân. Chỉ bật giỏ khi có cho phép; kiểm tra xong khôi phục đúng sản phẩm/số lượng/checkbox. Không đặt hàng, thanh toán hoặc gửi review. Payload URL chủ động skip; ba validation RV giữ lý do skip. Dừng khi403/CAPTCHA, không vượt chặn.

## Báo cáo và demo

- [Báo cáo tổng hợp cá nhân](<../../Test Report - Group 15/22130275_TrinhQuangThong/TestExecutionReport.md>).
- [PD](<../../Test Report - Group 15/22130275_TrinhQuangThong/Product Detail/index.html>), [CP](<../../Test Report - Group 15/22130275_TrinhQuangThong/Product Comparison/index.html>), [RV](<../../Test Report - Group 15/22130275_TrinhQuangThong/Product Review/index.html>).
- Lượt mới sinh ở `../../Test Report - Group 15/22130275_TrinhQuangThong/Integration/runs/final-<run-id>/`. Native HTML mở bằng `npx playwright show-report <report-dir>`; HTML gọn lịch sử mở trực tiếp trong browser. Ảnh mới thuộc runtime cùng lượt, bản bàn giao đã chọn nằm trong Envidence theo chức năng.
- `npm run demo:defect`: demo **DEF-CP-001** bằng `defects/reproduce-compare.cjs`: chọn hai sản phẩm, xóa Pro trong bảng, quay lại PDP và mở bảng lại để đối chiếu đồng bộ. Không cần đăng nhập; không thao tác giỏ hoặc gửi form. Script dọn danh sách so sánh sau demo. Dùng dependency cục bộ `@playwright/test` sau `npm ci`, không cần đường dẫn tuyệt đối trên máy tác giả.
- Output CP001: `../../Envidence - Group15/22130275_TrinhQuangThong/Product Comparison/defect-demo/demo-cp001-<timestamp>/`, gồm bốn ảnh và `observation.json`. `REPRODUCED` là tái hiện defect, **không phải acceptance Passed**. Nếu không còn biểu hiện, ghi `NOT_REPRODUCED`; lỗi chuẩn bị/thao tác ghi `ERROR`. Không sửa bằng chứng lịch sử thành kết quả mới.
- `npm run demo:gallery`: giữ demo Escape cũ để đối chiếu lịch sử. Lượt kiểm tra ngày05/12/2026 không tái hiện; không dùng làm demo chính hiện tại. Output gallery ở `../../Envidence - Group15/22130275_TrinhQuangThong/Product Detail/defect-demo/`.
- Các demo không tự chạy trong acceptance suite. Mặc định Chrome có giao diện; có thể đặt `PW_CHANNEL=chromium` nếu muốn dùng Chromium đã cài. Dừng khi website chặn.

Ngày01/12/2026 chỉ tách file/cập nhật đường dẫn: kiểm tra cú pháp và nhận diện83 ID, không ghi thêm kết quả website. Kết quả được giữ đến16/11:81 Passed,1 Failed,1 Untested theo từng dòng, không phải một lượt83 case. JSON/log/ảnh lịch sử giữ nguyên byte; đường dẫn source/attachment cũ trong JSON là dấu vết lúc chạy, dùng liên kết HTML/Excel đã cập nhật để mở minh chứng.
