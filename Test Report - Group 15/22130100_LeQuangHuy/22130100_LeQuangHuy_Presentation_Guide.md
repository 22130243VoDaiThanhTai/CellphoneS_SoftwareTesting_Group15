# Hướng Dẫn & Dàn Ý Nội Dung Presentation (Đủ 12/12 Mục) — Lê Quang Huy (22130100)

Tài liệu này tổng hợp sẵn nội dung cô đọng cho **đúng 12 mục** trong slide Final Presentation (theo yêu cầu Assignment 10) ở phần đóng góp cá nhân của **Lê Quang Huy (MSSV: 22130100)**.

---

## Mục 1. Project Introduction
- **Đề tài:** Kiểm thử tự động hệ thống thương mại điện tử **CellphoneS** (`Group 15`).
- **Mục tiêu:** Thực hành đầy đủ quy trình QA/Automation chuyên nghiệp từ phân tích nghiệp vụ, thiết kế Test Cases, lập kế hoạch tự động hóa, cài đặt script kiểm thử trên web thật đến phát hiện, phân tích lỗi và quản lý mã nguồn bằng Git/GitHub.
- **Phạm vi cá nhân:** **03 chức năng** (**81 Test Cases**), **12 Defect thật (`Verified`)** và **8 kịch bản giả lập rủi ro (`Simulated`)**.
- *File tham chiếu:* [22130100_LeQuangHuy_Project_Overview.md](22130100_LeQuangHuy_Project_Overview.md)

## Mục 2. Website Overview
- **Website kiểm thử:** `https://cellphones.com.vn/` (thương mại điện tử) & `https://smember.com.vn/` (cổng tài khoản thành viên SSO).
- **Kiến trúc liên quan 3 phân hệ phụ trách:**
  1. `Smember User Info`: Xác thực OAuth, quản lý hồ sơ và mật khẩu.
  2. `Address Book`: Quản lý danh bạ giao hàng phụ thuộc địa giới hành chính 3 cấp.
  3. `Promotions` (`/danh-sach-khuyen-mai`): Next.js App Router tải ưu đãi theo danh mục/bộ sưu tập, sắp xếp giá, tab thanh toán đối tác và form đăng ký nhận tin khuyến mãi.
- *File tham chiếu:* [22130100_LeQuangHuy_Project_Overview.md](22130100_LeQuangHuy_Project_Overview.md)

## Mục 3. Team Members & Work Distribution
- *(Nhóm trình bày bảng phân công chung của toàn nhóm; phần của **Lê Quang Huy – 22130100** gồm):*
  1. **AccountManagement (`ACC`):** 26 Test Cases (`PI-01..15`, `CP-01..11`).
  2. **AddressBook (`ADDR`):** 24 Test Cases (`ADDR-1..24`).
  3. **Promotions (`PROMO`):** 31 Test Cases (`PROMO-01..31`).

## Mục 4. Function Analysis
- Tóm tắt cho mỗi chức năng: **Mục đích – Luồng chính – Input/Output – Business Rules – Ngoại lệ**:
  - `ACC`: Khóa trường định danh (SĐT/Email/Ngày sinh), đồng bộ sửa họ tên/giới tính, đổi mật khẩu không cần OTP khi đã đăng nhập.
  - `ADDR`: Dropdown phụ thuộc Tỉnh → Quận → Phường, tự động gán mặc định địa chỉ đầu, chặn xóa địa chỉ mặc định.
  - `PROMO`: Lọc tab nhóm ngành/danh mục con (`LAPTOP`, `ĐIỆN THOẠI`, `MÁY TÍNH BẢNG`, `TẤT CẢ`), bộ sưu tập deal, sắp xếp `Giá Thấp - Cao` / `Cao - Thấp`, logic `%` giảm giá, validation form `ĐĂNG KÝ NGAY`, đa tab/F5, mobile `390x844` và kiểm tra Console/CORS.
