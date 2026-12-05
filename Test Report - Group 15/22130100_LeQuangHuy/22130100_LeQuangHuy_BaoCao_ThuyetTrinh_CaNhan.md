# BÀI BÁO CÁO & KỊCH BẢN ĐỌC THUYẾT TRÌNH CÁ NHÂN — LÊ QUANG HUY (`22130100`)

> **Vai trò:** Thành viên trình bày **CUỐI CÙNG** của Nhóm 15 *(chỉ trình bày phần việc cá nhân — 3 chức năng độc lập, 81 Test Cases)*.  
> **Hình thức:** Vừa nhìn mục này vừa đọc trực tiếp khi quay màn hình + bật webcam.  
> **Cảnh báo bảo mật:** **TUYỆT ĐỐI KHÔNG mở file `.env`** khi đang share màn hình!

---

## CHUẨN BỊ MỞ SẴN 4 CỬA SỔ TRƯỚC KHI BẤM QUAY

1. **Excel 1:** `Test Report - Group 15/22130100_LeQuangHuy/Group15_22130100_LeQuangHuy.xlsx` *(mở sẵn tại sheet `Test case List`)*.
2. **Excel 2:** `Test Report - Group 15/22130100_LeQuangHuy/22130100_LeQuangHuy_Defects.xlsx` *(mở sẵn tại sheet `Defect Report`)*.
3. **Trình duyệt:** `Test Report - Group 15/22130100_LeQuangHuy/Promotions/Promotions_Test_Report.html`.
4. **VS Code:** Mở sẵn thư mục `Automation Testing Project - Group 15/22130100_LeQuangHuy/` (click mở sẵn tab `Promotions/test_promotions.py` & `Promotions/demo_live_test.py` — đóng `.env`).

---

## PHẦN 0. LỜI CHÀO (1 DÒNG NGẮN)

- **`[MÀN HÌNH]`** Đứng tại **Excel 1 — sheet `Test case List`**.
- **`[ĐỌC NGUYÊN VĂN]`**
  > *"Em chào cô và các bạn, em là **Lê Quang Huy**, MSSV **22130100**, thành viên trình bày phần cuối cùng của Nhóm 15. Sau đây em xin báo cáo kết quả kiểm thử 3 chức năng cá nhân của em trên hệ thống CellphoneS và Smember."*

---

## PHẦN 1. GIỚI THIỆU 3 CHỨC NĂNG, PHÂN TÍCH NGHIỆP VỤ & TEST DESIGN

- **`[MÀN HÌNH]`** Chỉ chuột vào 3 dòng trên **`Test case List`**, rồi bấm sang sheet **`Function Analysis`**, sau đó bấm lướt qua sheet **`TestDesign`**.
- **`[ĐỌC NGUYÊN VĂN]`**
  > *"Phần việc của em phụ trách **3 chức năng độc lập** với tổng cộng **81 Test Cases**:*
  > 1. ***AccountManagement (`ACC` — 26 Test Cases):*** *Quản lý thông tin cá nhân và đổi mật khẩu tại `smember.com.vn/user-info`.*
  > 2. ***AddressBook (`ADDR` — 24 Test Cases):*** *Quản lý Sổ địa chỉ giao hàng (Thêm, Sửa, Xóa, Đặt mặc định).*
  > 3. ***Promotions (`PROMO` — 31 Test Cases):*** *Trang Danh sách Khuyến mãi tại `cellphones.com.vn/danh-sach-khuyen-mai`.*
  >
  > *Trong sheet **`Function Analysis`**, em đã phân tích đầy đủ luồng chính, Input/Output và các **Business Rules** trọng tâm — ví dụ: AccountManagement khóa chỉ đọc SĐT/Email/Ngày sinh; AddressBook phụ thuộc phân cấp 3 cấp Tỉnh–Quận–Phường và không cho xóa địa chỉ mặc định; còn Promotions phải sắp xếp đúng theo giá số, hiển thị chính xác mức giảm và bắt buộc xác thực điều khoản trước khi gửi form nhận tin.*
  >
  > *Từ đó em xây dựng đầy đủ ma trận **81 Test Scenarios** trong sheet **`TestDesign`**, bao phủ cả 6 kỹ thuật kiểm thử theo yêu cầu của cô."*

---

## PHẦN 2. TRÌNH BÀY 10 TEST CASES UY TÍN & TIÊU BIỂU NHẤT (ĐỦ 6 NHÓM)

