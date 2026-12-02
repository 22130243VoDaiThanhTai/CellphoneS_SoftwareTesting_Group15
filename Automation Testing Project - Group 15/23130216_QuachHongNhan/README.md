# Automation cá nhân — Quách Hồng Nhân, 23130216 (Group 15)

Thư mục này chứa mã nguồn Automation Testing (Playwright Test — JavaScript) cho **03 chức năng cá nhân** trên website CellphoneS (`https://cellphones.com.vn`), tuân thủ cấu trúc chuẩn `main` của Group 15:
1. **`Build PC/`** (`BuildPC.spec.mjs`) — Xây dựng và quản lý cấu hình PC (`/may-tinh-de-ban/build-pc.html`)
2. **`Sforum/`** (`Sforum.spec.cjs`) — Trang tin tức công nghệ Sforum (`/sforum`)
3. **`Store Locator/`** (`StoreLocator.spec.cjs`) — Tìm kiếm & tra cứu hệ thống cửa hàng (`/dia-chi-cua-hang`)

## 1. Cấu trúc thư mục
- `Build PC/`, `Sforum/`, `Store Locator/` — Các file test spec tách riêng theo chức năng.
- `pages/build-pc.mjs` — Page Object Model cho chức năng Build PC.
- `support/` — Fixture guard chống vượt 403/CAPTCHA, tự chụp ảnh bằng chứng (`fixtures.cjs`) và custom summary reporter (`summary-reporter.cjs`).
- `test-data/data.json` — Dữ liệu đầu vào dùng chung (không hardcode giá động hay thông tin nhạy cảm).

## 2. Cài đặt và chạy

Yêu cầu: Node.js `>= 20`, Google Chrome. Từ thư mục gốc của repository:

```bash
cd "Automation Testing Project - Group 15/23130216_QuachHongNhan"
npm install
npx playwright install chromium

# Kiểm tra danh sách test case được nhận diện
npm run test:list

# Chạy riêng từng chức năng
npm run test:pc
npm run test:sf
npm run test:st

# Chạy toàn bộ suite cá nhân (3 chức năng)
npm test
```

Cấu hình mặc định: 1 worker, `retries: 0`, hiển thị trình duyệt (`headless: false`), `locale: vi-VN`, viewport `1280x800`. `npm test` chỉ chạy phạm vi cá nhân (3 chức năng của `23130216`), không phải Full Suite toàn nhóm.

## 3. Quy tắc an toàn khi chạy trên website thực tế
- Không đặt đơn hàng thật, không thanh toán, không gửi dữ liệu làm ảnh hưởng đến người dùng khác.
- Không lưu thông tin đăng nhập/cookie vào repository.
- Gặp HTTP 403 hoặc CAPTCHA sẽ ghi nhận cờ chặn và dừng tự động, tuyệt đối không vượt chặn.

## 4. Liên kết báo cáo và minh chứng
- [Phân tích 3 chức năng (FunctionAnalysis.md)](<../../Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_FunctionAnalysis.md>)
- [Kế hoạch Automation (AutomationPlan.md)](<../../Test Report - Group 15/23130216_QuachHongNhan/23130216_QuachHongNhan_AutomationPlan.md>)
- [Workbook Test Cases (Excel)](<../../Test Report - Group 15/23130216_QuachHongNhan/Group15_23130216_QuachHongNhan.xlsx>)
- [Thư mục Minh chứng (Envidence - Group15)](<../../Envidence - Group15/23130216_QuachHongNhan/>)
- *(TestExecutionReport.md, DefectAnalysis.md và danh sách Defects sẽ được bổ sung sau khi chạy đợt Final và xác minh đầy đủ lỗi thực tế).*
