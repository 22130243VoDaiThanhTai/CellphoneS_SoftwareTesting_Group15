# Hướng Dẫn & Dàn Ý Nội Dung Presentation (Đủ 12/12 Mục) — Lê Quang Huy (22130100)

Tài liệu này tổng hợp sẵn nội dung cô đọng cho **đúng 12 mục** trong slide Final Presentation (theo yêu cầu Assignment 10) ở phần đóng góp cá nhân của **Lê Quang Huy (MSSV: 22130100)**.

---

## Mục 1. Project Introduction
- **Đề tài:** Kiểm thử tự động hệ thống thương mại điện tử **CellphoneS** (`Group 15`).
- **Mục tiêu:** Thực hành đầy đủ quy trình QA/Automation chuyên nghiệp từ phân tích nghiệp vụ, thiết kế Test Cases, lập kế hoạch tự động hóa, cài đặt script kiểm thử trên web thật đến phát hiện, phân tích lỗi và quản lý mã nguồn bằng Git/GitHub.
- **Phạm vi cá nhân:** **03 chức năng** (**81 Test Cases**), **11 Defect thật (`Verified`)** và **10 kịch bản giả lập rủi ro (`Simulated`)**.
- *File tham chiếu:* [22130100_LeQuangHuy_Project_Overview.md](22130100_LeQuangHuy_Project_Overview.md)

## Mục 2. Website Overview
- **Website kiểm thử:** `https://cellphones.com.vn/` (thương mại điện tử) & `https://smember.com.vn/` (cổng tài khoản thành viên SSO).
- **Kiến trúc liên quan 3 phân hệ phụ trách:**
  1. `Smember User Info`: Xác thực OAuth, quản lý hồ sơ và mật khẩu.
  2. `Address Book`: Quản lý danh bạ giao hàng phụ thuộc địa giới hành chính 3 cấp.
  3. `Store Locator` (`/dia-chi-cua-hang`): SPA dùng GraphQL (`LIST_PROVINCE`, `GetDataMap4d` – 186 cửa hàng) kết hợp SDK bản đồ `Map4D`.
- *File tham chiếu:* [22130100_LeQuangHuy_Project_Overview.md](22130100_LeQuangHuy_Project_Overview.md)

## Mục 3. Team Members & Work Distribution
- *(Nhóm trình bày bảng phân công chung của toàn nhóm; phần của **Lê Quang Huy – 22130100** gồm):*
  1. **AccountManagement (`ACC`):** 26 Test Cases (`PI-01..15`, `CP-01..11`).
  2. **AddressBook (`ADDR`):** 24 Test Cases (`ADDR-1..24`).
  3. **StoreLocator (`SL`):** 31 Test Cases (`SL-01..31`).

## Mục 4. Function Analysis
- Tóm tắt cho mỗi chức năng: **Mục đích – Luồng chính – Input/Output – Business Rules – Ngoại lệ**:
  - `ACC`: Khóa trường định danh (SĐT/Email/Ngày sinh), đồng bộ sửa họ tên/giới tính, đổi mật khẩu không cần OTP khi đã đăng nhập.
  - `ADDR`: Dropdown phụ thuộc Tỉnh → Quận → Phường, tự động gán mặc định địa chỉ đầu, chặn xóa địa chỉ mặc định.
  - `SL`: Lọc tỉnh/quận (đổi tỉnh reset quận), tìm kiếm đường/dấu/hoa thường/biên độ dài/ký tự đặc biệt/HTML text, bản đồ, đa tab, Geolocation, đồng bộ giỏ hàng, mobile.
- *File chi tiết:* [22130100_LeQuangHuy_FunctionAnalysis.md](22130100_LeQuangHuy_FunctionAnalysis.md)

## Mục 5. Test Design & Test Scenarios
- Áp dụng đầy đủ **8 kỹ thuật/nhóm tình huống** theo Assignment 10:
  - *Functional*, *Input Validation*, *Boundary Value* (`100/101` ký tự họ tên, `1/255/1000` ký tự tìm kiếm), *Business Logic* (đổi tỉnh reset quận, địa chỉ mặc định), *State Management* (F5, Back/Forward, Race Condition chọn nhanh, 2 tab độc lập), *Session & Auth* (đăng xuất ở tab khác, xóa cookie), *Integration* (bản đồ, SĐT `tel:`, Geolocation, giỏ hàng), *Responsive* (`390x844`).
