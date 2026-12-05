# Kịch Bản Thuyết Trình Cá Nhân (~5–6 Phút) — Lê Quang Huy (22130100)

> **Bản chi tiết đầy đủ để nhìn đọc & làm theo (10 TC chọn lọc + 4 Defect thật + Người trình bày cuối cùng):** xem [22130100_LeQuangHuy_BaoCao_ThuyetTrinh_CaNhan.md](22130100_LeQuangHuy_BaoCao_ThuyetTrinh_CaNhan.md).

- **Chế độ quay:** Bật webcam suốt phần trình bày, share màn hình (Google Sheets / Excel + VS Code + HTML Report).
- **Cảnh báo bảo mật:** **TUYỆT ĐỐI KHÔNG mở file `.env`** khi đang share màn hình.
- **Định dạng sử dụng bên dưới:**
  - `[MÀN HÌNH]` = Cửa sổ / sheet bạn bấm mở lúc đang nói.
  - `LỜI NÓI` = Lời đọc trực tiếp theo đúng ngữ điệu tự nhiên.

---

## 0. Lời chào (1 dòng ngắn — ~8 giây)

- `[MÀN HÌNH]` Mở sẵn workbook `Group15_22130100_LeQuangHuy.xlsx` (hoặc Google Sheets nhóm) tại sheet **`Test case List`**.
- **LỜI NÓI:**
  > *"Em chào cô và các bạn, em là Lê Quang Huy, MSSV 22130100 — thành viên trình bày phần cuối cùng của Nhóm 15. Sau đây em xin trình bày phần kiểm thử 3 chức năng cá nhân của em trên hệ thống CellphoneS và Smember."*

---

## 1. Giới thiệu 3 chức năng, Phân tích chức năng & Test Design (~45 giây)

- `[MÀN HÌNH]` Chỉ chuột lần lượt 3 dòng trên **`Test case List`**, rồi bấm sang sheet **`Function Analysis`**, sau đó bấm sang sheet **`TestDesign`**.
- **LỜI NÓI:**
  > *"Phần việc của em phụ trách 3 chức năng độc lập với tổng cộng **81 Test Cases**:
  > 1. **AccountManagement (`ACC` — 26 TC):** Quản lý thông tin cá nhân và đổi mật khẩu tại `smember.com.vn/user-info`.
  > 2. **AddressBook (`ADDR` — 24 TC):** Sổ địa chỉ giao hàng.
  > 3. **Promotions (`PROMO` — 31 TC):** Trang Danh sách Khuyến mãi tại `cellphones.com.vn/danh-sach-khuyen-mai`.
  >
  > Trong sheet **`Function Analysis`**, em đã phân tích đầy đủ mục đích, luồng xử lý, Input/Output và các **Business Rules** quan trọng — ví dụ AccountManagement khóa SĐT/Email/Ngày sinh chỉ đọc; AddressBook dropdown Tỉnh–Quận–Phường phụ thuộc phân cấp; còn Promotions phải sắp xếp đúng theo giá số, hiển thị chính xác mức giảm và bắt buộc kiểm tra điều khoản trước khi gửi form nhận tin.
  >
  > Từ đó em thiết kế đủ **81 dòng kịch bản** trong sheet **`TestDesign`**, bao phủ đầy đủ các kỹ thuật: Positive, Negative, Input Validation, Boundary Value, Business Logic, State Management, Auth/Session, Integration và Responsive."*

---

## 2. Trình bày các Test Case tiêu biểu (đủ 6 nhóm theo yêu cầu — ~1 phút 20 giây)

