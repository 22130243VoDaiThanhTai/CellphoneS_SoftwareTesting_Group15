# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sforum/Sforum.spec.cjs >> Sforum — Trang tin tức công nghệ >> SF-022: điều hướng Back và Forward giữa chi tiết bài viết và kết quả tìm kiếm
- Location: Sforum/Sforum.spec.cjs:201:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/sforum\/search\?tim_kiem=/i
Received string:  "https://cellphones.com.vn/sforum"
Timeout: 8000ms

Call log:
  - Expect "toHaveURL" with timeout 8000ms
    19 × locator resolved to <html lang="vi">…</html>
       - unexpected value "https://cellphones.com.vn/sforum"

```

```yaml
- banner:
  - navigation:
    - link "logo sforum":
      - /url: /sforum
      - img "logo sforum"
    - img
    - textbox "Tìm kiếm": iPhone
    - img
    - text: Đăng nhập
- main:
  - text: ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌
  - heading [level=1]
  - heading "CHỦ ĐỀ HOT" [level=2]
  - 'link "Black Friday #Black Friday"':
    - /url: /sforum/tag/black-friday
    - img "Black Friday"
    - heading "#Black Friday" [level=3]
  - 'link "ĐTCL mùa 19 #ĐTCL mùa 19"':
    - /url: /sforum/tag/dtcl-mua-19
    - img "ĐTCL mùa 19"
    - heading "#ĐTCL mùa 19" [level=3]
  - 'link "GTA 6 #GTA 6"':
    - /url: /sforum/tag/gta-6
    - img "GTA 6"
    - heading "#GTA 6" [level=3]
  - 'link "Xiaomi 18 Pro Max #Xiaomi 18 Pro Max"':
    - /url: /sforum/tag/xiaomi-18-pro-max
    - img "Xiaomi 18 Pro Max"
    - heading "#Xiaomi 18 Pro Max" [level=3]
  - 'link "OPPO Find X10 Series #OPPO Find X10 Series"':
    - /url: /sforum/tag/oppo-find-x10-series
    - img "OPPO Find X10 Series"
    - heading "#OPPO Find X10 Series" [level=3]
  - 'link "Apple iPhone Duo #Apple iPhone Duo"':
    - /url: /sforum/tag/apple-iphone-duo
    - img "Apple iPhone Duo"
    - heading "#Apple iPhone Duo" [level=3]
  - 'link "Samsung One UI 9 #Samsung One UI 9"':
    - /url: /sforum/tag/samsung-one-ui-9
    - img "Samsung One UI 9"
    - heading "#Samsung One UI 9" [level=3]
  - 'link "Apple iOS 27 #Apple iOS 27"':
    - /url: /sforum/tag/apple-ios-27
    - img "Apple iOS 27"
    - heading "#Apple iOS 27" [level=3]
  - heading "NỔI BẬT NHẤT" [level=2]
  - 'img "Đọ khả năng chụp thiếu sáng của OPPO Find X10 Pro Max và Xiaomi 17 Ultra: Ai chụp đêm đỉnh hơn?"'
  - link "Đánh giá":
    - /url: /sforum/danh-gia
  - 'link "Đọ khả năng chụp thiếu sáng của OPPO Find X10 Pro Max và Xiaomi 17 Ultra: Ai chụp đêm đỉnh hơn?"':
    - /url: /sforum/so-sanh-kha-nang-chup-dem-cua-oppo-find-x10-pro-max-va-xiaomi-17-ultra
    - 'heading "Đọ khả năng chụp thiếu sáng của OPPO Find X10 Pro Max và Xiaomi 17 Ultra: Ai chụp đêm đỉnh hơn?" [level=3]'
  - paragraph: So sánh khả năng chụp đêm của OPPO Find X10 Pro Max và Xiaomi 17 Ultra , với 2 thông số camera khủng nhất trên thị trường hiện tại, đâu là chiếc điện thoại có chất lượng ảnh chụp tốt nhất ở thời điểm cuối năm 2026? Là 2 mẫu
  - link "Jay Nguyen":
    - /url: /sforum/author/quannguyen
    - img
    - text: Jay Nguyen
  - img
  - text: 02/12/2026 11:33
  - link "Có nên mua ASUS TUF Gaming A15 (FA506NCG) bản 8GB RAM? Test thực tế 5 tựa game từ eSports đến AAA cho kết quả bất ngờ!":
    - /url: /sforum/danh-gia-hieu-nang-asus-tuf-gaming-a15-fa506ncg
    - img "Có nên mua ASUS TUF Gaming A15 (FA506NCG) bản 8GB RAM? Test thực tế 5 tựa game từ eSports đến AAA cho kết quả bất ngờ!"
  - link "Có nên mua ASUS TUF Gaming A15 (FA506NCG) bản 8GB RAM? Test thực tế 5 tựa game từ eSports đến AAA cho kết quả bất ngờ!":
    - /url: /sforum/danh-gia-hieu-nang-asus-tuf-gaming-a15-fa506ncg
    - heading "Có nên mua ASUS TUF Gaming A15 (FA506NCG) bản 8GB RAM? Test thực tế 5 tựa game từ eSports đến AAA cho kết quả bất ngờ!" [level=3]
  - link "Hải Trần":
    - /url: /sforum/author/haitran
    - img
    - text: Hải Trần
  - img
  - text: 01/12/2026 16:50
  - 'link "Cận cảnh Huawei Mate X8: Điện thoại gập siêu mỏng, công nghệ không nếp gấp thứ thiệt, giá 50 triệu"':
    - /url: /sforum/can-canh-huawei-mate-x8
    - 'img "Cận cảnh Huawei Mate X8: Điện thoại gập siêu mỏng, công nghệ không nếp gấp thứ thiệt, giá 50 triệu"'
  - 'link "Cận cảnh Huawei Mate X8: Điện thoại gập siêu mỏng, công nghệ không nếp gấp thứ thiệt, giá 50 triệu"':
    - /url: /sforum/can-canh-huawei-mate-x8
    - 'heading "Cận cảnh Huawei Mate X8: Điện thoại gập siêu mỏng, công nghệ không nếp gấp thứ thiệt, giá 50 triệu" [level=3]'
  - link "Jay Nguyen":
    - /url: /sforum/author/quannguyen
    - img
    - text: Jay Nguyen
  - img
  - text: 01/12/2026 15:37
  - 'link "Nhìn lại Samsung Galaxy S26 Ultra: Bất đắc dĩ trở thành \"flagship giá rẻ\", nhưng lại toàn diện?"':
    - /url: /sforum/nhin-lai-samsung-galaxy-s26-ultra
    - 'img "Nhìn lại Samsung Galaxy S26 Ultra: Bất đắc dĩ trở thành \"flagship giá rẻ\", nhưng lại toàn diện?"'
  - 'link "Nhìn lại Samsung Galaxy S26 Ultra: Bất đắc dĩ trở thành \"flagship giá rẻ\", nhưng lại toàn diện?"':
    - /url: /sforum/nhin-lai-samsung-galaxy-s26-ultra
    - 'heading "Nhìn lại Samsung Galaxy S26 Ultra: Bất đắc dĩ trở thành \"flagship giá rẻ\", nhưng lại toàn diện?" [level=3]'
  - link "Jay Nguyen":
    - /url: /sforum/author/quannguyen
    - img
    - text: Jay Nguyen
  - img
  - text: 30/11/2026 23:56
  - heading "XEM NHIỀU TUẦN QUA" [level=2]
  - group "1 / 6":
    - link "HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh":
      - /url: /sforum/honor-choice-t20-ra-mat
      - img "HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh"
    - link "HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh":
      - /url: /sforum/honor-choice-t20-ra-mat
      - heading "HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh" [level=3]
    - link "Hải Nam":
      - /url: /sforum/author/trannghia
      - img
      - text: Hải Nam
    - img
    - text: 26/11/2026 06:03
  - group "2 / 6":
    - 'link "Samsung Galaxy A18: Khuấy đảo phân khúc phổ thông nhờ cấu hình tốt cùng các tính năng AI cơ bản và 6 năm cập nhật phần mềm và bảo mệt"':
      - /url: /sforum/samsung-galaxy-a18-khuay-dao-phan-khuc-pho-thong
      - 'img "Samsung Galaxy A18: Khuấy đảo phân khúc phổ thông nhờ cấu hình tốt cùng các tính năng AI cơ bản và 6 năm cập nhật phần mềm và bảo mệt"'
    - 'link "Samsung Galaxy A18: Khuấy đảo phân khúc phổ thông nhờ cấu hình tốt cùng các tính năng AI cơ bản và 6 năm cập nhật phần mềm và bảo mệt"':
      - /url: /sforum/samsung-galaxy-a18-khuay-dao-phan-khuc-pho-thong
      - 'heading "Samsung Galaxy A18: Khuấy đảo phân khúc phổ thông nhờ cấu hình tốt cùng các tính năng AI cơ bản và 6 năm cập nhật phần mềm và bảo mệt" [level=3]'
    - link "SHIRO":
      - /url: /sforum/author/nhattruong
      - img
      - text: SHIRO
    - img
    - text: 27/11/2026 11:12
  - group "3 / 6":
    - 'link "Cách tải và chơi ForgeTax: Rèn kiếm, vượt ải rồng"':
      - /url: /sforum/cach-tai-va-choi-forgetax
      - 'img "Cách tải và chơi ForgeTax: Rèn kiếm, vượt ải rồng"'
    - 'link "Cách tải và chơi ForgeTax: Rèn kiếm, vượt ải rồng"':
      - /url: /sforum/cach-tai-va-choi-forgetax
      - 'heading "Cách tải và chơi ForgeTax: Rèn kiếm, vượt ải rồng" [level=3]'
    - link "Lê Thành Phát":
      - /url: /sforum/author/thanhphat
      - img
      - text: Lê Thành Phát
    - img
    - text: 17/11/2026 22:10
  - group "4 / 6":
    - link "Chơi GTA 6 trên mobile có được không? Bạn sẽ bất ngờ với đáp án này":
      - /url: /sforum/cach-choi-gta-6-tren-mobile
      - img "Chơi GTA 6 trên mobile có được không? Bạn sẽ bất ngờ với đáp án này"
    - link "Chơi GTA 6 trên mobile có được không? Bạn sẽ bất ngờ với đáp án này":
      - /url: /sforum/cach-choi-gta-6-tren-mobile
      - heading "Chơi GTA 6 trên mobile có được không? Bạn sẽ bất ngờ với đáp án này" [level=3]
    - link "Lê Thành Phát":
      - /url: /sforum/author/thanhphat
      - img
      - text: Lê Thành Phát
    - img
    - text: 26/11/2026 09:42
  - group "5 / 6":
    - link "Hướng dẫn cách tải và chơi GTA 6 trên PlayStation, Xbox":
      - /url: /sforum/cach-tai-va-choi-gta-6
      - img "Hướng dẫn cách tải và chơi GTA 6 trên PlayStation, Xbox"
    - link "Hướng dẫn cách tải và chơi GTA 6 trên PlayStation, Xbox":
      - /url: /sforum/cach-tai-va-choi-gta-6
      - heading "Hướng dẫn cách tải và chơi GTA 6 trên PlayStation, Xbox" [level=3]
    - link "Lê Thành Phát":
      - /url: /sforum/author/thanhphat
      - img
      - text: Lê Thành Phát
    - img
    - text: 21/11/2026 22:45
  - group "6 / 6":
    - link "Huawei Mate X8 ra mắt với loạt nâng cấp khủng, màn hình gần như không còn nếp gấp":
      - /url: /sforum/huawei-mate-x8-ra-mat
      - img "Huawei Mate X8 ra mắt với loạt nâng cấp khủng, màn hình gần như không còn nếp gấp"
    - link "Huawei Mate X8 ra mắt với loạt nâng cấp khủng, màn hình gần như không còn nếp gấp":
      - /url: /sforum/huawei-mate-x8-ra-mat
      - heading "Huawei Mate X8 ra mắt với loạt nâng cấp khủng, màn hình gần như không còn nếp gấp" [level=3]
    - link "Hải Nam":
      - /url: /sforum/author/trannghia
      - img
      - text: Hải Nam
    - img
    - text: 24/11/2026 15:08
  - button "Previous slide": prev
  - button "Next slide": next
  - text: ‌
  - heading "TIN TỨC MỚI NHẤT" [level=2]
  - img "empty"
  - text: Không có bài viết nào.
  - button "Xem thêm":
    - text: Xem thêm
    - img
  - heading "Góc Chọn & Mua" [level=2]
  - text: ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌
  - link "Xem thêm":
    - /url: /sforum/tu-van
    - text: Xem thêm
    - img
  - heading "Xu hướng AI" [level=2]
  - text: ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌ ‌
  - link "Xem thêm":
    - /url: /sforum/tag/ai
    - text: Xem thêm
    - img
  - text: ‌
  - heading "S-GAMES" [level=2]
  - link "Xem thêm":
    - /url: /sforum/s-games
    - text: Xem thêm
    - img
  - group "1 / 3":
    - text: ‌ ‌ ‌
    - separator
    - text: ‌ ‌
    - separator
    - text: ‌ ‌
    - separator
    - text: ‌ ‌ ‌
  - group "2 / 3":
    - text: ‌ ‌ ‌
    - separator
    - text: ‌ ‌
    - separator
    - text: ‌ ‌
    - separator
    - text: ‌ ‌ ‌
  - group "3 / 3":
    - text: ‌ ‌ ‌
    - separator
    - text: ‌ ‌
    - separator
    - text: ‌ ‌
    - separator
    - text: ‌ ‌ ‌
  - heading "THỦ THUẬT - MẸO HAY" [level=2]
  - link "Xem thêm":
    - /url: /sforum/thu-thuat
    - text: Xem thêm
    - img
  - heading "SỰ KIỆN" [level=2]
  - link "Xem thêm":
    - /url: /sforum/su-kien
    - text: Xem thêm
    - img
