# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Store Locator/StoreLocator.spec.cjs >> Store Locator — Hệ thống cửa hàng CellphoneS >> ST-012: chọn lại mặc định "Chọn tỉnh/thành phố" khôi phục danh sách toàn quốc
- Location: Store Locator/StoreLocator.spec.cjs:146:3

# Error details

```
TimeoutError: locator.selectOption: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('select.button__search-province')
    - found getByRole('button', { name: 'Từ chối', exact: true }), intercepting action to run the handler
    - locator handler has finished, waiting for getByRole('button', { name: 'Từ chối', exact: true }) to be hidden
    - interception handler has finished, continuing
    - locator resolved to <select id="boxSearchProvince" class="button__search-province">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - option being selected is not enabled
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - option being selected is not enabled
    - retrying select option action
      - waiting 100ms
    38 × waiting for element to be visible and enabled
       - option being selected is not enabled
     - retrying select option action
       - waiting 500ms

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
                  - option "Đà Nẵng" [selected]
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
                  - option "Hồ Chí Minh"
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
                  - option "Chọn quận/huyện" [disabled] [selected]
                  - option "Quận Hải Châu"
                  - option "Quận Thanh Khê"
                  - option "Quận Sơn Trà"
                  - option "Quận Liên Chiểu"
          - generic [ref=e167]:
            - generic [ref=e168]:
              - generic [ref=e169]:
                - text: Có
                - strong [ref=e170]: "5"
                - text: cửa hàng khu vực Đà Nẵng
              - generic [ref=e171] [cursor=pointer]:
                - paragraph [ref=e172]: CellphoneS 329 Nguyễn Hữu Thọ, P. Hoà Cường, Q. Hải Châu, TP. Đà Nẵng
                - generic [ref=e173]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e178]: "02367109329"
                - generic [ref=e183]:
                  - link "Gọi điện |" [ref=e184]:
                    - /url: tel:02367109329
                  - link "Chat Zalo |" [ref=e189]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e191]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 327 - 329 Nguyễn Hữu Thọ, Khuê Trung, Cẩm Lệ, Đà Nẵng 500
                    - img "marker-google-logo" [ref=e192]
                    - text: Xem đường đi
              - generic [ref=e193] [cursor=pointer]:
                - paragraph [ref=e194]: CellphoneS 749 Tôn Đức Thắng, P. Hoà Khánh Bắc, Q. Liên Chiểu, Đà Nẵng
                - generic [ref=e195]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e200]: "02471007749"
                - generic [ref=e205]:
                  - link "Gọi điện |" [ref=e206]:
                    - /url: tel:02471007749
                  - link [ref=e211]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 749 Tôn Đức Thắng, Hoà Khánh Bắc, Liên Chiểu, Đà Nẵng 50600, Vietn
                    - img "marker-google-logo" [ref=e212]
                    - text: Xem đường đi
              - generic [ref=e213] [cursor=pointer]:
                - paragraph [ref=e214]: CellphoneS 369 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, Đà Nẵng
                - generic [ref=e215]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e220]: "02471010369"
                - generic [ref=e225]:
                  - link "Gọi điện |" [ref=e226]:
                    - /url: tel:02471010369
                  - link "Chat Zalo |" [ref=e231]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e233]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Trung tâm Laptop, Smart Home chính hãng, giá tốt, 369 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, Đà Nẵng 5500
                    - img "marker-google-logo" [ref=e234]
                    - text: Xem đường đi
              - generic [ref=e235] [cursor=pointer]:
                - paragraph [ref=e236]: CellphoneS 311 - 313 Điện Biên Phủ, P. Hòa Khuê, Q. Thanh Khê, Đà nẵng
                - generic [ref=e237]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e242]: "02471000912"
                - generic [ref=e247]:
                  - link "Gọi điện |" [ref=e248]:
                    - /url: tel:02471000912
                  - link "Chat Zalo |" [ref=e253]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e255]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Đà Nẵng, 313 Điện Biên Phủ, P, Thanh Khê, Đà Nẵng 500
                    - img "marker-google-logo" [ref=e256]
                    - text: Xem đường đi
              - generic [ref=e257] [cursor=pointer]:
                - paragraph [ref=e258]: CellphoneS 11 Nguyễn Văn Thoại, P. An Hải Đông, Q. Sơn Trà, Đà Nẵng
                - generic [ref=e259]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e264]: "02471091011"
                - generic [ref=e269]:
                  - link "Gọi điện |" [ref=e270]:
                    - /url: tel:02471091011
                  - link [ref=e275]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Đà Nẵng, 11 Nguyễn Văn Thoại, tổ 2, Sơn Trà, Đà Nẵng 500
                    - img "marker-google-logo" [ref=e276]
                    - text: Xem đường đi
              - generic [ref=e277] [cursor=pointer]: Hiển thị thông tin tất cả cửa hàng
            - generic [ref=e279] [cursor=pointer]:
              - generic [ref=e280]:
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
              - link "Map4D Logo" [ref=e304]:
                - /url: https://www.map4d.vn/
        - generic [ref=e306]:
          - heading "Dạo online cửa hàng CellphoneS" [level=3] [ref=e307]
          - generic [ref=e309]:
            - generic [ref=e310]:
              - img "Hình ảnh cửa hàng CellphoneS ảnh 1" [ref=e313]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 2" [ref=e316]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 3" [ref=e319]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 4" [ref=e322]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 5" [ref=e325]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 7" [ref=e328]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 9" [ref=e331]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 10" [ref=e334]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 11" [ref=e337]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 12" [ref=e340]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 13" [ref=e343]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 15" [ref=e346]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 16" [ref=e349]
            - generic [ref=e350]:
              - button "Go to slide 1" [ref=e351] [cursor=pointer]
              - button "Go to slide 2" [ref=e352] [cursor=pointer]
              - button "Go to slide 3" [ref=e353] [cursor=pointer]
              - button "Go to slide 4" [ref=e354] [cursor=pointer]
              - button "Go to slide 5" [ref=e355] [cursor=pointer]
            - button "Next slide" [ref=e356] [cursor=pointer]
        - generic [ref=e360]:
          - heading "Dạo online cửa hàng DTV" [level=3] [ref=e361]
          - generic [ref=e363]:
            - generic [ref=e364]:
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 1" [ref=e367]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 2" [ref=e370]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 3" [ref=e373]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 4" [ref=e376]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 5" [ref=e379]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 6" [ref=e382]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 10" [ref=e385]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 11" [ref=e388]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 12" [ref=e391]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 13" [ref=e394]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 14" [ref=e397]
            - generic [ref=e398]:
              - button "Go to slide 1" [ref=e399] [cursor=pointer]
              - button "Go to slide 2" [ref=e400] [cursor=pointer]
              - button "Go to slide 3" [ref=e401] [cursor=pointer]
              - button "Go to slide 4" [ref=e402] [cursor=pointer]
            - button "Next slide" [ref=e403] [cursor=pointer]
        - generic [ref=e407]:
          - heading [level=3] [ref=e408]:
            - text: Xem hình ảnh
            - link "CARES.vn" [ref=e409] [cursor=pointer]:
              - /url: https://cares.vn
            - text: "- Trung tâm bảo hành Apple uỷ quyền chính hãng của CellphoneS"
          - generic [ref=e411]:
            - generic [ref=e412]:
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 1" [ref=e415]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 2" [ref=e418]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 3" [ref=e421]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 4" [ref=e424]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 5" [ref=e427]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 6" [ref=e430]
            - generic [ref=e431]:
              - button "Go to slide 1" [ref=e432] [cursor=pointer]
              - button "Go to slide 2" [ref=e433] [cursor=pointer]
            - button "Next slide" [ref=e434] [cursor=pointer]
        - generic [ref=e438]:
          - table [ref=e439]:
            - rowgroup [ref=e440]:
              - row [ref=e441]:
                - columnheader "LIÊN HỆ" [ref=e442]
                - columnheader "HỢP TÁC KINH DOANH" [ref=e443]
            - rowgroup [ref=e444]:
              - row [ref=e445]:
                - cell [ref=e446]:
                  - paragraph [ref=e447]:
                    - strong [ref=e448]: Tổng đài miễn phí
                  - list [ref=e449]:
                    - listitem [ref=e450]:
                      - text: "Mua hàng:"
                      - link "1800.2097" [ref=e451] [cursor=pointer]:
                        - /url: tel:18002097
                      - text: (7h30 - 22h00)
                    - listitem [ref=e452]:
                      - text: "Khiếu nại, góp ý:"
                      - link "1800.2063" [ref=e453] [cursor=pointer]:
                        - /url: tel:18002063
                      - text: (8h00 - 21h00)
                    - listitem [ref=e454]:
                      - text: "Trung tâm bảo hành:"
                      - link "1800.2064" [ref=e455] [cursor=pointer]:
                        - /url: tel:18002064
                      - text: (8h00 - 21h30)
                - cell [ref=e456]:
                  - paragraph [ref=e457]:
                    - strong [ref=e458]: "Cho thuê mặt bằng:"
                    - text: Mr. Toan
                    - link "toan.nguyen@cellphones.com.vn" [ref=e459] [cursor=pointer]:
                      - /url: mailto:toan.nguyen@cellphones.com.vn
                  - paragraph
                - cell [ref=e460]:
                  - paragraph [ref=e461]:
                    - strong [ref=e462]:
                      - strong [ref=e463]:
                        - strong [ref=e464]: "Bán hàng doanh nghiệp:"
                    - text: "Tại Miền Nam:- Phòng Doanh Nghiệp Miền Nam:"
                    - link "02871009350" [ref=e465] [cursor=pointer]:
                      - /url: tel:02871009350
                    - text: (Line 1351 - 1346) -
                    - link "phongb2b@cellphones.com.vn" [ref=e466] [cursor=pointer]:
                      - /url: mailto:phongb2b@cellphones.com.vn
                    - text: "Tại Miền Bắc - Trung:- Phòng Doanh Nghiệp Miền Bắc:"
                    - link "02471037999" [ref=e467] [cursor=pointer]:
                      - /url: tel:02471037999
                    - text: (Line 3013 - 3014 - 3101) -
                    - link "b2bmienbac@cellphones.com.vn" [ref=e468] [cursor=pointer]:
                      - /url: mailto:ecom@cellphones.com.vn
              - row [ref=e469]:
                - cell [ref=e470]:
                  - paragraph [ref=e471]:
                    - link [ref=e472] [cursor=pointer]:
                      - /url: mailto:ecom@cellphones.com.vn
                      - strong [ref=e473]: "Xem thêm:"
                  - list [ref=e474]:
                    - listitem [ref=e475]:
                      - link "Dịch vụ bán hàng doanh nghiệp B2B" [ref=e476] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
                      - text: ": Giá tốt nhất"
                    - listitem [ref=e477]:
                      - link "Thu cũ đổi mới sản phẩm trợ giá tốt nhất" [ref=e478] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/thu-cu-doi-moi
                    - listitem [ref=e479]:
                      - link "Nhiều ưu đãi thanh toán từ VNPAY-QR, ZaloPay, MPOS,... và các ngân hàng BIDV, Shinhan, Vietcombank,..." [ref=e480] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/danh-sach-khuyen-mai#gift
                    - listitem [ref=e481]: Thanh toán hóa đơn trả góp, điện, nước, internet (thanh toán bằng tiền mặt hoặc cà thẻ ATM)
                    - listitem [ref=e482]:
                      - 'link "Trả góp từ 0% qua thẻ tín dụng quốc tế với trên 20 ngân hàng & công ty tài chính: Home Credit, Fe Credit, HD Saison, Mirae Asset" [ref=e483] [cursor=pointer]':
                        - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                    - listitem [ref=e484]:
                      - link:
                        - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                      - link "Hướng dẫn hoàn thuế VAT cho khách nước ngoài (VAT Refund Guide for International Customers)" [ref=e485] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/vat-refund
          - paragraph
        - generic [ref=e486]:
          - generic [ref=e487]:
            - paragraph [ref=e488]: Hỏi và đáp
            - generic [ref=e489]:
              - img "cps ant icon" [ref=e490]
              - generic [ref=e491]:
                - paragraph [ref=e493]: Hãy đặt câu hỏi cho chúng tôi
                - paragraph [ref=e494]: CellphoneS sẽ phản hồi trong vòng 1 giờ. Nếu Quý khách gửi câu hỏi sau 22h, chúng tôi sẽ trả lời vào sáng hôm sau. Thông tin có thể thay đổi theo thời gian, vui lòng đặt câu hỏi để nhận được cập nhật mới nhất!
                - generic [ref=e496]:
                  - textbox "Viết câu hỏi của bạn tại đây" [ref=e497]
                  - button "Gửi câu hỏi" [ref=e498] [cursor=pointer]
          - generic [ref=e502]:
            - paragraph: CellphoneS sẽ trả lời trong 1 giờ (sau 22h, phản hồi vào sáng hôm sau). Một số thông tin có thể thay đổi, Quý khách hãy đặt câu hỏi để được cập nhật mới nhất.
            - generic [ref=e503]:
              - generic [ref=e505]:
                - generic [ref=e506]:
                  - generic [ref=e507]:
                    - generic [ref=e508]: "N"
                    - paragraph [ref=e510]: Nguyễn thị thuý
                  - generic [ref=e511]: 2 ngày trước
                - generic [ref=e515]:
                  - paragraph [ref=e517]: Tôi muốn mua hàng ở cơ sở bình hàn hải dương, có ship hàng ngay đc k nhỉ
                  - button "Phản hồi" [ref=e518] [cursor=pointer]
                  - generic [ref=e522]: Thu gọn phản hồi
                - generic [ref=e529]:
                  - generic [ref=e530]:
                    - generic [ref=e531]:
                      - paragraph [ref=e537]: Quản trị viên
                      - generic [ref=e538]: QTV
                    - generic [ref=e539]: 2 ngày trước
                  - generic [ref=e543]:
                    - generic [ref=e544]: Chào chị Thuý
                    - generic [ref=e546]: Dạ mình có đang quan tâm sản phẩm nào cụ thể không ạ
                    - generic [ref=e548]: Mong nhận được phản hồi từ mình ạ.
                    - button "Phản hồi" [ref=e550] [cursor=pointer]
              - generic [ref=e555]:
                - generic [ref=e556]:
                  - generic [ref=e557]:
                    - generic [ref=e558]: L
                    - paragraph [ref=e560]: Lê Thế Hiếu
                  - generic [ref=e561]: 4 ngày trước
                - generic [ref=e565]:
                  - paragraph [ref=e567]: Cho em xin số điện thoại zalo để trao đổi tư vấn mua hàng với ạ
                  - button "Phản hồi" [ref=e568] [cursor=pointer]
                  - generic [ref=e572]: Thu gọn phản hồi
                - generic [ref=e579]:
                  - generic [ref=e580]:
                    - generic [ref=e581]:
                      - paragraph [ref=e587]: Quản trị viên
                      - generic [ref=e588]: QTV
                    - generic [ref=e589]: 4 ngày trước
                  - generic [ref=e593]:
                    - generic [ref=e594]: Chào Anh Hiếu !
                    - generic [ref=e596]: Dạ mình có thể nhắn qua zalo https://zalo.me/3894196696*****63 nhé
                    - button "Phản hồi" [ref=e598] [cursor=pointer]
              - generic [ref=e603]:
                - generic [ref=e604]:
                  - generic [ref=e605]:
                    - generic [ref=e606]: D
                    - paragraph [ref=e608]: Dinh Thinh
                  - generic [ref=e609]: 4 ngày trước
                - generic [ref=e613]:
                  - paragraph [ref=e615]: A vừa mua Sạc StarGO Powergo Charge có màn hình 2C1A 100W buổi tối 27/11/2026 mà thấy cổng type C số 2 và usb sử dụng được còn cổng type C số 1 không được, đã đổi dây và thiết bị sạc khác nhau, cổng số 1 vẫn không hoạt động. A mua loại 100w, giờ lên làm thế nào? Có được đổi sang cái khác khi đem qua cửa hàng không ? Nhà a gần CellphoneS 361 Ngọc Hồi, X. Văn Điển, H. Thanh Trì, Hà Nội
                  - button "Phản hồi" [ref=e616] [cursor=pointer]
                  - generic [ref=e620]: Thu gọn phản hồi
                - generic [ref=e627]:
                  - generic [ref=e628]:
                    - generic [ref=e629]:
                      - paragraph [ref=e635]: Quản trị viên
                      - generic [ref=e636]: QTV
                    - generic [ref=e637]: 4 ngày trước
                  - generic [ref=e641]:
                    - generic [ref=e642]: Chào anh Thinh,
                    - generic [ref=e644]: dạ em xin gửi lại thông tin đến cửa hàng kiểm tra và liên hệ thông tin đến mình trước 13h hôm nay qua sdt *****xxx ạ
                    - button "Phản hồi" [ref=e646] [cursor=pointer]
              - generic [ref=e651]:
                - generic [ref=e652]:
                  - generic [ref=e653]:
                    - generic [ref=e654]: T
                    - paragraph [ref=e656]: Tila
                  - generic [ref=e657]: 6 ngày trước
                - generic [ref=e661]:
                  - paragraph [ref=e663]: Iphone 16 pro max mình bị vỡ nhẹ lưng gần camera và kính camera cũng bị nứt 1 phần thì có sửa được không?
                  - button "Phản hồi" [ref=e664] [cursor=pointer]
                  - generic [ref=e668]: Thu gọn phản hồi
                - generic [ref=e675]:
                  - generic [ref=e676]:
                    - generic [ref=e677]:
                      - paragraph [ref=e683]: Quản trị viên
                      - generic [ref=e684]: QTV
                    - generic [ref=e685]: 6 ngày trước
                  - generic [ref=e689]:
                    - generic [ref=e690]: Dạ xin chào chị Tila
                    - generic [ref=e692]: hiện tại CellphoneS chưa cung cấp dịch vụ sửa chữa. mình có thể tham khảo cửa hàng Điện Thoại Vui – hệ thống sửa chữa, là một thành viên của CellphoneS tại website https://dienthoaivui.com.vn/ hoặc gọi tổng đài miễn phí 18002064 để được tư vấn thêm ạ.
                    - button "Phản hồi" [ref=e694] [cursor=pointer]
              - generic [ref=e699]:
                - generic [ref=e700]:
                  - generic [ref=e701]:
                    - generic [ref=e702]: "N"
                    - paragraph [ref=e704]: Nguyễn Hữu Thái
                  - generic [ref=e705]: 6 ngày trước
                - generic [ref=e709]:
                  - paragraph [ref=e711]: Apad A16 bị lỗi không nhận vân tay bảo hành sử lý sao vậy shop
                  - button "Phản hồi" [ref=e712] [cursor=pointer]
                  - generic [ref=e716]: Thu gọn phản hồi
                - generic [ref=e723]:
                  - generic [ref=e724]:
                    - generic [ref=e725]:
                      - paragraph [ref=e731]: Quản trị viên
                      - generic [ref=e732]: QTV
                    - generic [ref=e733]: 6 ngày trước
                  - generic [ref=e737]:
                    - generic [ref=e738]: Dạ xin chào anh Thái
                    - generic [ref=e740]: em kiểm tra thì mình có mua sản phẩm APPLE IPAD 11 A16 WIFI 128GB 2025 XANH DƯƠNG CHÍNH HÃNG (MD4A4) 21/05/2026 15:52
                    - generic [ref=e742]: Sản phẩm còn bảo hành chính hãng ạ
                    - generic [ref=e744]: dạ với tình trạng này thì mình vui lòng mang sản phẩm ra cửa hàng CellphoneS bất kỳ để nhân viên kỹ thuật kiểm tra sản phẩm cho mình ạ
                    - generic [ref=e746]: CellphoneS sẽ tiếp nhận, gửi về trung tâm bảo hành hãng bảo hành ạ
                    - button "Phản hồi" [ref=e748] [cursor=pointer]
              - generic [ref=e753]:
                - generic [ref=e754]:
                  - generic [ref=e755]:
                    - generic [ref=e756]: V
                    - paragraph [ref=e758]: Vo quang vinh
                  - generic [ref=e759]: 1 tuần trước
                - generic [ref=e763]:
                  - paragraph [ref=e765]: CellphoneS ở Long An cũng có giảm giá ngày đen tối lúc mấy giờ vậy anh?
                  - button "Phản hồi" [ref=e766] [cursor=pointer]
                  - generic [ref=e770]: Thu gọn phản hồi
                - generic [ref=e777]:
                  - generic [ref=e778]:
                    - generic [ref=e779]:
                      - paragraph [ref=e785]: Quản trị viên
                      - generic [ref=e786]: QTV
                    - generic [ref=e787]: 1 tuần trước
                  - generic [ref=e791]:
                    - generic [ref=e792]: Xin chào Anh Vo Quang Vinh ạ
                    - generic [ref=e794]: Dạ chương trình Black Friday tại CellphoneS áp dụng từ ngày 27/11 đến hết ngày 30/11/2026 trên toàn hệ thống, bao gồm các cửa hàng tại Long An ạ.
                    - generic [ref=e796]: Các sản phẩm Flash Sale sẽ có khung giờ ưu đãi riêng và số lượng giới hạn. Hiện chưa có lịch giờ giảm giá cố định cho từng cửa hàng. Mình có thể theo dõi trên website CellphoneS để cập nhật deal mới nhất nhé ạ!
                    - generic [ref=e799]:
                      - text: "Em gửi mình link chương trình:"
                      - link "https://cellphones.com.vn/black-friday" [ref=e800] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/black-friday
                      - text: ạ.
                    - generic [ref=e801]: Thân mến.
                    - button "Phản hồi" [ref=e803] [cursor=pointer]
              - generic [ref=e808]:
                - generic [ref=e809]:
                  - generic [ref=e810]:
                    - generic [ref=e811]: V
                    - paragraph [ref=e813]: Vo quang vinh
                  - generic [ref=e814]: 1 tuần trước
                - generic [ref=e818]:
                  - paragraph [ref=e820]: Vào ngày đen tối 27/11/2026, mua A57 Samsung có giảm giá 50℅ không QTV?
                  - button "Phản hồi" [ref=e821] [cursor=pointer]
                  - generic [ref=e825]: Thu gọn phản hồi
                - generic [ref=e832]:
                  - generic [ref=e833]:
                    - generic [ref=e834]:
                      - paragraph [ref=e840]: Quản trị viên
                      - generic [ref=e841]: QTV
                    - generic [ref=e842]: 1 tuần trước
                  - generic [ref=e846]:
                    - generic [ref=e847]: Xin chào Anh Vo Quang Vinh ạ
                    - generic [ref=e849]: Dạ chương trình Black Fire-Day tại CellphoneS diễn ra từ ngày 27/11 đến 30/11/2026 với ưu đãi giảm giá lên đến 50% cho một số sản phẩm ạ. Tuy nhiên, hiện chưa có thông tin xác nhận Samsung Galaxy A57 được giảm riêng 50%.
                    - generic [ref=e852]:
                      - text: Mình theo dõi chương trình vào ngày 27/11 để cập nhật giá ưu đãi tốt nhất nhé ạ .
                      - link "https://cellphones.com.vn/black-friday" [ref=e853] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/black-friday
                      - text: a
                    - generic [ref=e854]: Xin thông tin tới Anh ạ
                    - button "Phản hồi" [ref=e856] [cursor=pointer]
              - generic [ref=e861]:
                - generic [ref=e862]:
                  - generic [ref=e863]:
                    - generic [ref=e864]: "n"
                    - paragraph [ref=e866]: nguyễn quốc hưng
                  - generic [ref=e867]: 1 tuần trước
                - generic [ref=e871]:
                  - paragraph [ref=e873]: Ad ơi cho mình hỏi là mình mua 1 sản phẩm của cellphones xong mình đem đi bảo hành tại 1 cửa hàng khác của cellphones thì có được ko ạ
                  - button "Phản hồi" [ref=e874] [cursor=pointer]
                  - generic [ref=e878]: Thu gọn phản hồi
                - generic [ref=e885]:
                  - generic [ref=e886]:
                    - generic [ref=e887]:
                      - paragraph [ref=e893]: Quản trị viên
                      - generic [ref=e894]: QTV
                    - generic [ref=e895]: 1 tuần trước
                  - generic [ref=e899]:
                    - generic [ref=e900]: Chào anh nguyễn quốc hưng
                    - generic [ref=e902]: Dạ mình có thể mang sản phẩm mua tại CellphoneS đến bảo hành ở tất cả chi nhánh toàn quốc ạ, mình đến đọc số điện thoại để bên em kiểm tra hỗ trợ bảo hành cho mình
                    - generic [ref=e904]: Thân mến.
                    - button "Phản hồi" [ref=e906] [cursor=pointer]
              - generic [ref=e911]:
                - generic [ref=e912]:
                  - generic [ref=e913]:
                    - generic [ref=e914]: "n"
                    - paragraph [ref=e916]: nguyen the thuc
                  - generic [ref=e917]: 1 tuần trước
                - generic [ref=e921]:
                  - paragraph [ref=e923]: M mới mua máy đt Oppo a6t bjo muốn đổi sang máy khác có đc ko
                  - button "Phản hồi" [ref=e924] [cursor=pointer]
                  - generic [ref=e928]: Thu gọn phản hồi
                - generic [ref=e935]:
                  - generic [ref=e936]:
                    - generic [ref=e937]:
                      - paragraph [ref=e943]: Quản trị viên
                      - generic [ref=e944]: QTV
                    - generic [ref=e945]: 1 tuần trước
                  - generic [ref=e949]:
                    - generic [ref=e950]: Chào Anh Thuc
                    - generic [ref=e952]: Dạ hiện em kiểm tra SĐT *****315 chưa có thông tin mua hàng sản phẩm điện thoại Oppo a6t. Mình có thể cho em xin SĐT khác để em kiểm tra nhé. Mong nhận được phản hồi từ Anh
                    - button "Phản hồi" [ref=e954] [cursor=pointer]
              - generic [ref=e959]:
                - generic [ref=e960]:
                  - generic [ref=e961]:
                    - generic [ref=e962]: Đ
                    - paragraph [ref=e964]: Đặng Dũng
                  - generic [ref=e965]: 2 tuần trước
                - generic [ref=e969]:
                  - paragraph [ref=e971]: Chỉ nhánh ở tây ninh 855 đường cách mạng tháng 8 còn bán điện thoại gaming black shark 4s không ạ
                  - button "Phản hồi" [ref=e972] [cursor=pointer]
                  - generic [ref=e976]: Thu gọn phản hồi
                - generic [ref=e983]:
                  - generic [ref=e984]:
                    - generic [ref=e985]:
                      - paragraph [ref=e991]: Quản trị viên
                      - generic [ref=e992]: QTV
                    - generic [ref=e993]: 2 tuần trước
                  - generic [ref=e997]:
                    - generic [ref=e998]: Chào Anh Dũng!
                    - generic [ref=e1000]: Dạ rất tiếc hiện bên em chưa có sản phẩm mình quan tâm ạ
                    - generic [ref=e1003]:
                      - text: Mình tham khảo
                      - link "https://cellphones.com.vn/dien-thoai-xiaomi-17t.html" [ref=e1004] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
                    - link "https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html" [ref=e1007] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html
                    - generic [ref=e1008]: Mình nhớ chọn khu vực để có giá ưu đãi chính xác nhé
                    - button "Phản hồi" [ref=e1010] [cursor=pointer]
                    - generic [ref=e1014]: Xem tất cả 3 phản hồi
              - button "Xem thêm 7011 bình luận" [ref=e1019] [cursor=pointer]
      - strong [ref=e1024] [cursor=pointer]: Liên hệ
    - contentinfo [ref=e1030]:
      - generic [ref=e1033]:
        - generic [ref=e1034]:
          - generic [ref=e1035]:
            - paragraph [ref=e1037]: Tổng đài hỗ trợ miễn phí
            - list [ref=e1039]:
              - listitem [ref=e1040]:
                - generic [ref=e1041]:
                  - strong [ref=e1042]: Mua hàng - bảo hành
                  - text: ":"
                  - link [ref=e1043] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1044]: "1800.2097"
                  - text: "- phím 1 (7h30 - 22h00)"
                  - strong [ref=e1045]: Hỗ trợ kỹ thuật
                  - text: ":"
                  - link [ref=e1046] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1047]: "1800.2097"
                  - text: "- phím 2 (7h30 - 22h00)"
              - listitem [ref=e1048]:
                - generic [ref=e1049]:
                  - strong [ref=e1050]: Khiếu nại
                  - text: ":"
                  - link [ref=e1051] [cursor=pointer]:
                    - /url: tel:18002063
                    - strong [ref=e1052]: "1800.2063"
                  - text: (8h00 - 21h30)
          - generic [ref=e1053]:
            - paragraph [ref=e1055]: Phương thức thanh toán
            - list [ref=e1057]:
              - listitem [ref=e1058]:
                - link "Apple Pay":
                  - /url: https://cellphones.com.vn/sforum/apple-pay-viet-nam
                  - img "Apple Pay"
              - listitem [ref=e1059]:
                - link "Vnpay":
                  - /url: https://cellphones.com.vn/sforum/vnpay-la-gi-cach-dang-ky-vnpay-thanh-toan-vnpay-chi-tiet
                  - img "Vnpay"
              - listitem [ref=e1060]:
                - link "MoMo":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-vi-momo-cellphones
                  - img "MoMo"
              - listitem [ref=e1061]:
                - link "Onepay":
                  - /url: https://cellphones.com.vn/huong-dan-mua-hang-va-thanh-toan-qua-cong-onepay
                  - img "Onepay"
              - listitem [ref=e1062]:
                - link "Kredivo":
                  - /url: https://cellphones.com.vn/uu-dai-doi-tac/kredivo
                  - img "Kredivo"
              - listitem [ref=e1063]:
                - link "Zalopay":
                  - /url: https://cellphones.com.vn/sforum/huong-dan-toan-bang-zalopay-khi-mua-hang-tren-website-cellphones
                  - img "Zalopay"
              - listitem [ref=e1064]:
                - link "Fundiin":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-cong-fundiin-tren-website-cellphones
                  - img "Fundiin"
          - generic [ref=e1065]:
            - paragraph [ref=e1066]: ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI
            - generic [ref=e1067]:
              - paragraph [ref=e1068]: Nhận ngay voucher 10%
              - paragraph [ref=e1069]: Voucher sẽ được gửi sau 24h, chỉ áp dụng cho khách hàng mới
            - generic [ref=e1070]:
              - text: Email
              - textbox "Email" [ref=e1071]:
                - /placeholder: Nhập email của bạn
            - generic [ref=e1072]:
              - text: Số điện thoại
              - textbox "Số điện thoại" [ref=e1073]:
                - /placeholder: Nhập số điện thoại của bạn
            - paragraph [ref=e1074]:
              - text: Bằng việc đăng ký nhận tin, bạn đã đọc và đồng ý với
              - link "Chính sách bảo mật của CellphoneS." [ref=e1075] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=privacy-policy
            - button "ĐĂNG KÝ NGAY" [ref=e1077] [cursor=pointer]
        - generic [ref=e1078]:
          - paragraph [ref=e1080]: Thông tin và chính sách
          - list [ref=e1082]:
            - listitem [ref=e1083]:
              - link "Mua hàng và thanh toán Online" [ref=e1084] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1085]:
              - link "Mua hàng trả góp" [ref=e1086] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tra-gop
            - listitem [ref=e1087]:
              - link "Mua hàng trả góp bằng thẻ tín dụng" [ref=e1088] [cursor=pointer]:
                - /url: https://cellphones.com.vn/huong-dan-mua-hang-tra-gop-bang-the-tin-dung-tai-cellphones
            - listitem [ref=e1089]:
              - link "Chính sách giao hàng" [ref=e1090] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1091]:
              - link "Chính sách đổi trả" [ref=e1092] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=refund-policy
            - listitem [ref=e1093]:
              - link "Tra điểm Smember" [ref=e1094] [cursor=pointer]:
                - /url: https://smember.com.vn?company_id=cellphones
            - listitem [ref=e1095]:
              - link "Xem ưu đãi Smember" [ref=e1096] [cursor=pointer]:
                - /url: https://cellphones.com.vn/uu-dai-smember
            - listitem [ref=e1097]:
              - link "Tra thông tin bảo hành" [ref=e1098] [cursor=pointer]:
                - /url: https://smember.com.vn/warranty?company_id=cellphones
            - listitem [ref=e1099]:
              - link "Tra cứu hoá đơn điện tử" [ref=e1100] [cursor=pointer]:
                - /url: https://hddt.cellphones.com.vn/
            - listitem [ref=e1101]:
              - link "Thông tin hoá đơn mua hàng" [ref=e1102] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-hoa-don-khi-mua-hang-cellphones
            - listitem [ref=e1103]:
              - link "Trung tâm bảo hành chính hãng" [ref=e1104] [cursor=pointer]:
                - /url: https://cellphones.com.vn/bao-hanh/apple
            - listitem [ref=e1105]:
              - link "Quy định về việc sao lưu dữ liệu" [ref=e1106] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-viec-sao-luu-du-lieu
            - listitem [ref=e1107]:
              - link "Chính sách khui hộp sản phẩm Apple" [ref=e1108] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-khui-hop-apple
            - listitem [ref=e1109]:
              - link "VAT Refund" [ref=e1110] [cursor=pointer]:
                - /url: https://cellphones.com.vn/vat-refund
        - generic [ref=e1111]:
          - paragraph [ref=e1113]: Dịch vụ và thông tin khác
          - generic [ref=e1114]:
            - list [ref=e1115]:
              - listitem [ref=e1116]:
                - link "Khách hàng doanh nghiệp (B2B)" [ref=e1117] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
              - listitem [ref=e1118]:
                - link "Ưu đãi thanh toán" [ref=e1119] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/danh-sach-khuyen-mai
              - listitem [ref=e1120]:
                - link "Quy chế hoạt động" [ref=e1121] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos
              - listitem [ref=e1122]:
                - link "Chính sách bảo mật thông tin cá nhân" [ref=e1123] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos?part=privacy-policy
              - listitem [ref=e1124]:
                - link "Chính sách bảo mật dữ liệu đánh giá trên Zalo mini app" [ref=e1125] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/quy-dinh-dang-tai-danh-gia-tren-zalo-mini-app
              - listitem [ref=e1126]:
                - link "Chính sách Bảo hành" [ref=e1127] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/chinh-sach-bao-hanh
              - listitem [ref=e1128]:
                - link "Liên hệ hợp tác kinh doanh" [ref=e1129] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/lien-he-hop-tac
              - listitem [ref=e1130]:
                - link "Tuyển dụng" [ref=e1131] [cursor=pointer]:
                  - /url: https://tuyendung.cellphones.com.vn/
              - listitem [ref=e1132]:
                - link "Dịch vụ bảo hành mở rộng" [ref=e1133] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/bieu-phi-bao-hanh-mo-rong
              - listitem [ref=e1134]:
                - link "YouTube Shopping Affiliate" [ref=e1135] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/youtube-shopping-affiliate
              - listitem [ref=e1136]:
                - generic [ref=e1137]:
                  - paragraph [ref=e1138]: Mua sắm dễ dàng – Ưu đãi ngập tràn cùng app CellphoneS
                  - generic [ref=e1139]:
                    - img "QR tải app" [ref=e1140]
                    - generic [ref=e1141]:
                      - link "Tải app từ Google Play" [ref=e1142] [cursor=pointer]:
                        - /url: https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember
                        - img "Tải app từ Google Play"
                      - link "Tải app từ App Store" [ref=e1143] [cursor=pointer]:
                        - /url: https://apps.apple.com/vn/app/smember/id6502395577?l=vi
                        - img "Tải app từ App Store"
            - generic [ref=e1147]:
              - paragraph [ref=e1148]: Định giá máy chuyên sâu
              - generic [ref=e1149]:
                - paragraph [ref=e1150]: Miễn phí • Chỉ 2 phút
                - button "Định giá ngay" [ref=e1151] [cursor=pointer]
        - generic [ref=e1152]:
          - paragraph [ref=e1154]: Kết nối với CellphoneS
          - generic [ref=e1155]:
            - generic [ref=e1156]:
              - link "CellphoneS Youtube Chanel":
                - /url: https://www.youtube.com/@CellphoneSOfficial
                - img "CellphoneS Youtube Chanel"
            - generic [ref=e1157]:
              - link "CellphoneS Fanpage":
                - /url: https://www.facebook.com/CellphoneSVietnam
                - img "CellphoneS Fanpage"
            - generic [ref=e1158]:
              - link "CellphoneS Instagram":
                - /url: https://www.instagram.com/cellphonesvn/
                - img "CellphoneS Instagram"
            - generic [ref=e1159]:
              - link "CellphoneS Tiktok":
                - /url: https://www.tiktok.com/@cellphones.official
                - img "CellphoneS Tiktok"
            - generic [ref=e1160]:
              - link "CellphoneS Zalo":
                - /url: https://oa.zalo.me/3894196696036261863
                - img "CellphoneS Zalo"
          - paragraph [ref=e1162]: Website thành viên
          - generic [ref=e1163]:
            - generic [ref=e1164]:
              - paragraph [ref=e1165]: Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính
              - link "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính" [ref=e1166] [cursor=pointer]:
                - /url: https://dienthoaivui.com.vn
                - img "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính"
            - generic [ref=e1167]:
              - paragraph [ref=e1168]: Trung tâm bảo hành uỷ quyền Apple
              - link "Trung tâm bảo hành uỷ quyền Apple" [ref=e1169] [cursor=pointer]:
                - /url: https://cares.vn/
                - img "Trung tâm bảo hành uỷ quyền Apple"
            - generic [ref=e1170]:
              - paragraph [ref=e1171]: Kênh thông tin giải trí công nghệ cho giới trẻ
              - link "Kênh thông tin giải trí công nghệ cho giới trẻ" [ref=e1172] [cursor=pointer]:
                - /url: https://schannel.vn/
                - img "Kênh thông tin giải trí công nghệ cho giới trẻ"
            - generic [ref=e1173]:
              - paragraph [ref=e1174]: Trang thông tin công nghệ mới nhất
              - link "Trang thông tin công nghệ mới nhất" [ref=e1175] [cursor=pointer]:
                - /url: https://cellphones.com.vn/sforum
                - img "Trang thông tin công nghệ mới nhất"
      - generic [ref=e1177]:
        - generic [ref=e1179]:
          - generic [ref=e1180]:
            - generic [ref=e1181]:
              - generic [ref=e1183]:
                - link "iPhone 18 Pro" [ref=e1184] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/iphone-18-pro.html
                - generic [ref=e1186]: "|"
              - link "iPhone 18 Pro Max" [ref=e1189] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-18-pro-max.html
            - generic [ref=e1191]:
              - generic [ref=e1193]:
                - link "iPhone Duo" [ref=e1194] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-duo.html
                - generic [ref=e1196]: "|"
              - generic [ref=e1198]:
                - link "iPhone 17" [ref=e1199] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-17.html
                - generic [ref=e1201]: "|"
              - link "iPhone 17 Pro Max" [ref=e1204] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-17-pro-max.html
            - generic [ref=e1206]:
              - generic [ref=e1208]:
                - link "iPhone 16" [ref=e1209] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-16.html
                - generic [ref=e1211]: "|"
              - generic [ref=e1213]:
                - link "iPhone cũ" [ref=e1214] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/hang-cu/iphone.html
                - generic [ref=e1216]: "|"
              - link "Macbook Neo" [ref=e1219] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/mac/macbook-neo.html
          - generic [ref=e1221]:
            - generic [ref=e1222]:
              - generic [ref=e1224]:
                - link "Điện thoại" [ref=e1225] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile.html
                - generic [ref=e1227]: "|"
              - generic [ref=e1229]:
                - link "Điện thoại iPhone" [ref=e1230] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple.html
                - generic [ref=e1232]: "|"
              - link "Xiaomi" [ref=e1235] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/xiaomi.html
            - generic [ref=e1237]:
              - generic [ref=e1239]:
                - link "Điện thoại Samsung Galaxy" [ref=e1240] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/samsung.html
                - generic [ref=e1242]: "|"
              - link "Điện thoại OPPO" [ref=e1245] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/oppo.html
            - link "Camera giám sát an ninh" [ref=e1250] [cursor=pointer]:
              - /url: https://cellphones.com.vn/phu-kien/camera/an-ninh.html
          - generic [ref=e1252]:
            - generic [ref=e1253]:
              - generic [ref=e1255]:
                - link "Laptop" [ref=e1256] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop.html
                - generic [ref=e1258]: "|"
              - generic [ref=e1260]:
                - link "Laptop Acer" [ref=e1261] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/acer.html
                - generic [ref=e1263]: "|"
              - generic [ref=e1265]:
                - link "Laptop Dell" [ref=e1266] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/dell.html
                - generic [ref=e1268]: "|"
              - link "Laptop HP" [ref=e1271] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/hp.html
            - generic [ref=e1273]:
              - generic [ref=e1275]:
                - link "Tivi" [ref=e1276] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi.html
                - generic [ref=e1278]: "|"
              - generic [ref=e1280]:
                - link "Tivi Samsung" [ref=e1281] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/samsung.html
                - generic [ref=e1283]: "|"
              - generic [ref=e1285]:
                - link "Tivi Xiaomi" [ref=e1286] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/xiaomi.html
                - generic [ref=e1288]: "|"
              - link "Tivi LG" [ref=e1291] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tivi/lg.html
            - generic [ref=e1293]:
              - generic [ref=e1295]:
                - link "Z Flip 8" [ref=e1296] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-flip-8.html
                - generic [ref=e1298]: "|"
              - generic [ref=e1300]:
                - link "Z Fold 8" [ref=e1301] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8.html
                - generic [ref=e1303]: "|"
              - generic [ref=e1305]:
                - link "Z Fold 8 Ultra" [ref=e1306] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8-ultra.html
                - generic [ref=e1308]: "|"
              - link "Build PC" [ref=e1311] [cursor=pointer]:
                - /url: https://cellphones.com.vn/may-tinh-de-ban/build-pc.html
          - generic [ref=e1313]:
            - generic [ref=e1314]:
              - generic [ref=e1316]:
                - link "Máy hút bụi" [ref=e1317] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/nha-thong-minh/may-hut-bui.html
                - generic [ref=e1319]: "|"
              - link "Máy lọc không khí" [ref=e1322] [cursor=pointer]:
                - /url: https://cellphones.com.vn/nha-thong-minh/may-loc-khong-khi.html
            - generic [ref=e1324]:
              - generic [ref=e1326]:
                - link "Airpods 5" [ref=e1327] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/apple-airpods-5.html
                - generic [ref=e1329]: "|"
              - generic [ref=e1331]:
                - link "Redmi Note 17" [ref=e1332] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/xiaomi/redmi/note-17-series.html
                - generic [ref=e1334]: "|"
              - link "Xiaomi 17T" [ref=e1337] [cursor=pointer]:
                - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
            - generic [ref=e1339]:
              - generic [ref=e1341]:
                - link "Apple Watch Series 12" [ref=e1342] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/series-12.html
                - generic [ref=e1344]: "|"
              - link "Apple Watch Ultra 4" [ref=e1347] [cursor=pointer]:
                - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/ultra-4.html
        - generic [ref=e1350]:
          - paragraph [ref=e1352]: "Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 cấp tại Sở KH & ĐT TP. HCM. Địa chỉ văn phòng: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh, Việt Nam. Điện thoại: 028.7108.9666."
          - generic [ref=e1353]:
            - link "Đã thông báo bộ công thương" [ref=e1354] [cursor=pointer]:
              - /url: https://online.gov.vn/nen-tang/eda5eb96-7aa4-4fb7-b5e6-3aefd3dd52c8
              - img "Đã thông báo bộ công thương"
            - link [ref=e1355] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&refurl=https://cellphones.com.vn/dia-chi-cua-hang
              - img "DMCA.com Protection Status" [ref=e1356]
  - status
```