- *File chi tiết:* [22130100_LeQuangHuy_FunctionAnalysis.md](22130100_LeQuangHuy_FunctionAnalysis.md)

## Mục 5. Test Design & Test Scenarios
- Áp dụng đầy đủ **8 kỹ thuật/nhóm tình huống** theo Assignment 10:
  - *Functional*, *Input Validation* (`abc-invalid`, `<b>test</b>`, khoảng trắng thừa), *Boundary Value* (`100/101` ký tự họ tên, Email `255` ký tự), *Business Logic* (sắp xếp giá số nguyên, `%` giảm giá, địa chỉ mặc định, checkbox điều khoản), *State Management* (F5, Back/Forward, Race Condition click nhanh 3 tab, 2 tab độc lập), *Session & Auth*, *Integration* (tab thanh toán, chi tiết SP) và *Responsive* (`390x844`).
- *File chi tiết:* Sheet `TestDesign` trong [Group15_22130100_LeQuangHuy.xlsx](Group15_22130100_LeQuangHuy.xlsx)

## Mục 6. Test Cases
- Tổng **81 Test Cases** có đầy đủ ID, Title, Function, Group/Priority, Preconditions, Test Steps, Test Data, Expected Result, Actual Result, Status, Evidence:
  - `AccountManagement`: **26** cases
  - `AddressBook`: **24** cases
  - `Promotions`: **31** cases
- *File chi tiết:* [Group15_22130100_LeQuangHuy.xlsx](Group15_22130100_LeQuangHuy.xlsx)

## Mục 7. Automation Test Plan
- **Chiến lược chọn tool & tổ chức dữ liệu:**
  - Dùng `.env` tách thông tin nhạy cảm (`CELLPHONES_PHONE`, `CELLPHONES_PASSWORD`), `.gitignore` chặn đẩy lên Git, mask dữ liệu trong `.json` thành `${CELLPHONES_PHONE}` / `${CELLPHONES_PASSWORD}`.
  - Quy tắc an toàn: Chỉ dùng tài khoản cá nhân, không spam gửi đăng ký thật hàng loạt hay đặt đơn hàng thật.
  - Tự động thu thập ảnh theo từng TC (`PROMOTIONS_<Action>_<NN>.png`), log & ảnh preview cho Defect (`DEF-01`..`DEF-12`), xuất HTML/CSV/JSON report.
- *File chi tiết:* [22130100_LeQuangHuy_AutomationPlan.md](22130100_LeQuangHuy_AutomationPlan.md)

## Mục 8. Automation Test Implementation
- **Điểm nổi bật (Chuyển đổi công cụ thực tế):**
  - Ban đầu triển khai `AccountManagement` (`17` file `.json`/`.mp4`) & `AddressBook` (`20` file `.json`/`.mp4`) trên **Ghost Inspector**, kết hợp viết **Python Playwright** (`test_account_management.py`, `test_address_book.py`) để tự động tái hiện `DEF-01`..`DEF-10` kèm `log_image_generator.py` & `excel_reporter.py`.
  - Khi **Ghost Inspector hết hạn trial**, chức năng thứ 3 `Promotions` được viết hoàn toàn bằng **Python Playwright** ([test_promotions.py](<../../Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/test_promotions.py>) và [demo_live_test.py](<../../Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/demo_live_test.py>)) chạy toàn bộ 31 Test Cases trên Chromium thật.
- *File chi tiết:* [README.md cá nhân](<../../Automation Testing Project - Group 15/22130100_LeQuangHuy/README.md>)

## Mục 9. GitHub Workflow & Project Integration
- **Nhánh cá nhân:** `QuangHuy` (đồng bộ với `main` của nhóm qua `git pull origin main`).
- **Quy trình chuẩn:** Chia commit theo giai đoạn trên nhánh `QuangHuy` → `git push origin QuangHuy` → Pull Request vào `main`. Đảm bảo 0 file rác (`__pycache__/`) và 0 rò rỉ `.env`.
- *File chi tiết:* [22130100_LeQuangHuy_Project_Overview.md](22130100_LeQuangHuy_Project_Overview.md)