- contentinfo:
  - link "logo sforum":
    - /url: /sforum
    - img "logo sforum"
  - paragraph: KẾT NỐI VỚI SFORUM
  - link "sforum facebook logo":
    - /url: https://www.facebook.com/SforumTech
    - img "sforum facebook logo"
  - link "sforum facebook group logo":
    - /url: https://www.facebook.com/groups/sforum28
    - img "sforum facebook group logo"
  - link "sforum tiktok logo":
    - /url: https://www.tiktok.com/@sforum.vn
    - img "sforum tiktok logo"
  - link "sforum youtube logo":
    - /url: https://www.youtube.com/channel/UCjxjHD44GP4EZWgLyV-NnWg
    - img "sforum youtube logo"
  - paragraph: Giới thiệu công ty
  - link "Giới thiệu Sforum":
    - /url: /sforum/gioi-thieu
  - link "Chính sách bảo mật thông tin người sử dụng":
    - /url: /sforum/chinh-sach-bao-mat-thong-tin-nguoi-su-dung
  - link "Thỏa thuận cung cấp và sử dụng dịch vụ":
    - /url: /sforum/thoa-thuan-cung-cap-va-su-dung-dich-vu
  - link "Liên hệ":
    - /url: /sforum/gioi-thieu#contact
  - paragraph: WEBSITE THÀNH VIÊN
  - paragraph: Hệ thống bán lẻ di động toàn quốc.
  - link "cellphones logo":
    - /url: https://cellphones.com.vn/
    - img "cellphones logo"
  - paragraph: Hệ thống bảo hành sửa chữa Điện thoại - Máy tính.
  - link "dienthoaivui logo":
    - /url: https://dienthoaivui.com.vn/
    - img "dienthoaivui logo"
  - paragraph: Kênh thông tin giải trí công nghệ cho giới trẻ
  - link "shannel logo":
    - /url: https://schannel.vn/
    - img "shannel logo"
  - paragraph: Trung tâm bảo hành uỷ quyền Apple
  - link "cares logo":
    - /url: https://cares.vn/
    - img "cares logo"
  - paragraph: "© Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 do sở KH & ĐT TP. HCM cấp ngày 02/03/2020 - Giấy phép thiết lập MXH số 497/GP-BTTTT do Bộ Thông tin và Truyền thông cấp ngày 17/7/2021 - Địa chỉ: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh - Điện thoại: 028.7108.9666."
  - paragraph: Bản quyền nội dung thuộc về Sforum (hoặc Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC). Không được sao chép khi chưa được chấp thuận bằng văn bản.
  - link "DMCA Protected Status":
    - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&refurl=https://cellphones.com.vn/sforum/
    - img "DMCA Protected Status"