- **`[MÀN HÌNH]`** Bấm lần lượt sang 3 sheet **`AccountManagement`**, **`AddressBook`**, **`Promotions`** và rê chuột vào từng mã TC bên dưới khi đọc:

### Bảng tóm tắt 10 Test Cases chọn lọc (6 PASS + 4 FAIL dẫn thẳng sang Defect thật)

| STT | Mã TC | Chức năng | Nhóm kỹ thuật (Yêu cầu cô) | Đầu vào & Thao tác chính | Kết quả |
|:---:|:---:|---|---|---|:---:|
| 1 | **`PI-05`** | Account Mgmt | **Positive Testing** | Nhập họ tên tiếng Việt có dấu `"Lê Quang Huy"` → bấm Lưu | **PASS** |
| 2 | **`PROMO-03`** | Promotions | **Positive Testing** | Cuộn tới thanh danh mục con → bấm nút `LAPTOP` | **PASS** |
| 3 | **`ADDR-8`** | Address Book | **Negative Testing** | Mở form Thêm địa chỉ → bỏ trống toàn bộ trường → bấm Lưu | **PASS** |
| 4 | **`PROMO-16`** | Promotions | **Negative Testing** | Nhập Email sai định dạng `abc-invalid` + SĐT hợp lệ → bấm `ĐĂNG KÝ NGAY` | **PASS** |
| 5 | **`PROMO-18`** | Promotions | **Input Validation** | Nhập chuỗi thẻ HTML `<b>test</b>` vào ô Email & SĐT → bấm gửi | **PASS** |
| 6 | **`PROMO-19`** | Promotions | **Boundary Value** | Nhập Email biên dài đúng **255 ký tự** (`'a'*245 + '@gmail.com'`) → bấm gửi | **PASS** |
| 7 | **`PI-09`** | Account Mgmt | **Boundary Value** | Nhập Họ tên vượt biên **100 ký tự** (**`101` ký tự `'A'`**) → bấm Lưu | **FAIL (`DEF-01`)** |
| 8 | **`ADDR-14`** | Address Book | **Business Logic** | Nhập địa chỉ mới **trùng lặp 100%** với địa chỉ đã lưu → bấm Lưu | **FAIL (`DEF-08`)** |
| 9 | **`PROMO-21`** | Promotions | **Business Logic** | **Bỏ tick checkbox** Chính sách bảo mật → nhập Email/SĐT & bấm `ĐĂNG KÝ NGAY` | **FAIL (`DEF-11`)** |
| 10 | **`PROMO-31`** | Promotions | **Exception / Network** | Mở `/danh-sach-khuyen-mai` ở **phiên khách sạch** + kiểm tra Console/Network | **FAIL (`DEF-12`)** |