- *File chi tiết:* Sheet `TestDesign` trong [Group15_22130100_LeQuangHuy.xlsx](Group15_22130100_LeQuangHuy.xlsx)

## Mục 6. Test Cases
- Tổng **81 Test Cases** có đầy đủ ID, Title, Function, Group/Priority, Preconditions, Test Steps, Test Data, Expected Result, Actual Result, Status, Evidence:
  - `AccountManagement`: **26** cases
  - `AddressBook`: **24** cases
  - `StoreLocator`: **31** cases
- *File chi tiết:* [Group15_22130100_LeQuangHuy.xlsx](Group15_22130100_LeQuangHuy.xlsx)

## Mục 7. Automation Test Plan
- **Chiến lược chọn tool & tổ chức dữ liệu:**
  - Dùng `.env` tách thông tin nhạy cảm (`CELLPHONES_PHONE`, `CELLPHONES_PASSWORD`), `.gitignore` chặn đẩy lên Git, mask toàn bộ dữ liệu tài khoản trong `.json` thành `${CELLPHONES_PHONE}` / `${CELLPHONES_PASSWORD}`.
  - Quy tắc an toàn trên web thật: Chỉ dùng tài khoản cá nhân, không đặt đơn thật (`SL-28` dừng ở giỏ và dọn giỏ), không brute-force hay tấn công chủ động.
  - Tự động thu thập ảnh theo từng TC (`STORE_LOCATOR_OpenPage_01.png`..`STORE_LOCATOR_NoDuplicate_31.png`), log & ảnh preview cho Defect (`DEF-01`..`DEF-11`), xuất HTML/CSV/JSON report.
- *File chi tiết:* [22130100_LeQuangHuy_AutomationPlan.md](22130100_LeQuangHuy_AutomationPlan.md)

## Mục 8. Automation Test Implementation
- **Điểm nổi bật (Chuyển đổi công cụ thực tế):**
  - Ban đầu triển khai `AccountManagement` (17 file `.json`) & `AddressBook` (20 file `.json`) trên **Ghost Inspector**, kết hợp viết **Python Playwright** (`test_account_management.py`, `test_address_book.py`) để tự động tái hiện sâu `DEF-01`..`DEF-10` kèm `log_image_generator.py` & `excel_reporter.py`.
  - Khi **Ghost Inspector hết hạn trial**, chức năng thứ 3 `StoreLocator` được viết hoàn toàn bằng **Python Playwright** ([test_store_locator.py](<../../Automation Testing Project - Group 15/22130100_LeQuangHuy/StoreLocator/test_store_locator.py>)) chạy toàn bộ 31 Test Cases trên Chromium thật (Desktop `1280x800`, Mobile `390x844`, multi-tab, Geolocation mock, và cart cleanup).
- *File chi tiết:* [README.md cá nhân](<../../Automation Testing Project - Group 15/22130100_LeQuangHuy/README.md>)

## Mục 9. GitHub Workflow & Project Integration
- **Nhánh cá nhân:** `QuangHuy` (đồng bộ với `main` của nhóm qua `git pull origin main`).
- **Quy trình chuẩn:** Tạo nhánh riêng → chia commit theo từng giai đoạn (*Test Cases & Docs* → *Scripts & Screenshots* → *Reports & Defects* → *Presentation Docs 12/12*) → Push lên `origin/QuangHuy` → Tạo Pull Request gộp vào `main`.
- Đảm bảo 0 file rác (`__pycache__/`) và 0 rò rỉ thông tin tài khoản (`.env`).
- *File chi tiết:* [22130100_LeQuangHuy_Project_Overview.md](22130100_LeQuangHuy_Project_Overview.md)