- `[MÀN HÌNH]` Bấm lần lượt sang 3 sheet **`AccountManagement`**, **`AddressBook`**, **`Promotions`** và rà chuột vào đúng các mã TC bên dưới:
- **LỜI NÓI:**
  > *"Để gọn thời gian, em xin trình bày các Test Case tiêu biểu đại diện cho đủ 6 nhóm kiểm thử:*
  >
  > 1. **Positive Testing:** Ở `AccountManagement` có `PI-05` cập nhật họ tên tiếng Việt có dấu; ở `AddressBook` có `ADDR-5` thêm địa chỉ hợp lệ; ở `Promotions` có `PROMO-03` lọc khuyến mãi Laptop (hiển thị 20 sản phẩm Laptop) — các case này đều **Pass**.
  > 2. **Negative Testing & Input Validation:** Có `PI-06` để trống họ tên, `ADDR-8` bỏ trống toàn bộ trường form địa chỉ, `PROMO-16` nhập Email sai định dạng (`abc-invalid`) báo đúng `"Bạn chưa điền đúng email"`, và `PROMO-18` nhập chuỗi thẻ HTML `<b>test</b>` vẫn giữ nguyên dạng text thường — đều **Pass**.
  > 3. **Boundary Value Testing:** Có `PROMO-19` kiểm tra biên Email dài 255 ký tự vẫn xử lý an toàn (**Pass**); nhưng ở `PI-09` kiểm tra biên họ tên 100/101 ký tự `'A'` thì bị **Fail** → `DEF-01`.
  > 4. **Business Logic Testing:** Có `PROMO-09` & `PROMO-10` sắp xếp giá Thấp-Cao và Cao-Thấp đúng thứ tự số (**Pass**); tuy nhiên `ADDR-14` thêm địa chỉ trùng lặp hoàn toàn vẫn cho lưu (**Fail** → `DEF-08`), và `PROMO-21` bỏ tick checkbox đồng ý Chính sách bảo mật nhưng form nhận tin KM vẫn gửi request lên server (**Fail** → `DEF-11`).
  > 5. **State Management & Exception:** Có `PROMO-26` click nhanh liên tiếp 3 danh mục chống Race Condition và `PROMO-27` mở 2 tab độc lập đều **Pass**; còn `ADDR-20` đổi địa chỉ mặc định bị chậm đồng bộ (**Fail** → `DEF-09`), và `PROMO-31` kiểm tra Console/Network trang khách phát hiện lỗi CORS & API 401 nền (**Fail** → `DEF-12`)."*

---

## 3. Automation Script, Cách chạy, Test Data & Kết quả thực thi (~1 phút)

- `[MÀN HÌNH]` Chuyển sang **VS Code** mở folder `Automation Testing Project - Group 15/22130100_LeQuangHuy/` (click nhanh `Promotions/test_promotions.py`, `Promotions/demo_live_test.py` và `run_defects_and_report.py`, **KHÔNG mở `.env`**). Sau đó mở **sheet `Test Report`** (hoặc `Promotions_Test_Report.html`).
- **LỜI NÓI:**
  > *"Về Automation, 2 chức năng đầu `AccountManagement` (`17` file) và `AddressBook` (`20` file) được triển khai trên **Ghost Inspector**, kết hợp **Python Playwright** (`run_defects_and_report.py`) để tự động tái hiện defect và xuất log ảnh.
  >
  > Sau khi Ghost Inspector hết trial, toàn bộ 31 Test Cases của chức năng thứ 3 `Promotions` được em viết hoàn chỉnh bằng **Python Playwright** trong `Promotions/test_promotions.py`.
  >
  > Thông tin tài khoản kiểm thử được tách riêng trong `.env` và loại trừ bởi `.gitignore` (dữ liệu `.json` chia sẻ đều đã mask `${CELLPHONES_PHONE}`), đảm bảo không làm hỏng dữ liệu thật.
  >
  > Tổng kết quả thực thi trên **81 TC** là: **65 Pass – 5 Fail – 11 Skipped** (đạt **92.86%** trên các case đã chạy; trong đó `AccountManagement` 17P/1F/8S, `AddressBook` 19P/2F/3S, và `Promotions` **29 Pass / 2 Fail / 0 Skip**)."*

---