- **`[ĐỌC NGUYÊN VĂN]`**
  > *"Từ 81 Test Cases, em chọn lọc ra **10 Test Cases tiêu biểu nhất** đại diện cho đủ 6 nhóm kỹ thuật kiểm thử của cô:*
  >
  > 1. **Nhóm Positive Testing (`PI-05` & `PROMO-03`):**
  >    - Ở `AccountManagement`, **`PI-05`** nhập họ tên tiếng Việt có dấu `"Lê Quang Huy"` và lưu — hiển thị đúng tiếng Việt có dấu (**PASS**).
  >    - Ở `Promotions`, **`PROMO-03`** bấm lọc danh mục **`LAPTOP`** — danh sách cập nhật đúng 20 sản phẩm Laptop đang khuyến mãi (**PASS**).
  >
  > 2. **Nhóm Negative Testing (`ADDR-8` & `PROMO-16`):**
  >    - Ở `AddressBook`, **`ADDR-8`** để trống toàn bộ các trường form Thêm địa chỉ và bấm Lưu — hệ thống báo lỗi yêu cầu điền thông tin bắt buộc (**PASS**).
  >    - Ở `Promotions`, **`PROMO-16`** nhập Email sai định dạng `abc-invalid` — form từ chối ngay và báo rõ `"Bạn chưa điền đúng email"` (**PASS**).
  >
  > 3. **Nhóm Input Validation (`PROMO-18`):**
  >    - Ở `Promotions`, **`PROMO-18`** nhập chuỗi chứa thẻ HTML `<b>test</b>` vào ô Email và SĐT — hệ thống giữ nguyên text thường, không render HTML và chặn đúng validation (**PASS**).
  >
  > 4. **Nhóm Boundary Value (`PROMO-19` & `PI-09`):**
  >    - Với biên dài hợp lệ, **`PROMO-19`** thử Email đúng **255 ký tự** — hệ thống xử lý an toàn, không treo giao diện hay lỗi 500 (**PASS**).
  >    - Nhưng với biên vượt ngưỡng ở **`PI-09`** (`AccountManagement`), khi nhập họ tên **`101` ký tự `'A'`** (vượt mốc 100 ký tự), hệ thống không chặn hay cảnh báo, vẫn nhận vào DOM (**FAIL → `DEF-01`**).
  >
  > 5. **Nhóm Business Logic (`ADDR-14` & `PROMO-21`):**
  >    - Ở **`ADDR-14`** (`AddressBook`), khi nhập một địa chỉ trùng lặp hoàn toàn với địa chỉ đã có, hệ thống vẫn cho phép thêm mới không cảnh báo (**FAIL → `DEF-08`**).
  >    - Ở **`PROMO-21`** (`Promotions`), dù em **bỏ tick checkbox đồng ý Chính sách bảo mật**, khi bấm `ĐĂNG KÝ NGAY`, form vẫn đẩy API request lên backend thay vì chặn ngay tại client (**FAIL → `DEF-11`**).
  >
  > 6. **Nhóm Exception / Network & Console (`PROMO-31`):**
  >    - Cuối cùng là **`PROMO-31`** trên `Promotions`: khi mở trang khuyến mãi ở chế độ khách chưa đăng nhập và kiểm tra Console/Network, trình duyệt ghi nhận **45 lỗi**, gồm lỗi CORS chặn API `guest-token` và hàng loạt HTTP 401 nền (**FAIL → `DEF-12`**)."*

---

## PHẦN 3. AUTOMATION SCRIPT, CÁCH CHẠY, TEST DATA & KẾT QUẢ 81 TC

- **`[MÀN HÌNH]`** Chuyển sang **VS Code** (chỉ vào `Promotions/test_promotions.py` & `Promotions/demo_live_test.py` — **không mở `.env`**), rồi chuyển sang **sheet `Test Report`** và trình duyệt **`Promotions_Test_Report.html`**.
- **`[ĐỌC NGUYÊN VĂN]`**
  > *"Về Automation, 2 chức năng đầu là `AccountManagement` (17 file) và `AddressBook` (20 file) em thực hiện bằng **Ghost Inspector**, kết hợp **Python Playwright** (`run_defects_and_report.py`) để tự động tái hiện lỗi và xuất log ảnh.*
  >
  > *Sau khi Ghost Inspector hết hạn dùng thử, toàn bộ **31 Test Cases** của chức năng thứ 3 **`Promotions`** được em lập trình hoàn chỉnh bằng **Python Playwright** trong `Promotions/test_promotions.py`, kèm script chạy nhanh `Promotions/demo_live_test.py` để demo trực tiếp khoảng 10 giây mà không cần `.env`.*
  >
  > *Về an toàn dữ liệu, thông tin đăng nhập thử nghiệm được tách vào `.env` và loại trừ qua `.gitignore`; toàn bộ thao tác chỉ chạy trên tài khoản test cá nhân, không đặt đơn hàng thật hay spam dữ liệu.*
  >
  > *Tổng kết thực thi cá nhân trên **81 Test Cases**: em đạt **65 Passed, 5 Failed và 11 Skipped** (tỷ lệ Pass trên 70 ca đã thực thi là **92,86%**):*
  > - *`AccountManagement` (26 TC): **17 Pass – 1 Fail (`PI-09`) – 8 Skip** (3 ca OTP SMS không áp dụng khi đã đăng nhập + 5 ca gộp luồng).*
  > - *`AddressBook` (24 TC): **19 Pass – 2 Fail (`ADDR-14`, `ADDR-20`) – 3 Skip** (gộp luồng tuần tự Tỉnh–Quận–Phường).*
  > - *`Promotions` (31 TC): **29 Pass – 2 Fail (`PROMO-21`, `PROMO-31`) – 0 Skip** (đạt **93,55%**)."*

---

## PHẦN 4. MÔ TẢ CHI TIẾT 4 DEFECT THẬT (VERIFIED — ĐỦ 6 Ý YÊU CẦU)