- img
- text: Sforum App
- paragraph: Mời bạn cài app Sforum để truy cập nhanh hơn, cập nhật tin công nghệ mới nhất!
- button "Cài đặt"
- img "Cookie Icon"
- text: Cookie & trải nghiệm CellphoneS
- paragraph: Cookies được sử dụng nhằm ghi nhận các thiết lập cần thiết để website hoạt động ổn định và hỗ trợ trải nghiệm mua sắm thuận tiện hơn.
- text: Danh sách Cookies
- paragraph: Việc từ chối một số loại cookie sẽ có thể ảnh hưởng đến hoạt động của một số chức năng trên website
- text: Ghi nhớ cài đặt và tùy chọn cá nhân
- switch [checked]
- text: Nâng cao chất lượng dịch vụ và cá nhân hóa trải nghiệm
- switch [checked]
- text: Cung cấp thông tin sản phẩm, dịch vụ, khuyến mại và quảng cáo phù hợp với sở thích của bạn
- switch [checked]
- paragraph:
  - text: Tìm hiểu thêm tại
  - link "Chính sách thu thập và xử lý dữ liệu cá nhân":
    - /url: https://cellphones.com.vn/tos?part=privacy-policy
  - text: .
- button "Từ chối"
- button "Xác nhận tất cả"
- alert
```

# Test source

```ts
  1   | const { test, expect, assertAvailable } = require('../support/fixtures.cjs');
  2   | 
  3   | const HOME = '/sforum';
  4   | const search = page => page.getByPlaceholder('Tìm kiếm', { exact: true });
  5   | 
  6   | async function open(page) {
  7   |   await assertAvailable(page, await page.goto(HOME, { waitUntil: 'domcontentloaded' }));
  8   |   await expect(page.locator('#logo-header')).toBeVisible({ timeout: 20000 });
  9   |   await expect(search(page)).toBeVisible({ timeout: 20000 });
  10  |   await expect(page.locator('main h3').first()).toBeVisible({ timeout: 20000 });
  11  | }
  12  | 
  13  | async function find(page, term) {
  14  |   await search(page).fill(term);
  15  |   await search(page).press('Enter');
> 16  |   await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=/i);
      |                      ^ Error: expect(page).toHaveURL(expected) failed
  17  | }
  18  | 
  19  | test.describe('Sforum — Trang tin tức công nghệ', () => {
  20  |   test.beforeEach(async ({ page }) => open(page));
  21  | 
  22  |   test('SF-001: trang chủ có logo và danh sách bài viết', async ({ page }) => {
  23  |     await expect(page.locator('#logo-header')).toBeVisible();
  24  |     await expect(page.locator('h3').filter({ visible: true }).first()).toBeVisible();
  25  |     expect(await page.locator('h3').count()).toBeGreaterThan(0);
  26  |   });
  27  | 
  28  |   test('SF-002: tìm iPhone bằng Enter và kiểm tra kết quả liên quan', async ({ page }) => {
  29  |     await find(page, 'iPhone');
  30  |     await expect(page).toHaveURL(/\/sforum\/search\?tim_kiem=iPhone/i);
  31  |     await expect(page.locator('h1')).toContainText('iPhone');
  32  |     await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  33  |     const titles = await page.locator('main h3').allTextContents();
  34  |     expect(titles.filter(x => /iPhone/i.test(x)).length).toBeGreaterThan(0);
  35  |   });
  36  | 
  37  |   test('SF-003: từ khóa không tồn tại hiển thị trạng thái rỗng', async ({ page }) => {
  38  |     await find(page, 'zzxnoarticle987654');
  39  |     await expect(page.getByText(/Không tìm thấy|Không có kết quả|không tìm được/i).first()).toBeVisible();
  40  |   });
  41  | 
  42  |   test('SF-004: mở bài từ kết quả tìm kiếm và đối chiếu tiêu đề, nội dung', async ({ page }) => {
  43  |     await find(page, 'iPhone');
  44  |     const heading = page.locator('main h3').first();
  45  |     await expect(heading).toContainText(/iPhone/i);
  46  |     const title = (await heading.innerText()).trim();
  47  |     await heading.click();
  48  |     await expect(page).not.toHaveURL(/\/search\?/);
  49  |     await expect(page.locator('h1')).toHaveText(title);
  50  |     await expect(page.locator('article')).toBeVisible();
  51  |     expect((await page.locator('article').innerText()).length).toBeGreaterThan(300);
  52  |   });
  53  | 
  54  |   test('SF-005: điều hướng danh mục Đánh giá', async ({ page }) => {
  55  |     const link = page.locator('a[href="/sforum/danh-gia"]').first();
  56  |     await expect(link).toBeVisible();
  57  |     const href = await link.getAttribute('href');
  58  |     await link.click();
  59  |     await expect(page).toHaveURL(new URL(href, 'https://cellphones.com.vn').href);
  60  |     await expect(page.locator('h1')).toContainText(/Đánh giá/i);
  61  |     await expect(page.locator('h3').filter({ visible: true }).first()).toBeVisible();
  62  |   });
  63  | 
  64  |   test('SF-006: logo đưa từ kết quả tìm kiếm về trang chủ Sforum', async ({ page }) => {
  65  |     await find(page, 'iPhone');
  66  |     await page.locator('#logo-header').click();
  67  |     await expect(page).toHaveURL(/\/sforum\/?$/);
  68  |     await expect(page.getByText('NỔI BẬT NHẤT', { exact: true })).toBeVisible();
  69  |   });
  70  | 
  71  |   test('SF-007: mở trực tiếp bài viết từ trang chủ Sforum', async ({ page }) => {
  72  |     const firstArticle = page
  73  |       .locator('main a[href^="/sforum/"]:not([href*="/tag/"]):not([href*="/search"])')
  74  |       .filter({ has: page.locator('h3') })
  75  |       .first();
  76  |     await expect(firstArticle).toBeVisible();
  77  |     const expectedTitle = (await firstArticle.locator('h3').innerText()).trim();
  78  |     await firstArticle.click();
  79  |     await expect(page).not.toHaveURL(/\/sforum\/?$/);
  80  |     await expect(page.locator('h1').first()).toContainText(expectedTitle.slice(0, 25));
  81  |     await expect(page.locator('article')).toBeVisible();
  82  |   });
  83  | 
  84  |   test('SF-008: điều hướng danh mục Thủ thuật', async ({ page }) => {
  85  |     const link = page.locator('a[href="/sforum/thu-thuat"]').first();
  86  |     await expect(link).toBeVisible();
  87  |     const href = await link.getAttribute('href');
  88  |     await link.click();
  89  |     await expect(page).toHaveURL(new URL(href, 'https://cellphones.com.vn').href);
  90  |     await expect(page.locator('h1')).toContainText(/Thủ thuật/i);
  91  |     await expect(page.locator('h3').filter({ visible: true }).first()).toBeVisible();
  92  |   });
  93  | 
  94  |   test('SF-009: bấm Xem thêm tại trang tìm kiếm tải thêm bài viết không trùng lặp', async ({ page }) => {
  95  |     await find(page, 'iPhone');
  96  |     await expect(page.locator('main h3').first()).toContainText(/iPhone/i);
  97  |     const before = await page.locator('main h3').count();
  98  |     const moreBtn = page.getByRole('button', { name: /Xem thêm/i }).first();
  99  |     await expect(moreBtn).toBeVisible();
  100 |     await moreBtn.click();
  101 |     await expect.poll(() => page.locator('main h3').count()).toBeGreaterThan(before);
  102 |     const titles = (await page.locator('main h3').allInnerTexts()).map(t => t.trim());
  103 |     expect(new Set(titles).size).toBe(titles.length);
  104 |   });
  105 | 
  106 |   test('SF-010: tìm kiếm tiếng Việt có dấu và không dấu đều trả về bài viết', async ({ page }) => {
  107 |     await find(page, 'điện thoại');
  108 |     await expect(page.locator('main h3').first()).toBeVisible();
  109 |     const countAccent = await page.locator('main h3').count();
  110 |     expect(countAccent).toBeGreaterThan(0);
  111 | 
  112 |     await open(page);
  113 |     await find(page, 'dien thoai');
  114 |     await expect(page.locator('main h3').first()).toBeVisible();
  115 |     expect(await page.locator('main h3').count()).toBeGreaterThan(0);
  116 |   });
```