## 4. Trình bày 3 Combo Defect tiêu biểu & Câu dẫn ghép video cuối phần (~1 phút 45 giây)

- `[MÀN HÌNH]` Mở file **`22130100_LeQuangHuy_Defects.xlsx`** (sheet **`Defect Report`**, **`Evidence Tracker`** và mở nhanh ảnh/log trong `Envidence - Group15/.../Promotions/DEF/`).
- **LỜI NÓI:**
  > *"Từ các Test Case Fail tiêu biểu vừa trình bày, em chọn ra **3 cụm Defect thực tế (`Verified`)** để phân tích:*
  >
  > 1. **Combo 1 — `PI-09` → `DEF-01` (`Họ tên vượt 100 ký tự vẫn được chấp nhận`, Medium / P2):** Nhập chuỗi `101` ký tự `'A'` ở form Cập nhật Smember → client không chặn hay báo lỗi, DOM nhận đủ 101 ký tự.
  >
  > 2. **Combo 2 — `ADDR-14` → `DEF-08` & `ADDR-20` → `DEF-09` (`AddressBook`, High / P1):** Cho phép thêm nhiều địa chỉ trùng lặp hoàn toàn không cảnh báo (`DEF-08`) và đổi địa chỉ mặc định chậm cập nhật trạng thái DOM/reload (`DEF-09`).
  >
  > 3. **Combo 3 (`Promotions`) — `PROMO-21` → `DEF-11` (High / P1) & `PROMO-31` → `DEF-12` (Medium / P2):**
  >    - Ở `DEF-11`: Khi bỏ chọn checkbox đồng ý Chính sách bảo mật trong form `ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI`, bấm `ĐĂNG KÝ NGAY` vẫn đẩy request lên backend (trả toast từ server) thay vì chặn tại client.
  >    - Ở `DEF-12`: Khi duyệt trang `/danh-sach-khuyen-mai` ở chế độ khách, DevTools Console ghi nhận **45 lỗi**, nổi bật là CORS Policy chặn `api.smember.com.vn/sso/v1/auth/guest-token` và `HTTP 401` tại `/session`.
  >
  > **Lưu ý phân biệt rõ:** Ngoài **12 Defect thực tế (`DEF-01` đến `DEF-12`)** đã xác minh, sheet **`Promotions_Simulated`** có 8 kịch bản `PROMO-SIM-01` đến `PROMO-SIM-08` — đây là **Defect giả định / Kịch bản mô phỏng** minh họa quy trình viết report và kiểm chứng, **không tính vào số lượng defect thật của bài**.
  >
  > **Và phần chạy Demo trực tiếp cùng toàn bộ Test Execution của 10 Test Cases tiêu biểu và tái hiện 4 Defect thật vừa trình bày sẽ được ghép ngay ở cuối video sau đây. Vì đây cũng là phần trình bày cuối cùng, em xin thay mặt Nhóm 15 cảm ơn Cô Trần Thị Thanh Nga và các bạn đã theo dõi ạ!**"

---

## 5. Source bạn gửi riêng cho người Edit ghép vào CUỐI phần trình bày của bạn

1. **Video Test Execution & 4 Defect thật dựng sẵn đúng theo 10 TC + 4 Defect chọn lọc:**
   - Gửi file **`Demo_Videos_22130100/LeQuangHuy_10TC_4Defects_Demo.webm`** (và có thể gửi kèm bản full 81 TC **`Demo_Videos_22130100/All_3_Functions_TestExecution_2x.webm`** nếu cần).
2. **Clip quay màn hình chạy Demo Live (~20–25 giây — bạn tự quay bằng OBS / `Win + G` rồi gửi kèm):**
   ```bash
   python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/demo_live_test.py"
   ```
   *(Lệnh này bật Chrome thật chạy trực tiếp `PROMO-03` PASS, `PROMO-21` FAIL `DEF-11` và `PROMO-31` FAIL `DEF-12`, không mở `.env`).*
