# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Store Locator/StoreLocator.spec.cjs >> Store Locator — Hệ thống cửa hàng CellphoneS >> ST-003: lọc Hồ Chí Minh + Quận 1 và đối chiếu địa chỉ
- Location: Store Locator/StoreLocator.spec.cjs:41:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false

Call Log:
- Timeout 8000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - banner [ref=e6]:
      - generic [ref=e7]:
        - generic [ref=e9]:
          - generic [ref=e15]:
            - text: Sản phẩm
            - strong [ref=e16]: Chính hãng - Xuất VAT
            - text: đầy đủ
          - generic [ref=e22]:
            - strong [ref=e23]: Giao nhanh - Miễn phí
            - text: cho đơn 300k
          - generic [ref=e28]:
            - strong [ref=e29]: Thu cũ
            - text: giá ngon -
            - strong [ref=e30]: Lên đời
            - text: tiết kiệm
          - generic [ref=e36]:
            - text: Sản phẩm
            - strong [ref=e37]: Chính hãng - Xuất VAT
            - text: đầy đủ
          - generic [ref=e43]:
            - strong [ref=e44]: Giao nhanh - Miễn phí
            - text: cho đơn 300k
          - generic [ref=e49]:
            - strong [ref=e50]: Thu cũ
            - text: giá ngon -
            - strong [ref=e51]: Lên đời
            - text: tiết kiệm
        - generic [ref=e52]:
          - link "Cửa hàng gần bạn" [ref=e53] [cursor=pointer]:
            - /url: /dia-chi-cua-hang
          - link "Tra cứu đơn hàng" [ref=e61] [cursor=pointer]:
            - /url: https://smember.com.vn/order?company_id=cellphones
          - link "1800 2097" [ref=e66] [cursor=pointer]:
            - /url: tel:18002097
      - navigation [ref=e73]:
        - link [ref=e74] [cursor=pointer]:
          - /url: https://cellphones.com.vn/
          - img "CellphoneS" [ref=e76]
          - generic:
            - img "CellphoneS"
        - generic [ref=e77]:
          - button "Danh mục" [ref=e78] [cursor=pointer]
          - button "Hồ Chí Minh" [ref=e87] [cursor=pointer]
        - generic [ref=e97]:
          - button [ref=e99]
          - textbox "Bạn muốn mua gì hôm nay?" [ref=e104]
        - generic [ref=e105]:
          - generic [ref=e106] [cursor=pointer]:
            - generic [ref=e107]: Giỏ hàng
            - generic [ref=e108]: "0"
          - button "Đăng nhập" [ref=e115]
    - generic [ref=e122]:
      - generic [ref=e123]:
        - generic [ref=e124]:
          - img "CPS store" [ref=e126]
          - generic [ref=e127]:
            - generic [ref=e128]:
              - paragraph [ref=e133]: 186 cửa hàng
              - generic [ref=e134]:
                - img "CPS ant icon" [ref=e135]
                - paragraph [ref=e136]: ">3 triệu Smember"
              - generic [ref=e137]:
                - img "dtv-logo" [ref=e138]
                - paragraph [ref=e139]: 37 cửa hàng
              - generic [ref=e140]:
                - img "dtv-logo" [ref=e141]
                - paragraph [ref=e142]: 4 cửa hàng
            - paragraph [ref=e144]: "CellphoneS là hệ thống bán lẻ chính hãng các sản phẩm Apple, Samsung, Xiaomi, OPPO , ASUS, Sony, Lenovo, JBL,… phủ rộng khắp toàn quốc, đa dạng các thiết bị Điện thoại - Máy tính - Phụ kiện - Gia dụng - TV có giá bán tốt nhất và luôn có quầy trải nghiệm dùng thử. CellphoneS có CARES.vn - hệ thống trung tâm uỷ quyền chính hãng Apple bảo hành iPhone, iPad, Mac, Airpods,... CellphoneS có chuỗi cửa hàng dịch vụ bảo hành và chăm sóc điện thoại - máy tính Điện Thoại Vui. CellphoneS cung cấp dịch vụ mua hàng trả góp 3 không: không trả trước - không lãi suất - không phụ phí và miễn phí giao hàng tại nhà."
        - generic [ref=e145]:
          - generic [ref=e146]:
            - paragraph [ref=e147]: Vui lòng chọn hệ thống cửa hàng
            - generic [ref=e148]:
              - generic [ref=e149]:
                - img "cps-logo" [ref=e151] [cursor=pointer]
                - paragraph [ref=e152]: (Hệ thống bán lẻ)
              - generic [ref=e153]:
                - img "dtv-logo" [ref=e155] [cursor=pointer]
                - paragraph [ref=e156]: (Chăm sóc điện thoại - máy tính)
              - generic [ref=e157]:
                - img "asp-logo" [ref=e159] [cursor=pointer]
                - paragraph [ref=e160]: (Bảo hành ủy quyền Apple)
            - generic [ref=e161]:
              - textbox "Nhập vị trí để tìm cửa hàng gần nhất" [ref=e163]
              - generic [ref=e164]:
                - combobox [ref=e165] [cursor=pointer]:
                  - option "Chọn tỉnh/thành phố" [disabled]
                  - option "An Giang"
                  - option "Bà Rịa - Vũng Tàu"
                  - option "Bạc Liêu"
                  - option "Bắc Giang"
                  - option "Bắc Ninh"
                  - option "Bến Tre"
                  - option "Bình Dương"
                  - option "Bình Định"
                  - option "Bình Phước"
                  - option "Bình Thuận"
                  - option "Cà Mau"
                  - option "Cần Thơ"
                  - option "Đà Nẵng"
                  - option "Đắk Lắk"
                  - option "Đồng Nai"
                  - option "Đồng Tháp"
                  - option "Gia Lai"
                  - option "Hà Nam"
                  - option "Hà Nội"
                  - option "Hà Tĩnh"
                  - option "Hải Dương"
                  - option "Hải Phòng"
                  - option "Hậu Giang"
                  - option "Hòa Bình"
                  - option "Hồ Chí Minh" [selected]
                  - option "Hưng Yên"
                  - option "Khánh Hòa"
                  - option "Kiên Giang"
                  - option "Lạng Sơn"
                  - option "Lào Cai"
                  - option "Lâm Đồng"
                  - option "Long An"
                  - option "Nam Định"
                  - option "Nghệ An"
                  - option "Ninh Bình"
                  - option "Ninh Thuận"
                  - option "Phú Thọ"
                  - option "Phú Yên"
                  - option "Quảng Bình"
                  - option "Quảng Ngãi"
                  - option "Quảng Ninh"
                  - option "Quảng Trị"
                  - option "Sóc Trăng"
                  - option "Tây Ninh"
                  - option "Thái Bình"
                  - option "Thái Nguyên"
                  - option "Thanh Hóa"
                  - option "Thừa Thiên - Huế"
                  - option "Tiền Giang"
                  - option "Trà Vinh"
                  - option "Vĩnh Long"
                  - option "Vĩnh Phúc"
                  - option "Yên Bái"
                - combobox [ref=e166] [cursor=pointer]:
                  - option "Chọn quận/huyện" [disabled]
                  - option "Quận 1" [selected]
                  - option "Quận 2"
                  - option "Quận 4"
                  - option "Quận 5"
                  - option "Quận 6"
                  - option "Quận 7"
                  - option "Quận 8"
                  - option "Quận 9"
                  - option "Quận 10"
                  - option "Quận 11"
                  - option "Quận 12"
                  - option "Quận Thủ Đức"
                  - option "Huyện Hóc Môn"
                  - option "Huyện Bình Chánh"
                  - option "Huyện Nhà Bè"
                  - option "Huyện Củ Chi"
                  - option "Quận Tân Bình"
                  - option "Quận Bình Thạnh"
                  - option "Quận Gò Vấp"
                  - option "Quận Bình Tân"
                  - option "Quận Tân Phú"
                  - option "Quận Phú Nhuận"
          - generic [ref=e167]:
            - generic [ref=e168]:
              - generic [ref=e169]:
                - text: Có
                - strong [ref=e170]: "5"
                - text: cửa hàng khu vực Quận 1
              - generic [ref=e171] [cursor=pointer]:
                - paragraph [ref=e172]: CellphoneS 218-220 Trần Quang Khải, P. Tân Định, Q.1, TP. HCM
                - generic [ref=e173]:
                  - img "info" [ref=e174]
                  - strong [ref=e177]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e178]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e183]: "02871000218"
                - generic [ref=e188]:
                  - link "Gọi điện |" [ref=e189]:
                    - /url: tel:02871000218
                  - link "Chat Zalo |" [ref=e194]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e196]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 220 Trần Quang Khải, Tân Định, Quận 1,
                    - img "marker-google-logo" [ref=e197]
                    - text: Xem đường đi
              - generic [ref=e198] [cursor=pointer]:
                - paragraph [ref=e199]: CellphoneS 55B Trần Quang Khải, P. Tân Định, Q. 1, TP. HCM
                - generic [ref=e200]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e205]: "02871083355"
                - generic [ref=e210]:
                  - link "Gọi điện |" [ref=e211]:
                    - /url: tel:02871083355
                  - link "Chat Zalo |" [ref=e216]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e218]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 55B Trần Quang Khải, P, Quận 1,
                    - img "marker-google-logo" [ref=e219]
                    - text: Xem đường đi
              - generic [ref=e220] [cursor=pointer]:
                - paragraph [ref=e221]: CellphoneS 157-159 Nguyễn Thị Minh Khai, P. Phạm Ngũ Lão, Q. 1, TP. HCM
                - generic [ref=e222]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e227]: "02871066159"
                - generic [ref=e232]:
                  - link "Gọi điện |" [ref=e233]:
                    - /url: tel:02871066159
                  - link "Chat Zalo |" [ref=e238]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e240]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 157 - 159, Đ. Nguyễn Thị Minh Khai, Phường Phạm Ngũ Lão, Quận 1, Hồ Chí Minh 7000
                    - img "marker-google-logo" [ref=e241]
                    - text: Xem đường đi
              - generic [ref=e242] [cursor=pointer]:
                - paragraph [ref=e243]: CellphoneS 134 Nguyễn Thái Học, P. Phạm Ngũ Lão, Q.1, TP HCM
                - generic [ref=e244]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e249]: "02871000132"
                - generic [ref=e254]:
                  - link "Gọi điện |" [ref=e255]:
                    - /url: tel:02871000132
                  - link "Chat Zalo |" [ref=e260]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e262]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng điện thoại CellphoneS - Nguyễn Thái Học, 134 Nguyễn Thái Học, Phường Phạm Ngũ Lão, Quận 1,
                    - img "marker-google-logo" [ref=e263]
                    - text: Xem đường đi
              - generic [ref=e264] [cursor=pointer]:
                - paragraph [ref=e265]: CellphoneS Kho tổng Hồ Chí Minh
                - link [ref=e267]:
                  - /url: ""
                  - img "marker-google-logo" [ref=e268]
                  - text: Xem đường đi
              - generic [ref=e269] [cursor=pointer]: Hiển thị thông tin tất cả cửa hàng
            - generic [ref=e271] [cursor=pointer]:
              - generic [ref=e272]:
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
                - generic:
                  - img "location icon"
              - link "Map4D Logo" [ref=e296]:
                - /url: https://www.map4d.vn/
        - generic [ref=e298]:
          - heading "Dạo online cửa hàng CellphoneS" [level=3] [ref=e299]
          - generic [ref=e301]:
            - generic [ref=e302]:
              - img "Hình ảnh cửa hàng CellphoneS ảnh 1" [ref=e305]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 2" [ref=e308]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 3" [ref=e311]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 4" [ref=e314]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 5" [ref=e317]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 7" [ref=e320]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 9" [ref=e323]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 10" [ref=e326]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 11" [ref=e329]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 12" [ref=e332]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 13" [ref=e335]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 15" [ref=e338]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 16" [ref=e341]
            - generic [ref=e342]:
              - button "Go to slide 1" [ref=e343] [cursor=pointer]
              - button "Go to slide 2" [ref=e344] [cursor=pointer]
              - button "Go to slide 3" [ref=e345] [cursor=pointer]
              - button "Go to slide 4" [ref=e346] [cursor=pointer]
              - button "Go to slide 5" [ref=e347] [cursor=pointer]
            - button "Next slide" [ref=e348] [cursor=pointer]
        - generic [ref=e352]:
          - heading "Dạo online cửa hàng DTV" [level=3] [ref=e353]
          - generic [ref=e355]:
            - generic [ref=e356]:
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 1" [ref=e359]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 2" [ref=e362]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 3" [ref=e365]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 4" [ref=e368]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 5" [ref=e371]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 6" [ref=e374]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 10" [ref=e377]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 11" [ref=e380]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 12" [ref=e383]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 13" [ref=e386]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 14" [ref=e389]
            - generic [ref=e390]:
              - button "Go to slide 1" [ref=e391] [cursor=pointer]
              - button "Go to slide 2" [ref=e392] [cursor=pointer]
              - button "Go to slide 3" [ref=e393] [cursor=pointer]
              - button "Go to slide 4" [ref=e394] [cursor=pointer]
            - button "Next slide" [ref=e395] [cursor=pointer]
        - generic [ref=e399]:
          - heading [level=3] [ref=e400]:
            - text: Xem hình ảnh
            - link "CARES.vn" [ref=e401] [cursor=pointer]:
              - /url: https://cares.vn
            - text: "- Trung tâm bảo hành Apple uỷ quyền chính hãng của CellphoneS"
          - generic [ref=e403]:
            - generic [ref=e404]:
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 1" [ref=e407]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 2" [ref=e410]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 3" [ref=e413]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 4" [ref=e416]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 5" [ref=e419]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 6" [ref=e422]
            - generic [ref=e423]:
              - button "Go to slide 1" [ref=e424] [cursor=pointer]
              - button "Go to slide 2" [ref=e425] [cursor=pointer]
            - button "Next slide" [ref=e426] [cursor=pointer]
        - generic [ref=e430]:
          - table [ref=e431]:
            - rowgroup [ref=e432]:
              - row [ref=e433]:
                - columnheader "LIÊN HỆ" [ref=e434]
                - columnheader "HỢP TÁC KINH DOANH" [ref=e435]
            - rowgroup [ref=e436]:
              - row [ref=e437]:
                - cell [ref=e438]:
                  - paragraph [ref=e439]:
                    - strong [ref=e440]: Tổng đài miễn phí
                  - list [ref=e441]:
                    - listitem [ref=e442]:
                      - text: "Mua hàng:"
                      - link "1800.2097" [ref=e443] [cursor=pointer]:
                        - /url: tel:18002097
                      - text: (7h30 - 22h00)
                    - listitem [ref=e444]:
                      - text: "Khiếu nại, góp ý:"
                      - link "1800.2063" [ref=e445] [cursor=pointer]:
                        - /url: tel:18002063
                      - text: (8h00 - 21h00)
                    - listitem [ref=e446]:
                      - text: "Trung tâm bảo hành:"
                      - link "1800.2064" [ref=e447] [cursor=pointer]:
                        - /url: tel:18002064
                      - text: (8h00 - 21h30)
                - cell [ref=e448]:
                  - paragraph [ref=e449]:
                    - strong [ref=e450]: "Cho thuê mặt bằng:"
                    - text: Mr. Toan
                    - link "toan.nguyen@cellphones.com.vn" [ref=e451] [cursor=pointer]:
                      - /url: mailto:toan.nguyen@cellphones.com.vn
                  - paragraph
                - cell [ref=e452]:
                  - paragraph [ref=e453]:
                    - strong [ref=e454]:
                      - strong [ref=e455]:
                        - strong [ref=e456]: "Bán hàng doanh nghiệp:"
                    - text: "Tại Miền Nam:- Phòng Doanh Nghiệp Miền Nam:"
                    - link "02871009350" [ref=e457] [cursor=pointer]:
                      - /url: tel:02871009350
                    - text: (Line 1351 - 1346) -
                    - link "phongb2b@cellphones.com.vn" [ref=e458] [cursor=pointer]:
                      - /url: mailto:phongb2b@cellphones.com.vn
                    - text: "Tại Miền Bắc - Trung:- Phòng Doanh Nghiệp Miền Bắc:"
                    - link "02471037999" [ref=e459] [cursor=pointer]:
                      - /url: tel:02471037999
                    - text: (Line 3013 - 3014 - 3101) -
                    - link "b2bmienbac@cellphones.com.vn" [ref=e460] [cursor=pointer]:
                      - /url: mailto:ecom@cellphones.com.vn
              - row [ref=e461]:
                - cell [ref=e462]:
                  - paragraph [ref=e463]:
                    - link [ref=e464] [cursor=pointer]:
                      - /url: mailto:ecom@cellphones.com.vn
                      - strong [ref=e465]: "Xem thêm:"
                  - list [ref=e466]:
                    - listitem [ref=e467]:
                      - link "Dịch vụ bán hàng doanh nghiệp B2B" [ref=e468] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
                      - text: ": Giá tốt nhất"
                    - listitem [ref=e469]:
                      - link "Thu cũ đổi mới sản phẩm trợ giá tốt nhất" [ref=e470] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/thu-cu-doi-moi
                    - listitem [ref=e471]:
                      - link "Nhiều ưu đãi thanh toán từ VNPAY-QR, ZaloPay, MPOS,... và các ngân hàng BIDV, Shinhan, Vietcombank,..." [ref=e472] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/danh-sach-khuyen-mai#gift
                    - listitem [ref=e473]: Thanh toán hóa đơn trả góp, điện, nước, internet (thanh toán bằng tiền mặt hoặc cà thẻ ATM)
                    - listitem [ref=e474]:
                      - 'link "Trả góp từ 0% qua thẻ tín dụng quốc tế với trên 20 ngân hàng & công ty tài chính: Home Credit, Fe Credit, HD Saison, Mirae Asset" [ref=e475] [cursor=pointer]':
                        - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                    - listitem [ref=e476]:
                      - link:
                        - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                      - link "Hướng dẫn hoàn thuế VAT cho khách nước ngoài (VAT Refund Guide for International Customers)" [ref=e477] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/vat-refund
          - paragraph
        - generic [ref=e478]:
          - generic [ref=e479]:
            - paragraph [ref=e480]: Hỏi và đáp
            - generic [ref=e481]:
              - img "cps ant icon" [ref=e482]
              - generic [ref=e483]:
                - paragraph [ref=e485]: Hãy đặt câu hỏi cho chúng tôi
                - paragraph [ref=e486]: CellphoneS sẽ phản hồi trong vòng 1 giờ. Nếu Quý khách gửi câu hỏi sau 22h, chúng tôi sẽ trả lời vào sáng hôm sau. Thông tin có thể thay đổi theo thời gian, vui lòng đặt câu hỏi để nhận được cập nhật mới nhất!
                - generic [ref=e488]:
                  - textbox "Viết câu hỏi của bạn tại đây" [ref=e489]
                  - button "Gửi câu hỏi" [ref=e490] [cursor=pointer]
          - generic [ref=e494]:
            - paragraph: CellphoneS sẽ trả lời trong 1 giờ (sau 22h, phản hồi vào sáng hôm sau). Một số thông tin có thể thay đổi, Quý khách hãy đặt câu hỏi để được cập nhật mới nhất.
            - generic [ref=e495]:
              - generic [ref=e497]:
                - generic [ref=e498]:
                  - generic [ref=e499]:
                    - generic [ref=e500]: "N"
                    - paragraph [ref=e502]: Nguyễn thị thuý
                  - generic [ref=e503]: 2 ngày trước
                - generic [ref=e507]:
                  - paragraph [ref=e509]: Tôi muốn mua hàng ở cơ sở bình hàn hải dương, có ship hàng ngay đc k nhỉ
                  - button "Phản hồi" [ref=e510] [cursor=pointer]
                  - generic [ref=e514]: Thu gọn phản hồi
                - generic [ref=e521]:
                  - generic [ref=e522]:
                    - generic [ref=e523]:
                      - paragraph [ref=e529]: Quản trị viên
                      - generic [ref=e530]: QTV
                    - generic [ref=e531]: 2 ngày trước
                  - generic [ref=e535]:
                    - generic [ref=e536]: Chào chị Thuý
                    - generic [ref=e538]: Dạ mình có đang quan tâm sản phẩm nào cụ thể không ạ
                    - generic [ref=e540]: Mong nhận được phản hồi từ mình ạ.
                    - button "Phản hồi" [ref=e542] [cursor=pointer]
              - generic [ref=e547]:
                - generic [ref=e548]:
                  - generic [ref=e549]:
                    - generic [ref=e550]: L
                    - paragraph [ref=e552]: Lê Thế Hiếu
                  - generic [ref=e553]: 4 ngày trước
                - generic [ref=e557]:
                  - paragraph [ref=e559]: Cho em xin số điện thoại zalo để trao đổi tư vấn mua hàng với ạ
                  - button "Phản hồi" [ref=e560] [cursor=pointer]
                  - generic [ref=e564]: Thu gọn phản hồi
                - generic [ref=e571]:
                  - generic [ref=e572]:
                    - generic [ref=e573]:
                      - paragraph [ref=e579]: Quản trị viên
                      - generic [ref=e580]: QTV
                    - generic [ref=e581]: 4 ngày trước
                  - generic [ref=e585]:
                    - generic [ref=e586]: Chào Anh Hiếu !
                    - generic [ref=e588]: Dạ mình có thể nhắn qua zalo https://zalo.me/3894196696*****63 nhé
                    - button "Phản hồi" [ref=e590] [cursor=pointer]
              - generic [ref=e595]:
                - generic [ref=e596]:
                  - generic [ref=e597]:
                    - generic [ref=e598]: D
                    - paragraph [ref=e600]: Dinh Thinh
                  - generic [ref=e601]: 4 ngày trước
                - generic [ref=e605]:
                  - paragraph [ref=e607]: A vừa mua Sạc StarGO Powergo Charge có màn hình 2C1A 100W buổi tối 27/11/2026 mà thấy cổng type C số 2 và usb sử dụng được còn cổng type C số 1 không được, đã đổi dây và thiết bị sạc khác nhau, cổng số 1 vẫn không hoạt động. A mua loại 100w, giờ lên làm thế nào? Có được đổi sang cái khác khi đem qua cửa hàng không ? Nhà a gần CellphoneS 361 Ngọc Hồi, X. Văn Điển, H. Thanh Trì, Hà Nội
                  - button "Phản hồi" [ref=e608] [cursor=pointer]
                  - generic [ref=e612]: Thu gọn phản hồi
                - generic [ref=e619]:
                  - generic [ref=e620]:
                    - generic [ref=e621]:
                      - paragraph [ref=e627]: Quản trị viên
                      - generic [ref=e628]: QTV
                    - generic [ref=e629]: 4 ngày trước
                  - generic [ref=e633]:
                    - generic [ref=e634]: Chào anh Thinh,
                    - generic [ref=e636]: dạ em xin gửi lại thông tin đến cửa hàng kiểm tra và liên hệ thông tin đến mình trước 13h hôm nay qua sdt *****xxx ạ
                    - button "Phản hồi" [ref=e638] [cursor=pointer]
              - generic [ref=e643]:
                - generic [ref=e644]:
                  - generic [ref=e645]:
                    - generic [ref=e646]: T
                    - paragraph [ref=e648]: Tila
                  - generic [ref=e649]: 6 ngày trước
                - generic [ref=e653]:
                  - paragraph [ref=e655]: Iphone 16 pro max mình bị vỡ nhẹ lưng gần camera và kính camera cũng bị nứt 1 phần thì có sửa được không?
                  - button "Phản hồi" [ref=e656] [cursor=pointer]
                  - generic [ref=e660]: Thu gọn phản hồi
                - generic [ref=e667]:
                  - generic [ref=e668]:
                    - generic [ref=e669]:
                      - paragraph [ref=e675]: Quản trị viên
                      - generic [ref=e676]: QTV
                    - generic [ref=e677]: 6 ngày trước
                  - generic [ref=e681]:
                    - generic [ref=e682]: Dạ xin chào chị Tila
                    - generic [ref=e684]: hiện tại CellphoneS chưa cung cấp dịch vụ sửa chữa. mình có thể tham khảo cửa hàng Điện Thoại Vui – hệ thống sửa chữa, là một thành viên của CellphoneS tại website https://dienthoaivui.com.vn/ hoặc gọi tổng đài miễn phí 18002064 để được tư vấn thêm ạ.
                    - button "Phản hồi" [ref=e686] [cursor=pointer]
              - generic [ref=e691]:
                - generic [ref=e692]:
                  - generic [ref=e693]:
                    - generic [ref=e694]: "N"
                    - paragraph [ref=e696]: Nguyễn Hữu Thái
                  - generic [ref=e697]: 6 ngày trước
                - generic [ref=e701]:
                  - paragraph [ref=e703]: Apad A16 bị lỗi không nhận vân tay bảo hành sử lý sao vậy shop
                  - button "Phản hồi" [ref=e704] [cursor=pointer]
                  - generic [ref=e708]: Thu gọn phản hồi
                - generic [ref=e715]:
                  - generic [ref=e716]:
                    - generic [ref=e717]:
                      - paragraph [ref=e723]: Quản trị viên
                      - generic [ref=e724]: QTV
                    - generic [ref=e725]: 6 ngày trước
                  - generic [ref=e729]:
                    - generic [ref=e730]: Dạ xin chào anh Thái
                    - generic [ref=e732]: em kiểm tra thì mình có mua sản phẩm APPLE IPAD 11 A16 WIFI 128GB 2025 XANH DƯƠNG CHÍNH HÃNG (MD4A4) 21/05/2026 15:52
                    - generic [ref=e734]: Sản phẩm còn bảo hành chính hãng ạ
                    - generic [ref=e736]: dạ với tình trạng này thì mình vui lòng mang sản phẩm ra cửa hàng CellphoneS bất kỳ để nhân viên kỹ thuật kiểm tra sản phẩm cho mình ạ
                    - generic [ref=e738]: CellphoneS sẽ tiếp nhận, gửi về trung tâm bảo hành hãng bảo hành ạ
                    - button "Phản hồi" [ref=e740] [cursor=pointer]
              - generic [ref=e745]:
                - generic [ref=e746]:
                  - generic [ref=e747]:
                    - generic [ref=e748]: V
                    - paragraph [ref=e750]: Vo quang vinh
                  - generic [ref=e751]: 1 tuần trước
                - generic [ref=e755]:
                  - paragraph [ref=e757]: CellphoneS ở Long An cũng có giảm giá ngày đen tối lúc mấy giờ vậy anh?
                  - button "Phản hồi" [ref=e758] [cursor=pointer]
                  - generic [ref=e762]: Thu gọn phản hồi
                - generic [ref=e769]:
                  - generic [ref=e770]:
                    - generic [ref=e771]:
                      - paragraph [ref=e777]: Quản trị viên
                      - generic [ref=e778]: QTV
                    - generic [ref=e779]: 1 tuần trước
                  - generic [ref=e783]:
                    - generic [ref=e784]: Xin chào Anh Vo Quang Vinh ạ
                    - generic [ref=e786]: Dạ chương trình Black Friday tại CellphoneS áp dụng từ ngày 27/11 đến hết ngày 30/11/2026 trên toàn hệ thống, bao gồm các cửa hàng tại Long An ạ.
                    - generic [ref=e788]: Các sản phẩm Flash Sale sẽ có khung giờ ưu đãi riêng và số lượng giới hạn. Hiện chưa có lịch giờ giảm giá cố định cho từng cửa hàng. Mình có thể theo dõi trên website CellphoneS để cập nhật deal mới nhất nhé ạ!
                    - generic [ref=e791]:
                      - text: "Em gửi mình link chương trình:"
                      - link "https://cellphones.com.vn/black-friday" [ref=e792] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/black-friday
                      - text: ạ.
                    - generic [ref=e793]: Thân mến.
                    - button "Phản hồi" [ref=e795] [cursor=pointer]
              - generic [ref=e800]:
                - generic [ref=e801]:
                  - generic [ref=e802]:
                    - generic [ref=e803]: V
                    - paragraph [ref=e805]: Vo quang vinh
                  - generic [ref=e806]: 1 tuần trước
                - generic [ref=e810]:
                  - paragraph [ref=e812]: Vào ngày đen tối 27/11/2026, mua A57 Samsung có giảm giá 50℅ không QTV?
                  - button "Phản hồi" [ref=e813] [cursor=pointer]
                  - generic [ref=e817]: Thu gọn phản hồi
                - generic [ref=e824]:
                  - generic [ref=e825]:
                    - generic [ref=e826]:
                      - paragraph [ref=e832]: Quản trị viên
                      - generic [ref=e833]: QTV
                    - generic [ref=e834]: 1 tuần trước
                  - generic [ref=e838]:
                    - generic [ref=e839]: Xin chào Anh Vo Quang Vinh ạ
                    - generic [ref=e841]: Dạ chương trình Black Fire-Day tại CellphoneS diễn ra từ ngày 27/11 đến 30/11/2026 với ưu đãi giảm giá lên đến 50% cho một số sản phẩm ạ. Tuy nhiên, hiện chưa có thông tin xác nhận Samsung Galaxy A57 được giảm riêng 50%.
                    - generic [ref=e844]:
                      - text: Mình theo dõi chương trình vào ngày 27/11 để cập nhật giá ưu đãi tốt nhất nhé ạ .
                      - link "https://cellphones.com.vn/black-friday" [ref=e845] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/black-friday
                      - text: a
                    - generic [ref=e846]: Xin thông tin tới Anh ạ
                    - button "Phản hồi" [ref=e848] [cursor=pointer]
              - generic [ref=e853]:
                - generic [ref=e854]:
                  - generic [ref=e855]:
                    - generic [ref=e856]: "n"
                    - paragraph [ref=e858]: nguyễn quốc hưng
                  - generic [ref=e859]: 1 tuần trước
                - generic [ref=e863]:
                  - paragraph [ref=e865]: Ad ơi cho mình hỏi là mình mua 1 sản phẩm của cellphones xong mình đem đi bảo hành tại 1 cửa hàng khác của cellphones thì có được ko ạ
                  - button "Phản hồi" [ref=e866] [cursor=pointer]
                  - generic [ref=e870]: Thu gọn phản hồi
                - generic [ref=e877]:
                  - generic [ref=e878]:
                    - generic [ref=e879]:
                      - paragraph [ref=e885]: Quản trị viên
                      - generic [ref=e886]: QTV
                    - generic [ref=e887]: 1 tuần trước
                  - generic [ref=e891]:
                    - generic [ref=e892]: Chào anh nguyễn quốc hưng
                    - generic [ref=e894]: Dạ mình có thể mang sản phẩm mua tại CellphoneS đến bảo hành ở tất cả chi nhánh toàn quốc ạ, mình đến đọc số điện thoại để bên em kiểm tra hỗ trợ bảo hành cho mình
                    - generic [ref=e896]: Thân mến.
                    - button "Phản hồi" [ref=e898] [cursor=pointer]
              - generic [ref=e903]:
                - generic [ref=e904]:
                  - generic [ref=e905]:
                    - generic [ref=e906]: "n"
                    - paragraph [ref=e908]: nguyen the thuc
                  - generic [ref=e909]: 1 tuần trước
                - generic [ref=e913]:
                  - paragraph [ref=e915]: M mới mua máy đt Oppo a6t bjo muốn đổi sang máy khác có đc ko
                  - button "Phản hồi" [ref=e916] [cursor=pointer]
                  - generic [ref=e920]: Thu gọn phản hồi
                - generic [ref=e927]:
                  - generic [ref=e928]:
                    - generic [ref=e929]:
                      - paragraph [ref=e935]: Quản trị viên
                      - generic [ref=e936]: QTV
                    - generic [ref=e937]: 1 tuần trước
                  - generic [ref=e941]:
                    - generic [ref=e942]: Chào Anh Thuc
                    - generic [ref=e944]: Dạ hiện em kiểm tra SĐT *****315 chưa có thông tin mua hàng sản phẩm điện thoại Oppo a6t. Mình có thể cho em xin SĐT khác để em kiểm tra nhé. Mong nhận được phản hồi từ Anh
                    - button "Phản hồi" [ref=e946] [cursor=pointer]
              - generic [ref=e951]:
                - generic [ref=e952]:
                  - generic [ref=e953]:
                    - generic [ref=e954]: Đ
                    - paragraph [ref=e956]: Đặng Dũng
                  - generic [ref=e957]: 2 tuần trước
                - generic [ref=e961]:
                  - paragraph [ref=e963]: Chỉ nhánh ở tây ninh 855 đường cách mạng tháng 8 còn bán điện thoại gaming black shark 4s không ạ
                  - button "Phản hồi" [ref=e964] [cursor=pointer]
                  - generic [ref=e968]: Thu gọn phản hồi
                - generic [ref=e975]:
                  - generic [ref=e976]:
                    - generic [ref=e977]:
                      - paragraph [ref=e983]: Quản trị viên
                      - generic [ref=e984]: QTV
                    - generic [ref=e985]: 2 tuần trước
                  - generic [ref=e989]:
                    - generic [ref=e990]: Chào Anh Dũng!
                    - generic [ref=e992]: Dạ rất tiếc hiện bên em chưa có sản phẩm mình quan tâm ạ
                    - generic [ref=e995]:
                      - text: Mình tham khảo
                      - link "https://cellphones.com.vn/dien-thoai-xiaomi-17t.html" [ref=e996] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
                    - link "https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html" [ref=e999] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html
                    - generic [ref=e1000]: Mình nhớ chọn khu vực để có giá ưu đãi chính xác nhé
                    - button "Phản hồi" [ref=e1002] [cursor=pointer]
                    - generic [ref=e1006]: Xem tất cả 3 phản hồi
              - button "Xem thêm 7011 bình luận" [ref=e1011] [cursor=pointer]
      - strong [ref=e1016] [cursor=pointer]: Liên hệ
    - contentinfo [ref=e1022]:
      - generic [ref=e1025]:
        - generic [ref=e1026]:
          - generic [ref=e1027]:
            - paragraph [ref=e1029]: Tổng đài hỗ trợ miễn phí
            - list [ref=e1031]:
              - listitem [ref=e1032]:
                - generic [ref=e1033]:
                  - strong [ref=e1034]: Mua hàng - bảo hành
                  - text: ":"
                  - link [ref=e1035] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1036]: "1800.2097"
                  - text: "- phím 1 (7h30 - 22h00)"
                  - strong [ref=e1037]: Hỗ trợ kỹ thuật
                  - text: ":"
                  - link [ref=e1038] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1039]: "1800.2097"
                  - text: "- phím 2 (7h30 - 22h00)"
              - listitem [ref=e1040]:
                - generic [ref=e1041]:
                  - strong [ref=e1042]: Khiếu nại
                  - text: ":"
                  - link [ref=e1043] [cursor=pointer]:
                    - /url: tel:18002063
                    - strong [ref=e1044]: "1800.2063"
                  - text: (8h00 - 21h30)
          - generic [ref=e1045]:
            - paragraph [ref=e1047]: Phương thức thanh toán
            - list [ref=e1049]:
              - listitem [ref=e1050]:
                - link "Apple Pay":
                  - /url: https://cellphones.com.vn/sforum/apple-pay-viet-nam
                  - img "Apple Pay"
              - listitem [ref=e1051]:
                - link "Vnpay":
                  - /url: https://cellphones.com.vn/sforum/vnpay-la-gi-cach-dang-ky-vnpay-thanh-toan-vnpay-chi-tiet
                  - img "Vnpay"
              - listitem [ref=e1052]:
                - link "MoMo":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-vi-momo-cellphones
                  - img "MoMo"
              - listitem [ref=e1053]:
                - link "Onepay":
                  - /url: https://cellphones.com.vn/huong-dan-mua-hang-va-thanh-toan-qua-cong-onepay
                  - img "Onepay"
              - listitem [ref=e1054]:
                - link "Kredivo":
                  - /url: https://cellphones.com.vn/uu-dai-doi-tac/kredivo
                  - img "Kredivo"
              - listitem [ref=e1055]:
                - link "Zalopay":
                  - /url: https://cellphones.com.vn/sforum/huong-dan-toan-bang-zalopay-khi-mua-hang-tren-website-cellphones
                  - img "Zalopay"
              - listitem [ref=e1056]:
                - link "Fundiin":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-cong-fundiin-tren-website-cellphones
                  - img "Fundiin"
          - generic [ref=e1057]:
            - paragraph [ref=e1058]: ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI
            - generic [ref=e1059]:
              - paragraph [ref=e1060]: Nhận ngay voucher 10%
              - paragraph [ref=e1061]: Voucher sẽ được gửi sau 24h, chỉ áp dụng cho khách hàng mới
            - generic [ref=e1062]:
              - text: Email
              - textbox "Email" [ref=e1063]:
                - /placeholder: Nhập email của bạn
            - generic [ref=e1064]:
              - text: Số điện thoại
              - textbox "Số điện thoại" [ref=e1065]:
                - /placeholder: Nhập số điện thoại của bạn
            - paragraph [ref=e1066]:
              - text: Bằng việc đăng ký nhận tin, bạn đã đọc và đồng ý với
              - link "Chính sách bảo mật của CellphoneS." [ref=e1067] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=privacy-policy
            - button "ĐĂNG KÝ NGAY" [ref=e1069] [cursor=pointer]
        - generic [ref=e1070]:
          - paragraph [ref=e1072]: Thông tin và chính sách
          - list [ref=e1074]:
            - listitem [ref=e1075]:
              - link "Mua hàng và thanh toán Online" [ref=e1076] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1077]:
              - link "Mua hàng trả góp" [ref=e1078] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tra-gop
            - listitem [ref=e1079]:
              - link "Mua hàng trả góp bằng thẻ tín dụng" [ref=e1080] [cursor=pointer]:
                - /url: https://cellphones.com.vn/huong-dan-mua-hang-tra-gop-bang-the-tin-dung-tai-cellphones
            - listitem [ref=e1081]:
              - link "Chính sách giao hàng" [ref=e1082] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1083]:
              - link "Chính sách đổi trả" [ref=e1084] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=refund-policy
            - listitem [ref=e1085]:
              - link "Tra điểm Smember" [ref=e1086] [cursor=pointer]:
                - /url: https://smember.com.vn?company_id=cellphones
            - listitem [ref=e1087]:
              - link "Xem ưu đãi Smember" [ref=e1088] [cursor=pointer]:
                - /url: https://cellphones.com.vn/uu-dai-smember
            - listitem [ref=e1089]:
              - link "Tra thông tin bảo hành" [ref=e1090] [cursor=pointer]:
                - /url: https://smember.com.vn/warranty?company_id=cellphones
            - listitem [ref=e1091]:
              - link "Tra cứu hoá đơn điện tử" [ref=e1092] [cursor=pointer]:
                - /url: https://hddt.cellphones.com.vn/
            - listitem [ref=e1093]:
              - link "Thông tin hoá đơn mua hàng" [ref=e1094] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-hoa-don-khi-mua-hang-cellphones
            - listitem [ref=e1095]:
              - link "Trung tâm bảo hành chính hãng" [ref=e1096] [cursor=pointer]:
                - /url: https://cellphones.com.vn/bao-hanh/apple
            - listitem [ref=e1097]:
              - link "Quy định về việc sao lưu dữ liệu" [ref=e1098] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-viec-sao-luu-du-lieu
            - listitem [ref=e1099]:
              - link "Chính sách khui hộp sản phẩm Apple" [ref=e1100] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-khui-hop-apple
            - listitem [ref=e1101]:
              - link "VAT Refund" [ref=e1102] [cursor=pointer]:
                - /url: https://cellphones.com.vn/vat-refund
        - generic [ref=e1103]:
          - paragraph [ref=e1105]: Dịch vụ và thông tin khác
          - generic [ref=e1106]:
            - list [ref=e1107]:
              - listitem [ref=e1108]:
                - link "Khách hàng doanh nghiệp (B2B)" [ref=e1109] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
              - listitem [ref=e1110]:
                - link "Ưu đãi thanh toán" [ref=e1111] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/danh-sach-khuyen-mai
              - listitem [ref=e1112]:
                - link "Quy chế hoạt động" [ref=e1113] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos
              - listitem [ref=e1114]:
                - link "Chính sách bảo mật thông tin cá nhân" [ref=e1115] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos?part=privacy-policy
              - listitem [ref=e1116]:
                - link "Chính sách bảo mật dữ liệu đánh giá trên Zalo mini app" [ref=e1117] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/quy-dinh-dang-tai-danh-gia-tren-zalo-mini-app
              - listitem [ref=e1118]:
                - link "Chính sách Bảo hành" [ref=e1119] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/chinh-sach-bao-hanh
              - listitem [ref=e1120]:
                - link "Liên hệ hợp tác kinh doanh" [ref=e1121] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/lien-he-hop-tac
              - listitem [ref=e1122]:
                - link "Tuyển dụng" [ref=e1123] [cursor=pointer]:
                  - /url: https://tuyendung.cellphones.com.vn/
              - listitem [ref=e1124]:
                - link "Dịch vụ bảo hành mở rộng" [ref=e1125] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/bieu-phi-bao-hanh-mo-rong
              - listitem [ref=e1126]:
                - link "YouTube Shopping Affiliate" [ref=e1127] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/youtube-shopping-affiliate
              - listitem [ref=e1128]:
                - generic [ref=e1129]:
                  - paragraph [ref=e1130]: Mua sắm dễ dàng – Ưu đãi ngập tràn cùng app CellphoneS
                  - generic [ref=e1131]:
                    - img "QR tải app" [ref=e1132]
                    - generic [ref=e1133]:
                      - link "Tải app từ Google Play" [ref=e1134] [cursor=pointer]:
                        - /url: https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember
                        - img "Tải app từ Google Play"
                      - link "Tải app từ App Store" [ref=e1135] [cursor=pointer]:
                        - /url: https://apps.apple.com/vn/app/smember/id6502395577?l=vi
                        - img "Tải app từ App Store"
            - generic [ref=e1139]:
              - paragraph [ref=e1140]: Định giá máy chuyên sâu
              - generic [ref=e1141]:
                - paragraph [ref=e1142]: Miễn phí • Chỉ 2 phút
                - button "Định giá ngay" [ref=e1143] [cursor=pointer]
        - generic [ref=e1144]:
          - paragraph [ref=e1146]: Kết nối với CellphoneS
          - generic [ref=e1147]:
            - generic [ref=e1148]:
              - link "CellphoneS Youtube Chanel":
                - /url: https://www.youtube.com/@CellphoneSOfficial
                - img "CellphoneS Youtube Chanel"
            - generic [ref=e1149]:
              - link "CellphoneS Fanpage":
                - /url: https://www.facebook.com/CellphoneSVietnam
                - img "CellphoneS Fanpage"
            - generic [ref=e1150]:
              - link "CellphoneS Instagram":
                - /url: https://www.instagram.com/cellphonesvn/
                - img "CellphoneS Instagram"
            - generic [ref=e1151]:
              - link "CellphoneS Tiktok":
                - /url: https://www.tiktok.com/@cellphones.official
                - img "CellphoneS Tiktok"
            - generic [ref=e1152]:
              - link "CellphoneS Zalo":
                - /url: https://oa.zalo.me/3894196696036261863
                - img "CellphoneS Zalo"
          - paragraph [ref=e1154]: Website thành viên
          - generic [ref=e1155]:
            - generic [ref=e1156]:
              - paragraph [ref=e1157]: Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính
              - link "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính" [ref=e1158] [cursor=pointer]:
                - /url: https://dienthoaivui.com.vn
                - img "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính"
            - generic [ref=e1159]:
              - paragraph [ref=e1160]: Trung tâm bảo hành uỷ quyền Apple
              - link "Trung tâm bảo hành uỷ quyền Apple" [ref=e1161] [cursor=pointer]:
                - /url: https://cares.vn/
                - img "Trung tâm bảo hành uỷ quyền Apple"
            - generic [ref=e1162]:
              - paragraph [ref=e1163]: Kênh thông tin giải trí công nghệ cho giới trẻ
              - link "Kênh thông tin giải trí công nghệ cho giới trẻ" [ref=e1164] [cursor=pointer]:
                - /url: https://schannel.vn/
                - img "Kênh thông tin giải trí công nghệ cho giới trẻ"
            - generic [ref=e1165]:
              - paragraph [ref=e1166]: Trang thông tin công nghệ mới nhất
              - link "Trang thông tin công nghệ mới nhất" [ref=e1167] [cursor=pointer]:
                - /url: https://cellphones.com.vn/sforum
                - img "Trang thông tin công nghệ mới nhất"
      - generic [ref=e1169]:
        - generic [ref=e1171]:
          - generic [ref=e1172]:
            - generic [ref=e1173]:
              - generic [ref=e1175]:
                - link "iPhone 18 Pro" [ref=e1176] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/iphone-18-pro.html
                - generic [ref=e1178]: "|"
              - link "iPhone 18 Pro Max" [ref=e1181] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-18-pro-max.html
            - generic [ref=e1183]:
              - generic [ref=e1185]:
                - link "iPhone Duo" [ref=e1186] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-duo.html
                - generic [ref=e1188]: "|"
              - generic [ref=e1190]:
                - link "iPhone 17" [ref=e1191] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-17.html
                - generic [ref=e1193]: "|"
              - link "iPhone 17 Pro Max" [ref=e1196] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-17-pro-max.html
            - generic [ref=e1198]:
              - generic [ref=e1200]:
                - link "iPhone 16" [ref=e1201] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-16.html
                - generic [ref=e1203]: "|"
              - generic [ref=e1205]:
                - link "iPhone cũ" [ref=e1206] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/hang-cu/iphone.html
                - generic [ref=e1208]: "|"
              - link "Macbook Neo" [ref=e1211] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/mac/macbook-neo.html
          - generic [ref=e1213]:
            - generic [ref=e1214]:
              - generic [ref=e1216]:
                - link "Điện thoại" [ref=e1217] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile.html
                - generic [ref=e1219]: "|"
              - generic [ref=e1221]:
                - link "Điện thoại iPhone" [ref=e1222] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple.html
                - generic [ref=e1224]: "|"
              - link "Xiaomi" [ref=e1227] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/xiaomi.html
            - generic [ref=e1229]:
              - generic [ref=e1231]:
                - link "Điện thoại Samsung Galaxy" [ref=e1232] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/samsung.html
                - generic [ref=e1234]: "|"
              - link "Điện thoại OPPO" [ref=e1237] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/oppo.html
            - link "Camera giám sát an ninh" [ref=e1242] [cursor=pointer]:
              - /url: https://cellphones.com.vn/phu-kien/camera/an-ninh.html
          - generic [ref=e1244]:
            - generic [ref=e1245]:
              - generic [ref=e1247]:
                - link "Laptop" [ref=e1248] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop.html
                - generic [ref=e1250]: "|"
              - generic [ref=e1252]:
                - link "Laptop Acer" [ref=e1253] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/acer.html
                - generic [ref=e1255]: "|"
              - generic [ref=e1257]:
                - link "Laptop Dell" [ref=e1258] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/dell.html
                - generic [ref=e1260]: "|"
              - link "Laptop HP" [ref=e1263] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/hp.html
            - generic [ref=e1265]:
              - generic [ref=e1267]:
                - link "Tivi" [ref=e1268] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi.html
                - generic [ref=e1270]: "|"
              - generic [ref=e1272]:
                - link "Tivi Samsung" [ref=e1273] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/samsung.html
                - generic [ref=e1275]: "|"
              - generic [ref=e1277]:
                - link "Tivi Xiaomi" [ref=e1278] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/xiaomi.html
                - generic [ref=e1280]: "|"
              - link "Tivi LG" [ref=e1283] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tivi/lg.html
            - generic [ref=e1285]:
              - generic [ref=e1287]:
                - link "Z Flip 8" [ref=e1288] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-flip-8.html
                - generic [ref=e1290]: "|"
              - generic [ref=e1292]:
                - link "Z Fold 8" [ref=e1293] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8.html
                - generic [ref=e1295]: "|"
              - generic [ref=e1297]:
                - link "Z Fold 8 Ultra" [ref=e1298] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8-ultra.html
                - generic [ref=e1300]: "|"
              - link "Build PC" [ref=e1303] [cursor=pointer]:
                - /url: https://cellphones.com.vn/may-tinh-de-ban/build-pc.html
          - generic [ref=e1305]:
            - generic [ref=e1306]:
              - generic [ref=e1308]:
                - link "Máy hút bụi" [ref=e1309] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/nha-thong-minh/may-hut-bui.html
                - generic [ref=e1311]: "|"
              - link "Máy lọc không khí" [ref=e1314] [cursor=pointer]:
                - /url: https://cellphones.com.vn/nha-thong-minh/may-loc-khong-khi.html
            - generic [ref=e1316]:
              - generic [ref=e1318]:
                - link "Airpods 5" [ref=e1319] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/apple-airpods-5.html
                - generic [ref=e1321]: "|"
              - generic [ref=e1323]:
                - link "Redmi Note 17" [ref=e1324] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/xiaomi/redmi/note-17-series.html
                - generic [ref=e1326]: "|"
              - link "Xiaomi 17T" [ref=e1329] [cursor=pointer]:
                - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
            - generic [ref=e1331]:
              - generic [ref=e1333]:
                - link "Apple Watch Series 12" [ref=e1334] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/series-12.html
                - generic [ref=e1336]: "|"
              - link "Apple Watch Ultra 4" [ref=e1339] [cursor=pointer]:
                - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/ultra-4.html
        - generic [ref=e1342]:
          - paragraph [ref=e1344]: "Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 cấp tại Sở KH & ĐT TP. HCM. Địa chỉ văn phòng: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh, Việt Nam. Điện thoại: 028.7108.9666."
          - generic [ref=e1345]:
            - link "Đã thông báo bộ công thương" [ref=e1346] [cursor=pointer]:
              - /url: https://online.gov.vn/nen-tang/eda5eb96-7aa4-4fb7-b5e6-3aefd3dd52c8
              - img "Đã thông báo bộ công thương"
            - link [ref=e1347] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&refurl=https://cellphones.com.vn/dia-chi-cua-hang
              - img "DMCA.com Protection Status" [ref=e1348]
  - status