- **`[MÀN HÌNH]`** Chuyển sang **Excel 2 (`22130100_LeQuangHuy_Defects.xlsx`)**, mở sheet **`Defect Report`**, **`Evidence Tracker`** và lướt nhanh qua ảnh trong `Envidence - Group15/.../Promotions/DEF/`.
- **`[ĐỌC NGUYÊN VĂN]`**
  > *"Từ các Test Case Fail vừa nêu, em xin báo cáo chi tiết **4 Defect thật (`Verified` — đều tái hiện được 3/3 lần và có ảnh/log bằng chứng)**:*
  >
  > ### 1. `DEF-01` — Họ tên vượt giới hạn 100 ký tự vẫn được chấp nhận *(AccountManagement — `PI-09`)*
  > - **Tiêu đề defect:** Họ tên vượt giới hạn 100 ký tự vẫn được chấp nhận.
  > - **Các bước tái hiện:** 1. Đăng nhập vào `smember.com.vn/user-info` → 2. Mở popup Cập nhật thông tin → 3. Nhập chuỗi 101 ký tự `'A'` vào ô Họ và tên → Bấm Lưu → 4. Tải lại trang kiểm tra DOM.
  > - **Expected Result:** Hệ thống phải từ chối chuỗi vượt 100 ký tự và hiển thị thông báo lỗi validation.
  > - **Actual Result:** Ô Họ tên không có thuộc tính chặn độ dài; chuỗi 101 ký tự vẫn được chấp nhận vào DOM không báo lỗi.
  > - **Severity:** **Medium (P2)** — dễ làm tràn bố cục hiển thị tên người dùng trên header hoặc lỗi cắt chuỗi DB.
  > - **Bằng chứng:** Video `PI09.mp4` và bộ ảnh/log `DEF-01_result_ui.png`, `DEF-01_log.png`.
  >
  > ### 2. `DEF-08` — Cho phép thêm địa chỉ trùng lặp hoàn toàn với địa chỉ đã lưu *(AddressBook — `ADDR-14`)*
  > - **Tiêu đề defect:** Cho phép thêm địa chỉ trùng với địa chỉ đã lưu.
  > - **Các bước tái hiện:** 1. Mở Sổ địa chỉ đã có ít nhất 1 địa chỉ → 2. Bấm `Thêm địa chỉ mới` → 3. Nhập giống hệt họ tên, SĐT, Tỉnh/Quận/Phường và số nhà của địa chỉ cũ → 4. Bấm Lưu và reload danh sách.
  > - **Expected Result:** Hệ thống phải cảnh báo hoặc ngăn lưu nhiều bản ghi địa chỉ trùng lặp 100%.
  > - **Actual Result:** Hệ thống cho phép thêm nhiều bản ghi giống hệt nhau mà không có bất kỳ cảnh báo trùng lặp nào.
  > - **Severity:** **High (P1)** — phát sinh rác dữ liệu địa chỉ giao hàng và dễ gây chọn nhầm địa chỉ khi đặt đơn.
  > - **Bằng chứng:** Video `ADDR14.mp4` và bộ ảnh/log `DEF-08_result_ui.png`, `DEF-08_log.png`.
  >
  > ### 3. `DEF-11` — Form Đăng ký nhận tin khuyến mãi vẫn gửi request lên backend khi chưa đồng ý Chính sách bảo mật *(Promotions — `PROMO-21`)*
  > - **Tiêu đề defect:** Form Đăng ký nhận tin khuyến mãi vẫn gửi request lên backend khi chưa đồng ý Chính sách bảo mật.
  > - **Các bước tái hiện:** 1. Truy cập `cellphones.com.vn/danh-sach-khuyen-mai` → 2. Cuộn xuống form `ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI` → 3. **Bỏ tick checkbox** đồng ý Chính sách bảo mật → 4. Nhập Email/SĐT rồi bấm `ĐĂNG KÝ NGAY`.
  > - **Expected Result:** Hệ thống phải chặn submit ngay tại client và yêu cầu người dùng tick đồng ý điều khoản.
  > - **Actual Result:** Form vẫn gọi API lên server và trả toast lỗi nghiệp vụ từ backend (`"Xin lỗi! Số điện thoại hoặc email của quý khách đã từng đăng ký..."`) dù chưa tick đồng ý.
  > - **Severity:** **High (P1)** — vi phạm ràng buộc đồng ý chính sách bảo mật khi thu thập thông tin người dùng và đẩy request thừa lên server.
  > - **Bằng chứng:** Ảnh `DEF-11_result_ui.png`, `DEF-11_log.png` và video thực thi `PROMO-21`.
  >
  > ### 4. `DEF-12` — Trang Danh sách Khuyến mãi phát sinh lỗi CORS `guest-token` và API 401 trên Console ở chế độ khách *(Promotions — `PROMO-31`)*
  > - **Tiêu đề defect:** Trang Danh sách Khuyến mãi phát sinh lỗi CORS `guest-token` và API 401 trên Console ở chế độ khách.
  > - **Các bước tái hiện:** 1. Mở trình duyệt sạch (chưa đăng nhập) và bật DevTools Console/Network → 2. Truy cập `cellphones.com.vn/danh-sach-khuyen-mai` → 3. Quan sát 5 giây đầu tải trang.
  > - **Expected Result:** Trang khuyến mãi công khai cho khách không nên phát sinh hàng loạt lỗi CORS bị chặn hay API 401 trên Console.
  > - **Actual Result:** Console ghi nhận **45 lỗi**, nổi bật là CORS Policy chặn `api.smember.com.vn/sso/v1/auth/guest-token` (`Failed to fetch`) kèm các phản hồi `HTTP 401` từ `/session` và `/minigame-flip-card/vouchers/list`.
  > - **Severity:** **Medium (P2)** — làm nhiễu log hệ thống và có thể gián đoạn các tiện ích cá nhân hóa cho khách vãng lai.
  > - **Bằng chứng:** Ảnh `DEF-12_result_ui.png`, `DEF-12_log.png` và log Console trực tiếp trong video demo.
  >
  > *(Lưu ý minh bạch: Ngoài **12 Defect thật đã xác minh (`DEF-01`..`DEF-12`)**, sheet **`Promotions_Simulated`** có **8 kịch bản `PROMO-SIM-01`..`PROMO-SIM-08`** — đây chỉ là **Defect giả định / mô phỏng** để minh họa quy trình, **không tính vào số lượng defect thật** của bài ạ.)*"