## Mục 10. Test Execution Results
- **Tổng hợp 81 Test Cases thực thi trên hệ thống thật:**
  - `AccountManagement`: **17 Passed | 1 Failed | 8 Skipped** (Pass Rate Executed: **94.44%**)
  - `AddressBook`: **19 Passed | 2 Failed | 3 Skipped** (Pass Rate Executed: **90.48%**)
  - `Promotions`: **29 Passed | 2 Failed | 0 Skipped** (Pass Rate Executed: **93.55%**, chạy ngày 05/12/2026)
  - **Tổng cá nhân:** **65 Passed | 5 Failed | 11 Skipped** (Pass Rate Executed: **92.86%**).
- *File chi tiết:* [TestExecutionReport.md](TestExecutionReport.md) + 3 báo cáo HTML tương tác (`AccountManagement_Test_Report.html`, `AddressBook_Test_Report.html`, `Promotions_Test_Report.html`).

## Mục 11. Defect Analysis & Reporting
- **Tách bạch nghiêm ngặt theo tính trung thực kiểm thử:**
  - **12 Defect thật (`Verified` – 9 High/P1, 3 Medium/P2):** `DEF-01`..`DEF-07` (`ACC`), `DEF-08`..`DEF-10` (`ADDR`), **`DEF-11` (`PROMO-21`)** (form nhận tin KM vẫn gửi request khi bỏ tick điều khoản) và **`DEF-12` (`PROMO-31`)** (lỗi CORS `guest-token` & API `401` Console ở chế độ khách).
  - **8 Kịch bản Mô phỏng (`Pending Verification - Simulated`):** `PROMO-SIM-01`..`PROMO-SIM-08` tách ở sheet riêng `Promotions_Simulated`.
- *File chi tiết:* [DefectAnalysis.md](DefectAnalysis.md), [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx)

## Mục 12. Conclusion & Lessons Learned (Kết luận & Bài học kinh nghiệm)
- **Kết luận:** Hoàn thành 100% phạm vi 03 chức năng (81 Test Cases) không trùng lặp với thành viên khác, xây dựng bộ script tự động hóa Playwright + Ghost Inspector chạy thật trên web CellphoneS/Smember, thu thập đủ ảnh/log/video minh chứng 2x, và phát hiện được 12 defect thực tế giá trị (`DEF-01`, `DEF-02`, `DEF-08`, `DEF-10`, `DEF-11`, `DEF-12`).
- **Bài học kinh nghiệm (Lessons Learned):**
  1. **Linh hoạt chuyển đổi công cụ:** Khi Ghost Inspector hết hạn trial, việc chuyển sang **Python Playwright** giúp kiểm thử mượt các luồng phức tạp như đa tab, responsive `390x844`, sắp xếp số nguyên và audit Console/Network.
  2. **Kiểm thử vượt ra ngoài Happy Path:** Các lỗi biên (`DEF-01`), Race Condition / Lost Update đa tab (`DEF-02`), double-submit (`DEF-10`), hay bỏ tick checkbox điều khoản vẫn gửi API (`DEF-11`) chỉ lộ ra khi test các case phủ định & nghiệp vụ chặt chẽ.
  3. **Kiểm tra nền Console/Network (`DEF-12`):** Giao diện bên ngoài vẫn hiển thị bình thường không đồng nghĩa không có lỗi hệ thống — việc theo dõi DevTools phát hiện lỗi CORS & `401` giúp đội dev tối ưu hiệu năng và bảo mật.
  4. **Kỷ luật dữ liệu kiểm thử:** Tách `.env`, mask credentials trong `.json`/video, và tách rạch ròi Defect thật (`Verified`) khỏi kịch bản giả lập (`Pending Verification`).
