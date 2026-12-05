# Automation Testing Cá Nhân — Lê Quang Huy (22130100), Group 15

Thư mục này chứa toàn bộ Automation Test Scripts và công cụ xuất báo cáo/minh chứng cho **03 chức năng cá nhân (81 Test Cases)** trên website **CellphoneS & Smember** (`https://cellphones.com.vn`).

## 1. Cấu Trúc Thư Mục
- `AccountManagement/` — Kịch bản Python Playwright kiểm thử Thông tin cá nhân & Đổi mật khẩu (`DEF-01`..`DEF-07`, `PI-01..15`, `CP-01..11`).
- `AddressBook/` — Kịch bản Python Playwright kiểm thử Sổ địa chỉ giao hàng (`DEF-08`..`DEF-10`, `ADDR-1..24`).
- `Promotions/` — Kịch bản Python Playwright kiểm thử Danh sách Khuyến mãi (`PROMO-01..31` tại `https://cellphones.com.vn/danh-sach-khuyen-mai` + `demo_live_test.py`).
- `Defects/` — File tổng hợp Defect Excel (`22130100_LeQuangHuy_Defects.xlsx`) & Markdown (`22130100_LeQuangHuy_Defect_Report.md`).
- `Evidence/` — Ảnh UI & log terminal sinh tự động từ bộ chạy Defect.
- `run_defects_and_report.py`, `excel_reporter.py`, `log_image_generator.py` — Script tổng hợp chạy Defect và nhúng ảnh preview vào Excel.
- `.env` *(được `.gitignore` bỏ qua, không push lên GitHub)* — Chứa `CELLPHONES_PHONE`, `CELLPHONES_PASSWORD` dùng riêng cho tài khoản kiểm thử cá nhân.

---

## 2. Yêu Cầu Môi Trường & Cài Đặt
- **Python:** 3.11+ (đã kiểm thử với Python 3.13)
- **Thư viện:** `playwright`, `openpyxl`, `Pillow`

```bash
pip install playwright openpyxl pillow
playwright install chromium
```

Tạo file `.env` trong `Automation Testing Project - Group 15/22130100_LeQuangHuy/.env` với nội dung mẫu:
```env
CELLPHONES_PHONE=<sdt_tai_khoan_test_cua_ban>
CELLPHONES_PASSWORD=<mat_khau_tai_khoan_test_cua_ban>
```

---

## 3. Hướng Dẫn Chạy Script

Từ thư mục gốc của repository:

```bash
# 1. Chạy bộ Defect AccountManagement & AddressBook (DEF-01..DEF-10) và tự động cập nhật Excel/ảnh:
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/run_defects_and_report.py"

# 2. Chạy bộ 31 Test Cases chức năng Promotions (PROMO-01..PROMO-31) và chụp ảnh minh chứng:
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/test_promotions.py"

# 2b. Chạy demo trực tiếp nhanh (~25s, bật trình duyệt thấy rõ PROMO-03, PROMO-21, PROMO-31):
python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/demo_live_test.py"

# 3. Xuất lại toàn bộ HTML/CSV Test Report:
python "Test Report - Group 15/22130100_LeQuangHuy/generate_module_reports.py"
```

### Quy tắc an toàn khi chạy trên website thực tế
- Chỉ dùng tài khoản cá nhân khai báo trong `.env`, tuyệt đối không thao tác trên tài khoản người khác.
- Ở `PROMO-19..21`, chỉ dùng dữ liệu kiểm thử vô hại để xác minh validation phía client, không gửi spam đăng ký thật hay tạo đơn hàng thật.
- Không chạy brute-force hay chèn payload tấn công chủ động (SQL injection / XSS thực thi).

---

## 4. Liên Kết Báo Cáo & Minh Chứng
- [Báo cáo tổng hợp 3 chức năng (TestExecutionReport.md)](<../../Test Report - Group 15/22130100_LeQuangHuy/TestExecutionReport.md>)
- [Tổng quan dự án, Website & GitHub Workflow](<../../Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_Project_Overview.md>)
- [Phân tích 3 chức năng (FunctionAnalysis.md)](<../../Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_FunctionAnalysis.md>)
- [Kế hoạch Automation (AutomationPlan.md)](<../../Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_AutomationPlan.md>)
- [Phân tích Defect chuyên sâu & Đề xuất sửa (DefectAnalysis.md)](<../../Test Report - Group 15/22130100_LeQuangHuy/DefectAnalysis.md>)
- [Hướng dẫn & Dàn ý thuyết trình 12/12 mục (Presentation_Guide.md)](<../../Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_Presentation_Guide.md>)
- [Workbook 81 Test Cases (Excel)](<../../Test Report - Group 15/22130100_LeQuangHuy/Group15_22130100_LeQuangHuy.xlsx>)
- [Báo cáo HTML AccountManagement](<../../Test Report - Group 15/22130100_LeQuangHuy/AccountManagement/AccountManagement_Test_Report.html>)
- [Báo cáo HTML AddressBook](<../../Test Report - Group 15/22130100_LeQuangHuy/AddressBook/AddressBook_Test_Report.html>)
- [Báo cáo HTML Promotions](<../../Test Report - Group 15/22130100_LeQuangHuy/Promotions/Promotions_Test_Report.html>)
- [Báo cáo Defect & Kịch bản mô phỏng](<../../Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_Defect_Report.md>)
- [Thư mục Minh chứng (Envidence)](<../../Envidence - Group15/22130100_LeQuangHuy/>)

---

## 5. Quy Trình GitHub Cá Nhân (Branch `QuangHuy`)
- Mọi thay đổi cá nhân được quản lý riêng trong 3 thư mục `22130100_LeQuangHuy/`, commit theo từng giai đoạn trên nhánh `QuangHuy` (không sửa file thành viên khác, `.env` bị `.gitignore` chặn tuyệt đối).
- Quy trình tích hợp: `git fetch origin main` → đồng bộ nhánh `QuangHuy` → `git push origin QuangHuy` → tạo Pull Request từ `QuangHuy` vào `main`.