---

## PHẦN 5. CÂU THOẠI DẪN VÀO DEMO (CUỐI PHẦN TRÌNH BÀY CÁ NHÂN)

- **`[ĐỌC NGUYÊN VĂN — CHẬM RÃI, RÕ RÀNG]`**
  > *"Và phần chạy **Demo trực tiếp** cùng toàn bộ **Test Execution của 10 Test Cases tiêu biểu và tái hiện 4 Defect thật** vừa trình bày sẽ được ghép ngay ở cuối video sau đây. Vì đây cũng là phần trình bày cuối cùng, em xin thay mặt **Nhóm 15** cảm ơn Cô Trần Thị Thanh Nga và các bạn đã theo dõi ạ!"*

---

## PHẦN 6. CHECKLIST SOURCE BẠN GỬI CHO NGƯỜI EDIT GHÉP VÀO CUỐI PHẦN CỦA BẠN

1. **Clip phần trình bày màn hình + webcam của bạn:** *(bạn quay khi đọc Phần 0 → Phần 5 ở trên)*.
2. **Clip quay Live Demo (~15–20 giây) bạn tự chạy lệnh:**
   ```powershell
   python "Automation Testing Project - Group 15/22130100_LeQuangHuy/Promotions/demo_live_test.py"
   ```
   *(Lệnh này bật Chrome thật chạy trực tiếp `PROMO-03` PASS, `PROMO-21` FAIL `DEF-11` và `PROMO-31` FAIL `DEF-12`, **không mở `.env`**).*
3. **File Video Execution & 4 Defect dựng sẵn đúng theo 10 TC + 4 Defect ở trên:**
   - Gửi file **`Demo_Videos_22130100/LeQuangHuy_10TC_4Defects_Demo.webm`** *(gồm đúng 10 TC: `PI-05`, `PI-09`, `ADDR-8`, `ADDR-14`, `PROMO-03`, `PROMO-16`, `PROMO-18`, `PROMO-19`, `PROMO-21`, `PROMO-31` + phần tái hiện chi tiết 4 Defect thật `DEF-01`, `DEF-08`, `DEF-11`, `DEF-12`)*.
   - *(Dự phòng nếu cần bản chạy toàn bộ 81 TC ở tốc độ 2x: gửi thêm `Demo_Videos_22130100/All_3_Functions_TestExecution_2x.webm`.)*