```

# Test source

```ts
  1   | const { test, expect, assertAvailable } = require('../support/fixtures.cjs');
  2   | 
  3   | const STORE = '/dia-chi-cua-hang';
  4   | const cards = page => page.locator('.boxMap-store');
  5   | const provSelect = page => page.locator('select.button__search-province');
  6   | const distSelect = page => page.locator('select.button__search-district');
  7   | const searchInput = page => page.locator('.boxSearch-input input, input[placeholder*="vị trí"]').first();
  8   | 
  9   | async function open(page) {
  10  |   await assertAvailable(page, await page.goto(STORE, { waitUntil: 'domcontentloaded' }));
  11  |   await expect(provSelect(page).locator('option')).not.toHaveCount(1, { timeout: 25000 });
  12  |   await expect(cards(page).first()).toBeVisible({ timeout: 25000 });
  13  | }
  14  | 
  15  | async function selectProvince(page, label) {
  16  |   await provSelect(page).selectOption({ label });
  17  |   await expect(provSelect(page).locator('option:checked')).toHaveText(label);
  18  | }
  19  | 
  20  | test.describe('Store Locator — Hệ thống cửa hàng CellphoneS', () => {
  21  |   test.beforeEach(async ({ page }) => open(page));
  22  | 
  23  |   test('ST-001: mở trang và đối chiếu số cửa hàng hiển thị', async ({ page }) => {
  24  |     const n = await cards(page).count();
  25  |     expect(n).toBeGreaterThan(0);
  26  |     await expect(page.locator('.boxMap-store-count')).toContainText(new RegExp(`Có\\s+${n}\\s+cửa hàng`));
  27  |   });
  28  | 
  29  |   test('ST-002: lọc Hồ Chí Minh chỉ hiển thị địa chỉ cùng tỉnh', async ({ page }) => {
  30  |     await selectProvince(page, 'Hồ Chí Minh');
  31  |     await expect(page.locator('.boxMap-store-count')).toContainText('Hồ Chí Minh');
  32  |     await expect
  33  |       .poll(async () => {
  34  |         const a = await cards(page).locator('.boxMap-store-address').allTextContents();
  35  |         const physical = a.filter(x => !/^CellphoneS\s+Kho\b/i.test(x.trim()));
  36  |         return physical.length > 0 && physical.every(x => /TP\.?\s*HCM|Hồ Chí Minh/i.test(x));
  37  |       })
  38  |       .toBe(true);
  39  |   });
  40  | 
  41  |   test('ST-003: lọc Hồ Chí Minh + Quận 1 và đối chiếu địa chỉ', async ({ page }) => {
  42  |     await selectProvince(page, 'Hồ Chí Minh');
  43  |     await expect(distSelect(page).locator('option')).not.toHaveCount(1);
  44  |     await distSelect(page).selectOption({ label: 'Quận 1' });
  45  |     await expect.poll(() => cards(page).count()).toBeGreaterThan(0);
  46  |     await expect
  47  |       .poll(async () => {
  48  |         const x = await cards(page).locator('.boxMap-store-address').allTextContents();
  49  |         return x.length > 0 && x.every(t => /Q\.?\s*1(?:,|\s)|Quận 1(?:,|\s)/i.test(t));
  50  |       })
> 51  |       .toBe(true);
      |        ^ Error: expect(received).toBe(expected) // Object.is equality
  52  |   });
  53  | 
  54  |   test('ST-004: đổi tỉnh sang Hà Nội và reset quận về mặc định', async ({ page }) => {
  55  |     await selectProvince(page, 'Hồ Chí Minh');
  56  |     await expect(distSelect(page).locator('option')).not.toHaveCount(1);
  57  |     await distSelect(page).selectOption({ label: 'Quận 1' });
  58  |     await selectProvince(page, 'Hà Nội');
  59  |     await expect(distSelect(page)).toHaveValue('0');
  60  |     await expect(page.locator('.boxMap-store-count')).toContainText('Hà Nội');
  61  |     await expect
  62  |       .poll(async () => {
  63  |         const a = await cards(page).locator('.boxMap-store-address').allTextContents();
  64  |         const physical = a.filter(x => !/^CellphoneS\s+Kho\b/i.test(x.trim()));
  65  |         return physical.length > 0 && physical.every(x => /Hà Nội/i.test(x));
  66  |       })
  67  |       .toBe(true);
  68  |   });
  69  | 
  70  |   test('ST-005: cửa hàng bán lẻ đầu tiên có địa chỉ, giờ mở cửa và số điện thoại tel: hợp lệ', async ({ page }) => {
  71  |     await selectProvince(page, 'Hồ Chí Minh');
  72  |     const c = cards(page).first();
  73  |     await expect(c.locator('.boxMap-store-address')).toContainText('CellphoneS');
  74  |     await expect(c.locator('.boxMap-store-time')).toContainText(/\d{1,2}h\d{2}/);
  75  |     const phone = (await c.locator('.boxMap-store-phone').innerText()).replace(/\D/g, '');
  76  |     expect(phone).toMatch(/^0\d{9,10}$/);
  77  |     await expect(c.locator('a[href^="tel:"]')).toHaveAttribute('href', `tel:${phone}`);
  78  |   });
  79  | 
  80  |   test('ST-006: liên kết chỉ đường có đích Google Maps hợp lệ', async ({ page }) => {
  81  |     await selectProvince(page, 'Hồ Chí Minh');
  82  |     const c = cards(page).first();
  83  |     const url = new URL(await c.getByRole('link', { name: /Xem đường đi/ }).getAttribute('href'));
  84  |     expect(url.hostname).toBe('www.google.com');
  85  |     expect(url.pathname).toBe('/maps');
  86  |     expect(url.searchParams.get('daddr')).toContain('CellphoneS');
  87  |     expect(url.searchParams.get('daddr').length).toBeGreaterThan(15);
  88  |   });
  89  | 
  90  |   test('ST-007: lọc tỉnh miền Trung (Đà Nẵng) hiển thị đúng số lượng và địa chỉ', async ({ page }) => {
  91  |     await selectProvince(page, 'Đà Nẵng');
  92  |     await expect(page.locator('.boxMap-store-count')).toContainText('Đà Nẵng');
  93  |     const n = await cards(page).count();
  94  |     expect(n).toBeGreaterThan(0);
  95  |     await expect(page.locator('.boxMap-store-count')).toContainText(new RegExp(`Có\\s+${n}\\s+cửa hàng`));
  96  |   });
  97  | 
  98  |   test('ST-008: lọc tỉnh miền Tây (Cần Thơ) hiển thị cửa hàng thuộc Cần Thơ', async ({ page }) => {
  99  |     await selectProvince(page, 'Cần Thơ');
  100 |     await expect(page.locator('.boxMap-store-count')).toContainText('Cần Thơ');
  101 |     const addrs = await cards(page).locator('.boxMap-store-address').allTextContents();
  102 |     expect(addrs.length).toBeGreaterThan(0);
  103 |     expect(addrs.some(a => /Cần Thơ/i.test(a))).toBe(true);
  104 |   });
  105 | 
  106 |   test('ST-009: vùng bản đồ Map4D hiển thị nội dung bản đồ và không treo spinner', async ({ page }) => {
  107 |     await expect
  108 |       .poll(
  109 |         async () =>
  110 |           page.evaluate(() => {
  111 |             const spinner = document.querySelector('#boxMap .lds-ring');
  112 |             const mapEl = document.querySelector('#boxMap .boxMap-map, #boxMap-map');
  113 |             return {
  114 |               spinnerVisible: Boolean(spinner && spinner.offsetParent !== null),
  115 |               hasMap: Boolean(mapEl && mapEl.querySelector('canvas, iframe')),
  116 |             };
  117 |           }),
  118 |         { timeout: 10000 }
  119 |       )
  120 |       .toEqual({ spinnerVisible: false, hasMap: true });
  121 |   });
  122 | 
  123 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_ST_001 (Kho nội bộ thiếu SĐT/Google Maps lẫn trong danh sách Hà Nội).
  124 |   test('ST-010: mọi cửa hàng hiển thị khu vực Hà Nội đều có đủ liên kết SĐT tel: và Google Maps', async ({ page }) => {
  125 |     await selectProvince(page, 'Hà Nội');
  126 |     await expect(page.locator('.boxMap-store-count')).toContainText('Hà Nội');
  127 |     const missing = await cards(page).evaluateAll(els =>
  128 |       els
  129 |         .map(e => ({
  130 |           addr: e.querySelector('.boxMap-store-address')?.innerText?.trim() || '',
  131 |           tel: e.querySelector('a[href^="tel:"]')?.getAttribute('href') || '',
  132 |           map: e.querySelector('a[href*="google.com/maps"]')?.getAttribute('href') || '',
  133 |         }))
  134 |         .filter(x => !x.tel || !x.map)
  135 |     );
  136 |     expect(missing).toEqual([]);
  137 |   });
  138 | 
  139 |   test('ST-011: không có bản ghi địa chỉ cửa hàng trùng lặp hoàn toàn trong Hồ Chí Minh', async ({ page }) => {
  140 |     await selectProvince(page, 'Hồ Chí Minh');
  141 |     const addrs = (await cards(page).locator('.boxMap-store-address').allTextContents()).map(a => a.trim());
  142 |     expect(addrs.length).toBeGreaterThan(0);
  143 |     expect(new Set(addrs).size).toBe(addrs.length);
  144 |   });
  145 | 
  146 |   test('ST-012: chọn lại mặc định "Chọn tỉnh/thành phố" khôi phục danh sách toàn quốc', async ({ page }) => {
  147 |     const initialCount = await cards(page).count();
  148 |     await selectProvince(page, 'Đà Nẵng');
  149 |     await expect.poll(() => cards(page).count()).toBeLessThan(initialCount);
  150 |     await provSelect(page).selectOption({ index: 0 });
  151 |     await expect.poll(() => cards(page).count()).toBe(initialCount);
```