## Mục 10. Test Execution Results
- **Tổng hợp 81 Test Cases thực thi trên hệ thống thật:**
  - `AccountManagement`: **17 Passed | 1 Failed | 8 Skipped** (Pass Rate Executed: **94.44%**)
  - `AddressBook`: **19 Passed | 2 Failed | 3 Skipped** (Pass Rate Executed: **90.48%**)
  - `StoreLocator`: **10 Passed | 20 Failed | 1 Skipped** (Pass Rate Executed: **33.33%**, chạy ngày 02/12/2026)
  - **Tổng cá nhân:** **46 Passed | 23 Failed | 12 Skipped** (Pass Rate Executed: **66.67%**).
- *File chi tiết:* [TestExecutionReport.md](TestExecutionReport.md) + 3 báo cáo HTML tương tác (`AccountManagement_Test_Report.html`, `AddressBook_Test_Report.html`, `StoreLocator_Test_Report.html`).

## Mục 11. Defect Analysis & Reporting
- **Tách bạch nghiêm ngặt theo tính trung thực kiểm thử:**
  - **11 Defect thật (`Verified` – 9 High/P1, 2 Medium/P2):** `DEF-01`..`DEF-07` (`ACC`), `DEF-08`..`DEF-10` (`ADDR`), và **`DEF-11` (`StoreLocator`)** — lỗi thực tế `ReferenceError: map4d is not defined` khi `api.map4d.vn` timeout làm toàn bộ trang tra cứu cửa hàng kẹt ở spinner `.lds-ring`.
  - **10 Kịch bản Mô phỏng (`Pending Verification - Simulated`):** `SL-SIM-01`..`SL-SIM-10` tách ở sheet riêng `StoreLocator_Simulated`.
- **5 Defect tiêu biểu đã phân tích Root Cause & Suggested Fixes:** `DEF-11`, `DEF-01`, `DEF-02`, `DEF-03`, `DEF-08/DEF-10`.
- *File chi tiết:* [DefectAnalysis.md](DefectAnalysis.md), [22130100_LeQuangHuy_Defects.xlsx](22130100_LeQuangHuy_Defects.xlsx)

## Mục 12. Conclusion & Lessons Learned (Kết luận & Bài học kinh nghiệm)
- **Kết luận:** Hoàn thành 100% phạm vi 03 chức năng (81 Test Cases), xây dựng được quy trình tự động hóa chạy thật trên web CellphoneS/Smember, thu thập đầy đủ ảnh/log minh chứng, và phát hiện được lỗi thực tế có giá trị nghiệp vụ/kỹ thuật cao (`DEF-01`, `DEF-02`, `DEF-08`, `DEF-10`, và đặc biệt là `DEF-11`).
- **Bài học kinh nghiệm (Lessons Learned):**
  1. **Không phụ thuộc tuyệt đối vào công cụ thương mại:** Khi Ghost Inspector hết hạn trial, việc làm chủ **Python Playwright** giúp tiếp tục tự động hóa toàn bộ 31 cases `StoreLocator` linh hoạt hơn (giả lập Geolocation, đa tab, kiểm tra CSS responsive, trích xuất Network/Console).
  2. **Tư duy tách lỗi bên thứ ba (`DEF-11`):** Khi kiểm tra Network + Console, phát hiện dù API GraphQL trả HTTP 200 OK nhưng một ngoại lệ JS không được bắt (`map4d is not defined`) đã làm tê liệt toàn bộ UI — bài học quan trọng về **Graceful Degradation** và **Error Boundary** khi tích hợp SDK ngoài.
  3. **Kiểm thử nâng cao vượt ra ngoài Happy Path:** Các lỗi giá trị biên (`DEF-01`), Race Condition / Lost Update đa tab (`DEF-02`), thu hồi phiên sau đổi mật khẩu (`DEF-03`) hay double-click submit (`DEF-10`) chỉ lộ ra khi chủ động thiết kế test case đồng thời & trạng thái.
  4. **Kỷ luật bảo mật & trung thực dữ liệu kiểm thử:** Luôn tách thông tin đăng nhập ra `.env` + `.gitignore`, mask dữ liệu nhạy cảm trong file `.json` chia sẻ, không tự sửa Expected để ép Pass, và tách rạch ròi Defect thật (`Verified`) khỏi kịch bản giả lập (`Pending Verification`).