# Test source

```ts
  50  |       })
  51  |       .toBe(true);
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
> 150 |     await provSelect(page).selectOption({ index: 0 });
      |                            ^ TimeoutError: locator.selectOption: Timeout 20000ms exceeded.
  151 |     await expect.poll(() => cards(page).count()).toBe(initialCount);
  152 |   });
  153 | 
  154 |   test('ST-013: danh sách tỉnh có đầy đủ dữ liệu (>50 tỉnh/thành) và dropdown quận cập nhật theo tỉnh', async ({ page }) => {
  155 |     const provCount = await provSelect(page).locator('option').count();
  156 |     expect(provCount).toBeGreaterThan(50);
  157 |     await selectProvince(page, 'Hồ Chí Minh');
  158 |     const hcmDists = await distSelect(page).locator('option').count();
  159 |     await selectProvince(page, 'Đà Nẵng');
  160 |     const dnDists = await distSelect(page).locator('option').count();
  161 |     expect(hcmDists).toBeGreaterThan(dnDists);
  162 |   });
  163 | 
  164 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_ST_002 (ô tìm kiếm không lọc danh sách cửa hàng).
  165 |   test('ST-014: nhập từ khóa không tồn tại vào ô tìm kiếm cửa hàng phải lọc rỗng danh sách', async ({ page }) => {
  166 |     await selectProvince(page, 'Hồ Chí Minh');
  167 |     const before = await cards(page).count();
  168 |     await searchInput(page).fill('zzzzqqq999');
  169 |     await searchInput(page).press('Enter');
  170 |     await page.waitForTimeout(1500);
  171 |     expect(await cards(page).count()).toBeLessThan(before);
  172 |   });
  173 | 
  174 |   test('ST-015: nhập chuỗi chứa thẻ HTML <b>test</b> vào ô tìm kiếm cửa hàng không render HTML', async ({ page }) => {
  175 |     await searchInput(page).fill('<b>test</b>');
  176 |     await searchInput(page).press('Enter');
  177 |     await page.waitForTimeout(800);
  178 |     const renderedBold = await page.evaluate(() =>
  179 |       Array.from(document.querySelectorAll('.boxSearch b, #boxMap b')).some(el => el.textContent?.trim() === 'test')
  180 |     );
  181 |     expect(renderedBold).toBe(false);
  182 |   });
  183 | 
  184 |   test('ST-016: nhập chuỗi khoảng trắng vào ô tìm kiếm không gây treo hoặc lộ lỗi backend', async ({ page }) => {
  185 |     await searchInput(page).fill('     ');
  186 |     await searchInput(page).press('Enter');
  187 |     await page.waitForTimeout(800);
  188 |     const bodyLow = (await page.locator('body').innerText()).toLowerCase();
  189 |     expect(bodyLow.length).toBeGreaterThan(100);
  190 |     expect(/sqlstate|traceback|syntax error/.test(bodyLow)).toBe(false);
  191 |   });
  192 | 
  193 |   test('ST-017: nhập ký tự đặc biệt vào ô tìm kiếm không gây crash giao diện', async ({ page }) => {
  194 |     await searchInput(page).fill('@#$%^&*()[]{}');
  195 |     await searchInput(page).press('Enter');
  196 |     await page.waitForTimeout(800);
  197 |     await expect(cards(page).first()).toBeVisible();
  198 |   });
  199 | 
  200 |   test('ST-018: nhập từ khóa biên tối thiểu (1 ký tự) và dài (255 ký tự) không gây lỗi HTTP 500/trắng trang', async ({ page }) => {
  201 |     await searchInput(page).fill('a');
  202 |     await searchInput(page).press('Enter');
  203 |     await page.waitForTimeout(500);
  204 |     await searchInput(page).fill('a'.repeat(255));
  205 |     await searchInput(page).press('Enter');
  206 |     await page.waitForTimeout(500);
  207 |     expect((await page.locator('body').innerText()).trim().length).toBeGreaterThan(100);
  208 |   });
  209 | 
  210 |   test('ST-019: toàn bộ liên kết số điện thoại tel: hiển thị trên Hồ Chí Minh có định dạng hợp lệ', async ({ page }) => {
  211 |     await selectProvince(page, 'Hồ Chí Minh');
  212 |     const tels = await cards(page).locator('a[href^="tel:"]').evaluateAll(els => els.map(e => e.getAttribute('href')));
  213 |     expect(tels.length).toBeGreaterThan(0);
  214 |     expect(tels.every(t => /^tel:0\d{8,10}$/.test(t || ''))).toBe(true);
  215 |   });
  216 | 
  217 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_ST_003 (F5 mất bộ lọc tỉnh/quận vì không lưu URL).
  218 |   test('ST-020: tải lại trang (F5) sau khi chọn Hồ Chí Minh - Quận 1 vẫn giữ bộ lọc khu vực', async ({ page }) => {
  219 |     await selectProvince(page, 'Hồ Chí Minh');
  220 |     await expect(distSelect(page).locator('option')).not.toHaveCount(1);
  221 |     await distSelect(page).selectOption({ label: 'Quận 1' });
  222 |     await expect(page.locator('.boxMap-store-count')).toContainText('Quận 1');
  223 |     const filteredCount = await cards(page).count();
  224 |     await assertAvailable(page, await page.reload({ waitUntil: 'domcontentloaded' }));
  225 |     await expect(provSelect(page).locator('option')).not.toHaveCount(1, { timeout: 25000 });
  226 |     await expect(cards(page).first()).toBeVisible({ timeout: 25000 });
  227 |     expect(await cards(page).count()).toBe(filteredCount);
  228 |   });
  229 | 
  230 |   test('ST-021: điều hướng sang trang chủ rồi Back về Hệ thống cửa hàng vẫn hoạt động bình thường', async ({ page }) => {
  231 |     await assertAvailable(page, await page.goto('/', { waitUntil: 'domcontentloaded' }));
  232 |     await page.goBack({ waitUntil: 'domcontentloaded' });
  233 |     await expect(page).toHaveURL(/\/dia-chi-cua-hang/);
  234 |     await expect(cards(page).first()).toBeVisible({ timeout: 25000 });
  235 |   });
  236 | 
  237 |   test('ST-022: đổi nhanh liên tiếp 3 tỉnh (Hồ Chí Minh -> Hà Nội -> Đà Nẵng) hiển thị đúng tỉnh cuối', async ({ page }) => {
  238 |     await selectProvince(page, 'Hồ Chí Minh');
  239 |     await selectProvince(page, 'Hà Nội');
  240 |     await selectProvince(page, 'Đà Nẵng');
  241 |     await expect(page.locator('.boxMap-store-count')).toContainText('Đà Nẵng');
  242 |     await expect(distSelect(page)).toHaveValue('0');
  243 |     await expect
  244 |       .poll(async () => {
  245 |         const addrs = await cards(page).locator('.boxMap-store-address').allTextContents();
  246 |         return addrs.length > 0 && addrs.every(a => /Đà Nẵng/i.test(a));
  247 |       })
  248 |       .toBe(true);
  249 |   });
  250 | 
```