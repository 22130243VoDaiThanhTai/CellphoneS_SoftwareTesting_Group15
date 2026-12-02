# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Store Locator/StoreLocator.spec.cjs >> Store Locator — Hệ thống cửa hàng CellphoneS >> ST-010: mọi cửa hàng hiển thị khu vực Hà Nội đều có đủ liên kết SĐT tel: và Google Maps
- Location: Store Locator/StoreLocator.spec.cjs:124:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 12

- Array []
+ Array [
+   Object {
+     "addr": "CellphoneS Kho tổng Hà Nội",
+     "map": "",
+     "tel": "",
+   },
+   Object {
+     "addr": "CellphoneS Kho giao hàng Online",
+     "map": "",
+     "tel": "",
+   },
+ ]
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
                - option "Hà Nội" [selected]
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
                - option "Quận Ba Đình"
                - option "Quận Hai Bà Trưng"
                - option "Quận Tây Hồ"
                - option "Quận Đống Đa"
                - option "Quận Hoàn Kiếm"
                - option "Quận Hà Đông"
                - option "Quận Bắc Từ Liêm"
                - option "Quận Cầu Giấy"
                - option "Quận Hoàng Mai"
                - option "Quận Long Biên"
                - option "Quận Thanh Xuân"
                - option "Huyện Đông Anh"
                - option "Huyện Gia Lâm"
                - option "Huyện Thanh Trì"
                - option "Quận Nam Từ Liêm"
                - option "Huyện Đan Phượng"
                - option "Huyện Hoài Đức"
                - option "Huyện Thường Tín"
        - generic [ref=e167]:
          - generic [ref=e168]:
            - generic [ref=e169]:
              - text: Có
              - strong [ref=e170]: "39"
              - text: cửa hàng khu vực Hà Nội
            - generic [ref=e171] [cursor=pointer]:
              - paragraph [ref=e172]: CellphoneS 102 + 104 Phố Ga, thị trấn Thường Tín, H. Thường Tín, TP. Hà Nội
              - generic [ref=e173]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e178]: "02471000102"
              - generic [ref=e183]:
                - link "Gọi điện |" [ref=e184]:
                  - /url: tel:02471000102
                - link "Chat Zalo |" [ref=e189]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e191]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphones, Phố Ga, Bình Vọng, Thường Tín, Hà Nội 13606, Vietn
                  - img "marker-google-logo" [ref=e192]
                  - text: Xem đường đi
            - generic [ref=e193] [cursor=pointer]:
              - paragraph [ref=e194]: CellphoneS 361 Ngọc Hồi, X. Văn Điển, H. Thanh Trì, Hà Nội
              - generic [ref=e195]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e200]: "02471230361"
              - generic [ref=e205]:
                - link "Gọi điện |" [ref=e206]:
                  - /url: tel:02471230361
                - link [ref=e211]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 361 Đ. Ngọc Hồi, Văn Điển, Thanh Trì, Hà Nội 125
                  - img "marker-google-logo" [ref=e212]
                  - text: Xem đường đi
            - generic [ref=e213] [cursor=pointer]:
              - paragraph [ref=e214]: CellphoneS 770 Quang Trung, P. Dương Nội, Q. Hà Đông, Hà Nội
              - generic [ref=e215]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e220]: "02471000770"
              - generic [ref=e225]:
                - link "Gọi điện |" [ref=e226]:
                  - /url: tel:02471000770
                - link "Chat Zalo |" [ref=e231]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e233]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 770 Đ. Quang Trung, La Khê, Hà Đông, Hà Nội 121
                  - img "marker-google-logo" [ref=e234]
                  - text: Xem đường đi
            - generic [ref=e235] [cursor=pointer]:
              - paragraph [ref=e236]: CellphoneS 267 Đường Quang Trung, P. Quang Trung, Q. Hà Đông, Hà Nội
              - generic [ref=e237]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e242]: "02471000267"
              - generic [ref=e247]:
                - link "Gọi điện |" [ref=e248]:
                  - /url: tel:02471000267
                - link "Chat Zalo |" [ref=e253]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e255]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá rẻ, 267 Đ. Quang Trung, P. Quang Trung, Hà Đông, Hà Nội 1000
                  - img "marker-google-logo" [ref=e256]
                  - text: Xem đường đi
            - generic [ref=e257] [cursor=pointer]:
              - paragraph [ref=e258]: CellphoneS 87 Phùng Hưng, P. Phúc La, Q. Hà Đông, Hà Nội
              - generic [ref=e259]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e264]: "02471010087"
              - generic [ref=e269]:
                - link "Gọi điện |" [ref=e270]:
                  - /url: tel:02471010087
                - link [ref=e275]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphones Phùng Hưng, 87 Đ. Phùng Hưng, P. Phúc La, Hà Đông, Hà Nội 2600
                  - img "marker-google-logo" [ref=e276]
                  - text: Xem đường đi
            - generic [ref=e277] [cursor=pointer]:
              - paragraph [ref=e278]: CellphoneS 265 Lĩnh Nam, P. Vĩnh Hưng, Q. Hoàng Mai, Hà Nội
              - generic [ref=e279]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e284]: "02471030265"
              - generic [ref=e289]:
                - link "Gọi điện |" [ref=e290]:
                  - /url: tel:02471030265
                - link [ref=e295]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS 265 Lĩnh Nam, Hà Nội, 265 Đ. Lĩnh Nam, Vĩnh Hưng, Hoàng Mai, Hà Nội 1700
                  - img "marker-google-logo" [ref=e296]
                  - text: Xem đường đi
            - generic [ref=e297] [cursor=pointer]:
              - paragraph [ref=e298]: CellphoneS 546 Trương Định, P. Tân Mai, Q. Hoàng Mai - Ngã tư Tân Mai, Trương Định, Hà Nội
              - generic [ref=e299]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e304]: "02471088546"
              - generic [ref=e309]:
                - link "Gọi điện |" [ref=e310]:
                  - /url: tel:02471088546
                - link "Chat Zalo |" [ref=e315]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e317]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Hệ thống bán lẻ di động toàn quốc, 546 Trương Định, Tân Mai, Hoàng Mai, Hà Nội 1000
                  - img "marker-google-logo" [ref=e318]
                  - text: Xem đường đi
            - generic [ref=e319] [cursor=pointer]:
              - paragraph [ref=e320]: CellphoneS 140 -142 Vạn Phúc, P. Vạn Phúc, Q. Hà Đông, Hà Nội
              - generic [ref=e321]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e326]: "02471010140"
              - generic [ref=e331]:
                - link "Gọi điện |" [ref=e332]:
                  - /url: tel:02471010140
                - link "Chat Zalo |" [ref=e337]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e339]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphone S, 140 Đường Vạn Phúc, P, Hà Đông, Hà Nội 1000
                  - img "marker-google-logo" [ref=e340]
                  - text: Xem đường đi
            - generic [ref=e341] [cursor=pointer]:
              - paragraph [ref=e342]: CellphoneS 543 Nguyễn Trãi, P. Thanh Xuân Nam, Q. Thanh Xuân, Hà Nội
              - generic [ref=e343]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e348]: "02471085543"
              - generic [ref=e353]:
                - link "Gọi điện |" [ref=e354]:
                  - /url: tel:02471085543
                - link "Chat Zalo |" [ref=e359]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e361]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 543 Đ. Nguyễn Trãi, P, Q. Thanh Xuân, Hà Nội 1000
                  - img "marker-google-logo" [ref=e362]
                  - text: Xem đường đi
            - generic [ref=e363] [cursor=pointer]:
              - paragraph [ref=e364]: CellphoneS Kho tổng Hà Nội
              - link [ref=e366]:
                - /url: ""
                - img "marker-google-logo" [ref=e367]
                - text: Xem đường đi
            - generic [ref=e368] [cursor=pointer]:
              - paragraph [ref=e369]: CellphoneS 282 Minh Khai, Q. Hai Bà Trưng, Hà Nội
              - generic [ref=e370]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e375]: "02471010282"
              - generic [ref=e380]:
                - link "Gọi điện |" [ref=e381]:
                  - /url: tel:02471010282
                - link "Chat Zalo |" [ref=e386]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e388]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 282 P. Minh Khai, Mai Động, Hai Bà Trưng, Hà Nội 1000
                  - img "marker-google-logo" [ref=e389]
                  - text: Xem đường đi
            - generic [ref=e390] [cursor=pointer]:
              - paragraph [ref=e391]: CellphoneS 300 Nguyễn Trãi, Q. Thanh Xuân, Hà Nội
              - generic [ref=e392]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e397]: "02471000300"
              - generic [ref=e402]:
                - link "Gọi điện |" [ref=e403]:
                  - /url: tel:02471000300
                - link "Chat Zalo |" [ref=e408]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e410]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 300 Đ. Nguyễn Trãi, Thanh Xuân Trung, Thanh Xuân, Hà Nội 1000
                  - img "marker-google-logo" [ref=e411]
                  - text: Xem đường đi
            - generic [ref=e412] [cursor=pointer]:
              - paragraph [ref=e413]: CellphoneS 51 Đại Cồ Việt, P. Lê Đại Hành, Q. Hai Bà Trưng, Hà Nội
              - generic [ref=e414]:
                - img "info" [ref=e415]
                - strong [ref=e418]: TRUNG TÂM LAPTOP - GIA DỤNG
              - generic [ref=e419]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e424]: "02471000051"
              - generic [ref=e429]:
                - link "Gọi điện |" [ref=e430]:
                  - /url: tel:02471000051
                - link "Chat Zalo |" [ref=e435]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e437]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 51 Đại Cồ Việt, P, Hai Bà Trưng, Hà Nội 1000
                  - img "marker-google-logo" [ref=e438]
                  - text: Xem đường đi
            - generic [ref=e439] [cursor=pointer]:
              - paragraph [ref=e440]: CellphoneS 21 Thái Hà, P. Trung Liệt, Q. Đống Đa, Hà Nội
              - generic [ref=e441]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e446]: "02471066119"
              - generic [ref=e451]:
                - link "Gọi điện |" [ref=e452]:
                  - /url: tel:02471066119
                - link "Chat Zalo |" [ref=e457]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e459]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Thái Hà, 21 P. Thái Hà, Trung Liệt, Đống Đa, Hà Nội 1000
                  - img "marker-google-logo" [ref=e460]
                  - text: Xem đường đi
            - generic [ref=e461] [cursor=pointer]:
              - paragraph [ref=e462]: CellphoneS 51 Ngô Xuân Quảng, TT. Trâu Quỳ, H. Gia Lâm, Hà Nội
              - generic [ref=e463]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e468]: "02471000951"
              - generic [ref=e473]:
                - link "Gọi điện |" [ref=e474]:
                  - /url: tel:02471000951
                - link "Chat Zalo |" [ref=e479]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e481]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng điện thoại CellphoneS - Máy tính, phụ kiện chính hãng giá tốt, 51 Ngô Xuân Quảng, Trâu Quỳ, Gia Lâm, Hà Nội 124
                  - img "marker-google-logo" [ref=e482]
                  - text: Xem đường đi
            - generic [ref=e483] [cursor=pointer]:
              - paragraph [ref=e484]: CellphoneS 42/A10 Lê Trọng Tấn, X. An Khánh, H. Hoài Đức, Hà Nội
              - generic [ref=e485]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e490]: "02471210042"
              - generic [ref=e495]:
                - link "Gọi điện |" [ref=e496]:
                  - /url: tel:02471210042
                - link "Chat Zalo |" [ref=e501]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e503]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 42 A10 Đ. Lê Trọng Tấn, An Phú, Hà Nội, 160
                  - img "marker-google-logo" [ref=e504]
                  - text: Xem đường đi
            - generic [ref=e505] [cursor=pointer]:
              - paragraph [ref=e506]: CellphoneS HUB PC 133 Thái Hà, P. Trung Liệt, Q, Đống Đa, Hà Nội
              - generic [ref=e507]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e512]: "02471007133"
              - generic [ref=e517]:
                - link "Gọi điện |" [ref=e518]:
                  - /url: tel:02471007133
                - link "Chat Zalo |" [ref=e523]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e525]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Thái Hà, 133 P. Thái Hà, P, Đống Đa, Hà N
                  - img "marker-google-logo" [ref=e526]
                  - text: Xem đường đi
            - generic [ref=e527] [cursor=pointer]:
              - paragraph [ref=e528]: CellphoneS 133 Thái Hà, P. Trung Liệt, Q, Đống Đa, Hà Nội
              - generic [ref=e529]:
                - img "info" [ref=e530]
                - generic [ref=e531]:
                  - strong [ref=e533]: TRUNG TÂM LAPTOP - GIA DỤNG
                  - generic [ref=e534]:
                    - strong [ref=e535]: "Gọi shop:"
                    - link [ref=e536]:
                      - /url: tel:02471003133
                      - strong [ref=e537]: "02471003133"
                    - strong [ref=e538]: "|"
                    - link [ref=e539]:
                      - /url: https://oa.zalo.me/3894196696036261863
                      - strong [ref=e540]: Zalo với shop
              - generic [ref=e541]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e546]: "02471003133"
              - generic [ref=e551]:
                - link "Gọi điện |" [ref=e552]:
                  - /url: tel:02471003133
                - link "Chat Zalo |" [ref=e557]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e559]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Thái Hà, 133 P. Thái Hà, P, Đống Đa, Hà N
                  - img "marker-google-logo" [ref=e560]
                  - text: Xem đường đi
            - generic [ref=e561] [cursor=pointer]:
              - paragraph [ref=e562]: CellphoneS Kho giao hàng Online
              - generic [ref=e563]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - link [ref=e569]:
                - /url: ""
                - img "marker-google-logo" [ref=e570]
                - text: Xem đường đi
            - generic [ref=e571] [cursor=pointer]:
              - paragraph [ref=e572]: CellphoneS 360 Xã Đàn, P. Nam Đồng, Q. Đống Đa, Hà Nội
              - generic [ref=e573]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e578]: "02471010384"
              - generic [ref=e583]:
                - link "Gọi điện |" [ref=e584]:
                  - /url: tel:02471010384
                - link "Chat Zalo |" [ref=e589]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e591]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 360 Đường P. Xã Đàn, Phương Liên, Đống Đa, Hà N
                  - img "marker-google-logo" [ref=e592]
                  - text: Xem đường đi
            - generic [ref=e593] [cursor=pointer]:
              - paragraph [ref=e594]: CellphoneS 48 Trần Duy Hưng, P. Trung Hoà, Q. Cầu Giấy, Hà Nội
              - generic [ref=e595]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e600]: "02471000048"
              - generic [ref=e605]:
                - link "Gọi điện |" [ref=e606]:
                  - /url: tel:02471000048
                - link "Chat Zalo |" [ref=e611]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e613]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 48 Đ. Trần Duy Hưng, Trung Hoà, Cầu Giấy, Hà Nội 1000
                  - img "marker-google-logo" [ref=e614]
                  - text: Xem đường đi
            - generic [ref=e615] [cursor=pointer]:
              - paragraph [ref=e616]: CellphoneS 55A Hàng Bài, P. Hàng Bài, Q. Hoàn Kiếm, Hà Nội
              - generic [ref=e617]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e622]: "02471010055"
              - generic [ref=e627]:
                - link "Gọi điện |" [ref=e628]:
                  - /url: tel:02471010055
                - link [ref=e633]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 55A P. Hàng Bài, Hàng Bài, Hoàn Kiếm, Hà Nội 110
                  - img "marker-google-logo" [ref=e634]
                  - text: Xem đường đi
            - generic [ref=e635] [cursor=pointer]:
              - paragraph [ref=e636]: CellphoneS 50 Lê Quang Đạo, P. Phú Đô, Q. Nam Từ Liêm, Hà Nội
              - generic [ref=e637]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e642]: "02471017050"
              - generic [ref=e647]:
                - link "Gọi điện |" [ref=e648]:
                  - /url: tel:02471017050
                - link [ref=e653]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Nam Từ Liêm, 50 Đ.Lê Quang Đạo, Phú Đô, Nam Từ Liêm, Hà Nội 2200
                  - img "marker-google-logo" [ref=e654]
                  - text: Xem đường đi
            - generic [ref=e655] [cursor=pointer]:
              - paragraph [ref=e656]: CellphoneS 21A Hàng Bài, P. Hàng Bài, Q. Hoàn Kiếm, Hà Nội
              - generic [ref=e657]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e662]: "02471062121"
              - generic [ref=e667]:
                - link "Gọi điện |" [ref=e668]:
                  - /url: tel:02471062121
                - link "Chat Zalo |" [ref=e673]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e675]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng điện thoại CellphoneS Hoàn Kiếm - Hàng Bài, 21A P. Hàng Bài, P, Hoàn Kiếm, Hà Nội 1000
                  - img "marker-google-logo" [ref=e676]
                  - text: Xem đường đi
            - generic [ref=e677] [cursor=pointer]:
              - paragraph [ref=e678]: CellphoneS 310 Cầu Giấy, P. Dịch Vọng, Q. Cầu Giấy, Hà Nội
              - generic [ref=e679]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e684]: "02471066306"
              - generic [ref=e689]:
                - link "Gọi điện |" [ref=e690]:
                  - /url: tel:02471066306
                - link "Chat Zalo |" [ref=e695]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e697]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 310 Đ. Cầu Giấy, Dịch Vọng, Cầu Giấy, Hà Nội 1000
                  - img "marker-google-logo" [ref=e698]
                  - text: Xem đường đi
            - generic [ref=e699] [cursor=pointer]:
              - paragraph [ref=e700]: CellphoneS 280 Nguyễn Văn Cừ, P. Bồ Đề, Q. Long Biên, Hà Nội
              - generic [ref=e701]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e706]: "02471066365"
              - generic [ref=e711]:
                - link "Gọi điện |" [ref=e712]:
                  - /url: tel:02471066365
                - link "Chat Zalo |" [ref=e717]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e719]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 280 Đ. Nguyễn Văn Cừ, Ngọc Lâm, Long Biên, Hà Nội 1000
                  - img "marker-google-logo" [ref=e720]
                  - text: Xem đường đi
            - generic [ref=e721] [cursor=pointer]:
              - paragraph [ref=e722]: CellphoneS 160 Nguyễn Khánh Toàn, P. Quan Hoa, Q. Cầu Giấy, Hà Nội
              - generic [ref=e723]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e728]: "02471061160"
              - generic [ref=e733]:
                - link "Gọi điện |" [ref=e734]:
                  - /url: tel:02471061160
                - link "Chat Zalo |" [ref=e739]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e741]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng điện thoại, laptop, phụ kiện | CellphoneS Quận Cầu Giấy - Nguyễn Khánh Toàn, 160 Nguyễn Khánh Toàn, P, Cầu Giấy, Hà Nội 1000
                  - img "marker-google-logo" [ref=e742]
                  - text: Xem đường đi
            - generic [ref=e743] [cursor=pointer]:
              - paragraph [ref=e744]: CellphoneS 126 Hồ Tùng Mậu, P. Mai Dịch, Q. Cầu Giấy, Hà Nội
              - generic [ref=e745]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e750]: "02471089126"
              - generic [ref=e755]:
                - link "Gọi điện |" [ref=e756]:
                  - /url: tel:02471089126
                - link "Chat Zalo |" [ref=e761]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e763]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Cầu Giấy - Trung tâm laptop, Smart Home, 126 Đ. Hồ Tùng Mậu, Mai Dịch, Cầu Giấy, Hà Nội 1000
                  - img "marker-google-logo" [ref=e764]
                  - text: Xem đường đi
            - generic [ref=e765] [cursor=pointer]:
              - paragraph [ref=e766]: CellphoneS 343-345 Nguyễn Văn Cừ, P. Bồ Đề, Q. Long Biên, Hà Nội
              - generic [ref=e767]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e772]: "02471200345"
              - generic [ref=e777]:
                - link "Gọi điện |" [ref=e778]:
                  - /url: tel:02471200345
                - link "Chat Zalo |" [ref=e783]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e785]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại, laptop, phụ kiện chính hãng, 345 Đ. Nguyễn Văn Cừ, Ngọc Lâm, Long Biên, Hà Nội 100
                  - img "marker-google-logo" [ref=e786]
                  - text: Xem đường đi
            - generic [ref=e787] [cursor=pointer]:
              - paragraph [ref=e788]: CellphoneS 248 Hồ Tùng Mậu, P. Phú Diễn, TP. Hà Nội
              - generic [ref=e789]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e794]: "02471200248"
              - generic [ref=e799]:
                - link "Gọi điện |" [ref=e800]:
                  - /url: tel:02471200248
                - link "Chat Zalo |" [ref=e805]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e807]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphones, 248 - 250 Đ. Hồ Tùng Mậu, Cầu Diễn, Bắc Từ Liêm, Hà Nội 1220
                  - img "marker-google-logo" [ref=e808]
                  - text: Xem đường đi
            - generic [ref=e809] [cursor=pointer]:
              - paragraph [ref=e810]: CellphoneS 283 Hồ Tùng Mậu, P. Cầu Diễn, Q. Nam Từ Liêm, Hà Nội
              - generic [ref=e811]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e816]: "02471088283"
              - generic [ref=e821]:
                - link "Gọi điện |" [ref=e822]:
                  - /url: tel:02471088283
                - link "Chat Zalo |" [ref=e827]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e829]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 283 Đ. Hồ Tùng Mậu, Cầu Diễn, Nam Từ Liêm, Hà Nội 1000
                  - img "marker-google-logo" [ref=e830]
                  - text: Xem đường đi
            - generic [ref=e831] [cursor=pointer]:
              - paragraph [ref=e832]: CellphoneS Số 44 Cầu Diễn, Phường Cầu Diễn, Quận Bắc Từ Liêm, Thành Phố Hà Nội
              - generic [ref=e833]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e838]: "02471230042"
              - generic [ref=e843]:
                - link "Gọi điện |" [ref=e844]:
                  - /url: tel:02471230042
                - link "Chat Zalo |" [ref=e849]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e851]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 42 - 44 Đ. Cầu Diễn, Phú Diễn, Hà Nội 11916, Vietn
                  - img "marker-google-logo" [ref=e852]
                  - text: Xem đường đi
            - generic [ref=e853] [cursor=pointer]:
              - paragraph [ref=e854]: CellphoneS 143 Nghi Tàm, P. Tây Hồ, Q. Tây Hồ, Hà Nội
              - generic [ref=e855]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e860]: "02471200143"
              - generic [ref=e865]:
                - link "Gọi điện |" [ref=e866]:
                  - /url: tel:02471200143
                - link "Chat Zalo |" [ref=e871]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e873]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 143 Đ. Nghi Tàm, Yên Phụ, Tây Hồ, Hà Nội 112
                  - img "marker-google-logo" [ref=e874]
                  - text: Xem đường đi
            - generic [ref=e875] [cursor=pointer]:
              - paragraph [ref=e876]: CellphoneS 124 - 126 - 128 Lạc Long Quân, P. Bưởi, Q. Tây Hồ, Hà Nội
              - generic [ref=e877]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e882]: "02471010128"
              - generic [ref=e887]:
                - link "Gọi điện |" [ref=e888]:
                  - /url: tel:02471010128
                - link "Chat Zalo |" [ref=e893]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e895]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 124, 126-128 Đ. Lạc Long Quân, Tây Hồ, Hà Nội 1000
                  - img "marker-google-logo" [ref=e896]
                  - text: Xem đường đi
            - generic [ref=e897] [cursor=pointer]:
              - paragraph [ref=e898]: CellphoneS 252 Ngô Gia Tự, P. Đức Giang, Q. Long Biên, Hà Nội
              - generic [ref=e899]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e904]: "02471015252"
              - generic [ref=e909]:
                - link "Gọi điện |" [ref=e910]:
                  - /url: tel:02471015252
                - link "Chat Zalo |" [ref=e915]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e917]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 252 Đ. Ng. Gia Tự, P, Long Biên, Hà Nội 1000
                  - img "marker-google-logo" [ref=e918]
                  - text: Xem đường đi
            - generic [ref=e919] [cursor=pointer]:
              - paragraph [ref=e920]: CellphoneS 244 Phạm Văn Đồng, P. Cổ Nhuế, Q. Bắc Từ Liêm, Hà Nội
              - generic [ref=e921]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e926]: "02471007244"
              - generic [ref=e931]:
                - link "Gọi điện |" [ref=e932]:
                  - /url: tel:02471007244
                - link [ref=e937]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 244 Phạm Văn Đồng, Cổ Nhuế, Bắc Từ Liêm, Hà Nội 100
                  - img "marker-google-logo" [ref=e938]
                  - text: Xem đường đi
            - generic [ref=e939] [cursor=pointer]:
              - paragraph [ref=e940]: CellphoneS 89 Tây Sơn, thị trấn Phùng, H.Đan Phượng, TP. Hà Nội
              - generic [ref=e941]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e946]: "02471230089"
              - generic [ref=e951]:
                - link "Gọi điện |" [ref=e952]:
                  - /url: tel:02471230089
                - link "Chat Zalo |" [ref=e957]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e959]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 89 Tây Sơn, Đan Phượng, Hà Nội 100000, Vietn
                  - img "marker-google-logo" [ref=e960]
                  - text: Xem đường đi
            - generic [ref=e961] [cursor=pointer]:
              - paragraph [ref=e962]: CellphoneS 679 Trạm Trôi , TT. Trạm Trôi, H. Hoài Đức, Hà Nội
              - generic [ref=e963]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e968]: "02471006679"
              - generic [ref=e973]:
                - link "Gọi điện |" [ref=e974]:
                  - /url: tel:02471006679
                - link "Chat Zalo |" [ref=e979]:
                  - /url: https://oa.zalo.me/3894196696036261863
                - link [ref=e981]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 679 Đ. Vạn Xuân, TT. Trạm Trôi, Hoài Đức, Hà Nội 132
                  - img "marker-google-logo" [ref=e982]
                  - text: Xem đường đi
            - generic [ref=e983] [cursor=pointer]:
              - paragraph [ref=e984]: CellphoneS 21 Cao Lỗ, T. Phan Xá, H. Đông Anh, Hà Nội
              - generic [ref=e985]: 8h00 - 22h00 (tất cả các ngày trong tuần)
              - generic [ref=e990]: "02471091021"
              - generic [ref=e995]:
                - link "Gọi điện |" [ref=e996]:
                  - /url: tel:02471091021
                - link [ref=e1001]:
                  - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 21 Cao Lỗ, Phan Xá, Đông Anh, Hà Nội 123
                  - img "marker-google-logo" [ref=e1002]
                  - text: Xem đường đi
            - generic [ref=e1003] [cursor=pointer]: Hiển thị thông tin tất cả cửa hàng
          - generic [ref=e1005] [cursor=pointer]:
            - generic [ref=e1006]:
              - generic:
                - img "location icon"
            - link "Map4D Logo" [ref=e1030]:
              - /url: https://www.map4d.vn/
      - generic [ref=e1032]:
        - heading "Dạo online cửa hàng CellphoneS" [level=3] [ref=e1033]
        - generic [ref=e1035]:
          - generic [ref=e1036]:
            - img "Hình ảnh cửa hàng CellphoneS ảnh 1" [ref=e1039]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 2" [ref=e1042]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 3" [ref=e1045]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 4" [ref=e1048]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 5" [ref=e1051]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 7" [ref=e1054]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 9" [ref=e1057]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 10" [ref=e1060]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 11" [ref=e1063]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 12" [ref=e1066]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 13" [ref=e1069]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 15" [ref=e1072]
            - img "Hình ảnh cửa hàng CellphoneS ảnh 16" [ref=e1075]
          - generic [ref=e1076]:
            - button "Go to slide 1" [ref=e1077] [cursor=pointer]
            - button "Go to slide 2" [ref=e1078] [cursor=pointer]
            - button "Go to slide 3" [ref=e1079] [cursor=pointer]
            - button "Go to slide 4" [ref=e1080] [cursor=pointer]
            - button "Go to slide 5" [ref=e1081] [cursor=pointer]
          - button "Next slide" [ref=e1082] [cursor=pointer]
      - generic [ref=e1086]:
        - heading "Dạo online cửa hàng DTV" [level=3] [ref=e1087]
        - generic [ref=e1089]:
          - generic [ref=e1090]:
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 1" [ref=e1093]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 2" [ref=e1096]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 3" [ref=e1099]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 4" [ref=e1102]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 5" [ref=e1105]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 6" [ref=e1108]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 10" [ref=e1111]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 11" [ref=e1114]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 12" [ref=e1117]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 13" [ref=e1120]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 14" [ref=e1123]
          - generic [ref=e1124]:
            - button "Go to slide 1" [ref=e1125] [cursor=pointer]
            - button "Go to slide 2" [ref=e1126] [cursor=pointer]
            - button "Go to slide 3" [ref=e1127] [cursor=pointer]
            - button "Go to slide 4" [ref=e1128] [cursor=pointer]
          - button "Next slide" [ref=e1129] [cursor=pointer]
      - generic [ref=e1133]:
        - heading [level=3] [ref=e1134]:
          - text: Xem hình ảnh
          - link "CARES.vn" [ref=e1135] [cursor=pointer]:
            - /url: https://cares.vn
          - text: "- Trung tâm bảo hành Apple uỷ quyền chính hãng của CellphoneS"
        - generic [ref=e1137]:
          - generic [ref=e1138]:
            - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 1" [ref=e1141]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 2" [ref=e1144]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 3" [ref=e1147]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 4" [ref=e1150]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 5" [ref=e1153]
            - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 6" [ref=e1156]
          - generic [ref=e1157]:
            - button "Go to slide 1" [ref=e1158] [cursor=pointer]
            - button "Go to slide 2" [ref=e1159] [cursor=pointer]
          - button "Next slide" [ref=e1160] [cursor=pointer]
      - generic [ref=e1164]:
        - table [ref=e1165]:
          - rowgroup [ref=e1166]:
            - row [ref=e1167]:
              - columnheader "LIÊN HỆ" [ref=e1168]
              - columnheader "HỢP TÁC KINH DOANH" [ref=e1169]
          - rowgroup [ref=e1170]:
            - row [ref=e1171]:
              - cell [ref=e1172]:
                - paragraph [ref=e1173]:
                  - strong [ref=e1174]: Tổng đài miễn phí
                - list [ref=e1175]:
                  - listitem [ref=e1176]:
                    - text: "Mua hàng:"
                    - link "1800.2097" [ref=e1177] [cursor=pointer]:
                      - /url: tel:18002097
                    - text: (7h30 - 22h00)
                  - listitem [ref=e1178]:
                    - text: "Khiếu nại, góp ý:"
                    - link "1800.2063" [ref=e1179] [cursor=pointer]:
                      - /url: tel:18002063
                    - text: (8h00 - 21h00)
                  - listitem [ref=e1180]:
                    - text: "Trung tâm bảo hành:"
                    - link "1800.2064" [ref=e1181] [cursor=pointer]:
                      - /url: tel:18002064
                    - text: (8h00 - 21h30)
              - cell [ref=e1182]:
                - paragraph [ref=e1183]:
                  - strong [ref=e1184]: "Cho thuê mặt bằng:"
                  - text: Mr. Toan
                  - link "toan.nguyen@cellphones.com.vn" [ref=e1185] [cursor=pointer]:
                    - /url: mailto:toan.nguyen@cellphones.com.vn
                - paragraph
              - cell [ref=e1186]:
                - paragraph [ref=e1187]:
                  - strong [ref=e1188]:
                    - strong [ref=e1189]:
                      - strong [ref=e1190]: "Bán hàng doanh nghiệp:"
                  - text: "Tại Miền Nam:- Phòng Doanh Nghiệp Miền Nam:"
                  - link "02871009350" [ref=e1191] [cursor=pointer]:
                    - /url: tel:02871009350
                  - text: (Line 1351 - 1346) -
                  - link "phongb2b@cellphones.com.vn" [ref=e1192] [cursor=pointer]:
                    - /url: mailto:phongb2b@cellphones.com.vn
                  - text: "Tại Miền Bắc - Trung:- Phòng Doanh Nghiệp Miền Bắc:"
                  - link "02471037999" [ref=e1193] [cursor=pointer]:
                    - /url: tel:02471037999
                  - text: (Line 3013 - 3014 - 3101) -
                  - link "b2bmienbac@cellphones.com.vn" [ref=e1194] [cursor=pointer]:
                    - /url: mailto:ecom@cellphones.com.vn
            - row [ref=e1195]:
              - cell [ref=e1196]:
                - paragraph [ref=e1197]:
                  - link [ref=e1198] [cursor=pointer]:
                    - /url: mailto:ecom@cellphones.com.vn
                    - strong [ref=e1199]: "Xem thêm:"
                - list [ref=e1200]:
                  - listitem [ref=e1201]:
                    - link "Dịch vụ bán hàng doanh nghiệp B2B" [ref=e1202] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
                    - text: ": Giá tốt nhất"
                  - listitem [ref=e1203]:
                    - link "Thu cũ đổi mới sản phẩm trợ giá tốt nhất" [ref=e1204] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/thu-cu-doi-moi
                  - listitem [ref=e1205]:
                    - link "Nhiều ưu đãi thanh toán từ VNPAY-QR, ZaloPay, MPOS,... và các ngân hàng BIDV, Shinhan, Vietcombank,..." [ref=e1206] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/danh-sach-khuyen-mai#gift
                  - listitem [ref=e1207]: Thanh toán hóa đơn trả góp, điện, nước, internet (thanh toán bằng tiền mặt hoặc cà thẻ ATM)
                  - listitem [ref=e1208]:
                    - 'link "Trả góp từ 0% qua thẻ tín dụng quốc tế với trên 20 ngân hàng & công ty tài chính: Home Credit, Fe Credit, HD Saison, Mirae Asset" [ref=e1209] [cursor=pointer]':
                      - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                  - listitem [ref=e1210]:
                    - link:
                      - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                    - link "Hướng dẫn hoàn thuế VAT cho khách nước ngoài (VAT Refund Guide for International Customers)" [ref=e1211] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/vat-refund
        - paragraph
      - generic [ref=e1212]:
        - generic [ref=e1213]:
          - paragraph [ref=e1214]: Hỏi và đáp
          - generic [ref=e1215]:
            - img "cps ant icon" [ref=e1216]
            - generic [ref=e1217]:
              - paragraph [ref=e1219]: Hãy đặt câu hỏi cho chúng tôi
              - paragraph [ref=e1220]: CellphoneS sẽ phản hồi trong vòng 1 giờ. Nếu Quý khách gửi câu hỏi sau 22h, chúng tôi sẽ trả lời vào sáng hôm sau. Thông tin có thể thay đổi theo thời gian, vui lòng đặt câu hỏi để nhận được cập nhật mới nhất!
              - generic [ref=e1222]:
                - textbox "Viết câu hỏi của bạn tại đây" [ref=e1223]
                - button "Gửi câu hỏi" [ref=e1224] [cursor=pointer]
        - generic [ref=e1228]:
          - paragraph: CellphoneS sẽ trả lời trong 1 giờ (sau 22h, phản hồi vào sáng hôm sau). Một số thông tin có thể thay đổi, Quý khách hãy đặt câu hỏi để được cập nhật mới nhất.
          - generic [ref=e1229]:
            - generic [ref=e1231]:
              - generic [ref=e1232]:
                - generic [ref=e1233]:
                  - generic [ref=e1234]: "N"
                  - paragraph [ref=e1236]: Nguyễn thị thuý
                - generic [ref=e1237]: 2 ngày trước
              - generic [ref=e1241]:
                - paragraph [ref=e1243]: Tôi muốn mua hàng ở cơ sở bình hàn hải dương, có ship hàng ngay đc k nhỉ
                - button "Phản hồi" [ref=e1244] [cursor=pointer]
                - generic [ref=e1248]: Thu gọn phản hồi
              - generic [ref=e1255]:
                - generic [ref=e1256]:
                  - generic [ref=e1257]:
                    - paragraph [ref=e1263]: Quản trị viên
                    - generic [ref=e1264]: QTV
                  - generic [ref=e1265]: 2 ngày trước
                - generic [ref=e1269]:
                  - generic [ref=e1270]: Chào chị Thuý
                  - generic [ref=e1272]: Dạ mình có đang quan tâm sản phẩm nào cụ thể không ạ
                  - generic [ref=e1274]: Mong nhận được phản hồi từ mình ạ.
                  - button "Phản hồi" [ref=e1276] [cursor=pointer]
            - generic [ref=e1281]:
              - generic [ref=e1282]:
                - generic [ref=e1283]:
                  - generic [ref=e1284]: L
                  - paragraph [ref=e1286]: Lê Thế Hiếu
                - generic [ref=e1287]: 4 ngày trước
              - generic [ref=e1291]:
                - paragraph [ref=e1293]: Cho em xin số điện thoại zalo để trao đổi tư vấn mua hàng với ạ
                - button "Phản hồi" [ref=e1294] [cursor=pointer]
                - generic [ref=e1298]: Thu gọn phản hồi
              - generic [ref=e1305]:
                - generic [ref=e1306]:
                  - generic [ref=e1307]:
                    - paragraph [ref=e1313]: Quản trị viên
                    - generic [ref=e1314]: QTV
                  - generic [ref=e1315]: 4 ngày trước
                - generic [ref=e1319]:
                  - generic [ref=e1320]: Chào Anh Hiếu !
                  - generic [ref=e1322]: Dạ mình có thể nhắn qua zalo https://zalo.me/3894196696*****63 nhé
                  - button "Phản hồi" [ref=e1324] [cursor=pointer]
            - generic [ref=e1329]:
              - generic [ref=e1330]:
                - generic [ref=e1331]:
                  - generic [ref=e1332]: D
                  - paragraph [ref=e1334]: Dinh Thinh
                - generic [ref=e1335]: 4 ngày trước
              - generic [ref=e1339]:
                - paragraph [ref=e1341]: A vừa mua Sạc StarGO Powergo Charge có màn hình 2C1A 100W buổi tối 27/11/2026 mà thấy cổng type C số 2 và usb sử dụng được còn cổng type C số 1 không được, đã đổi dây và thiết bị sạc khác nhau, cổng số 1 vẫn không hoạt động. A mua loại 100w, giờ lên làm thế nào? Có được đổi sang cái khác khi đem qua cửa hàng không ? Nhà a gần CellphoneS 361 Ngọc Hồi, X. Văn Điển, H. Thanh Trì, Hà Nội
                - button "Phản hồi" [ref=e1342] [cursor=pointer]
                - generic [ref=e1346]: Thu gọn phản hồi
              - generic [ref=e1353]:
                - generic [ref=e1354]:
                  - generic [ref=e1355]:
                    - paragraph [ref=e1361]: Quản trị viên
                    - generic [ref=e1362]: QTV
                  - generic [ref=e1363]: 4 ngày trước
                - generic [ref=e1367]:
                  - generic [ref=e1368]: Chào anh Thinh,
                  - generic [ref=e1370]: dạ em xin gửi lại thông tin đến cửa hàng kiểm tra và liên hệ thông tin đến mình trước 13h hôm nay qua sdt *****xxx ạ
                  - button "Phản hồi" [ref=e1372] [cursor=pointer]
            - generic [ref=e1377]:
              - generic [ref=e1378]:
                - generic [ref=e1379]:
                  - generic [ref=e1380]: T
                  - paragraph [ref=e1382]: Tila
                - generic [ref=e1383]: 6 ngày trước
              - generic [ref=e1387]:
                - paragraph [ref=e1389]: Iphone 16 pro max mình bị vỡ nhẹ lưng gần camera và kính camera cũng bị nứt 1 phần thì có sửa được không?
                - button "Phản hồi" [ref=e1390] [cursor=pointer]
                - generic [ref=e1394]: Thu gọn phản hồi
              - generic [ref=e1401]:
                - generic [ref=e1402]:
                  - generic [ref=e1403]:
                    - paragraph [ref=e1409]: Quản trị viên
                    - generic [ref=e1410]: QTV
                  - generic [ref=e1411]: 6 ngày trước
                - generic [ref=e1415]:
                  - generic [ref=e1416]: Dạ xin chào chị Tila
                  - generic [ref=e1418]: hiện tại CellphoneS chưa cung cấp dịch vụ sửa chữa. mình có thể tham khảo cửa hàng Điện Thoại Vui – hệ thống sửa chữa, là một thành viên của CellphoneS tại website https://dienthoaivui.com.vn/ hoặc gọi tổng đài miễn phí 18002064 để được tư vấn thêm ạ.
                  - button "Phản hồi" [ref=e1420] [cursor=pointer]
            - generic [ref=e1425]:
              - generic [ref=e1426]:
                - generic [ref=e1427]:
                  - generic [ref=e1428]: "N"
                  - paragraph [ref=e1430]: Nguyễn Hữu Thái
                - generic [ref=e1431]: 6 ngày trước
              - generic [ref=e1435]:
                - paragraph [ref=e1437]: Apad A16 bị lỗi không nhận vân tay bảo hành sử lý sao vậy shop
                - button "Phản hồi" [ref=e1438] [cursor=pointer]
                - generic [ref=e1442]: Thu gọn phản hồi
              - generic [ref=e1449]:
                - generic [ref=e1450]:
                  - generic [ref=e1451]:
                    - paragraph [ref=e1457]: Quản trị viên
                    - generic [ref=e1458]: QTV
                  - generic [ref=e1459]: 6 ngày trước
                - generic [ref=e1463]:
                  - generic [ref=e1464]: Dạ xin chào anh Thái
                  - generic [ref=e1466]: em kiểm tra thì mình có mua sản phẩm APPLE IPAD 11 A16 WIFI 128GB 2025 XANH DƯƠNG CHÍNH HÃNG (MD4A4) 21/05/2026 15:52
                  - generic [ref=e1468]: Sản phẩm còn bảo hành chính hãng ạ
                  - generic [ref=e1470]: dạ với tình trạng này thì mình vui lòng mang sản phẩm ra cửa hàng CellphoneS bất kỳ để nhân viên kỹ thuật kiểm tra sản phẩm cho mình ạ
                  - generic [ref=e1472]: CellphoneS sẽ tiếp nhận, gửi về trung tâm bảo hành hãng bảo hành ạ
                  - button "Phản hồi" [ref=e1474] [cursor=pointer]
            - generic [ref=e1479]:
              - generic [ref=e1480]:
                - generic [ref=e1481]:
                  - generic [ref=e1482]: V
                  - paragraph [ref=e1484]: Vo quang vinh
                - generic [ref=e1485]: 1 tuần trước
              - generic [ref=e1489]:
                - paragraph [ref=e1491]: CellphoneS ở Long An cũng có giảm giá ngày đen tối lúc mấy giờ vậy anh?
                - button "Phản hồi" [ref=e1492] [cursor=pointer]
                - generic [ref=e1496]: Thu gọn phản hồi
              - generic [ref=e1503]:
                - generic [ref=e1504]:
                  - generic [ref=e1505]:
                    - paragraph [ref=e1511]: Quản trị viên
                    - generic [ref=e1512]: QTV
                  - generic [ref=e1513]: 1 tuần trước
                - generic [ref=e1517]:
                  - generic [ref=e1518]: Xin chào Anh Vo Quang Vinh ạ
                  - generic [ref=e1520]: Dạ chương trình Black Friday tại CellphoneS áp dụng từ ngày 27/11 đến hết ngày 30/11/2026 trên toàn hệ thống, bao gồm các cửa hàng tại Long An ạ.
                  - generic [ref=e1522]: Các sản phẩm Flash Sale sẽ có khung giờ ưu đãi riêng và số lượng giới hạn. Hiện chưa có lịch giờ giảm giá cố định cho từng cửa hàng. Mình có thể theo dõi trên website CellphoneS để cập nhật deal mới nhất nhé ạ!
                  - generic [ref=e1525]:
                    - text: "Em gửi mình link chương trình:"
                    - link "https://cellphones.com.vn/black-friday" [ref=e1526] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/black-friday
                    - text: ạ.
                  - generic [ref=e1527]: Thân mến.
                  - button "Phản hồi" [ref=e1529] [cursor=pointer]
            - generic [ref=e1534]:
              - generic [ref=e1535]:
                - generic [ref=e1536]:
                  - generic [ref=e1537]: V
                  - paragraph [ref=e1539]: Vo quang vinh
                - generic [ref=e1540]: 1 tuần trước
              - generic [ref=e1544]:
                - paragraph [ref=e1546]: Vào ngày đen tối 27/11/2026, mua A57 Samsung có giảm giá 50℅ không QTV?
                - button "Phản hồi" [ref=e1547] [cursor=pointer]
                - generic [ref=e1551]: Thu gọn phản hồi
              - generic [ref=e1558]:
                - generic [ref=e1559]:
                  - generic [ref=e1560]:
                    - paragraph [ref=e1566]: Quản trị viên
                    - generic [ref=e1567]: QTV
                  - generic [ref=e1568]: 1 tuần trước
                - generic [ref=e1572]:
                  - generic [ref=e1573]: Xin chào Anh Vo Quang Vinh ạ
                  - generic [ref=e1575]: Dạ chương trình Black Fire-Day tại CellphoneS diễn ra từ ngày 27/11 đến 30/11/2026 với ưu đãi giảm giá lên đến 50% cho một số sản phẩm ạ. Tuy nhiên, hiện chưa có thông tin xác nhận Samsung Galaxy A57 được giảm riêng 50%.
                  - generic [ref=e1578]:
                    - text: Mình theo dõi chương trình vào ngày 27/11 để cập nhật giá ưu đãi tốt nhất nhé ạ .
                    - link "https://cellphones.com.vn/black-friday" [ref=e1579] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/black-friday
                    - text: a
                  - generic [ref=e1580]: Xin thông tin tới Anh ạ
                  - button "Phản hồi" [ref=e1582] [cursor=pointer]
            - generic [ref=e1587]:
              - generic [ref=e1588]:
                - generic [ref=e1589]:
                  - generic [ref=e1590]: "n"
                  - paragraph [ref=e1592]: nguyễn quốc hưng
                - generic [ref=e1593]: 1 tuần trước
              - generic [ref=e1597]:
                - paragraph [ref=e1599]: Ad ơi cho mình hỏi là mình mua 1 sản phẩm của cellphones xong mình đem đi bảo hành tại 1 cửa hàng khác của cellphones thì có được ko ạ
                - button "Phản hồi" [ref=e1600] [cursor=pointer]
                - generic [ref=e1604]: Thu gọn phản hồi
              - generic [ref=e1611]:
                - generic [ref=e1612]:
                  - generic [ref=e1613]:
                    - paragraph [ref=e1619]: Quản trị viên
                    - generic [ref=e1620]: QTV
                  - generic [ref=e1621]: 1 tuần trước
                - generic [ref=e1625]:
                  - generic [ref=e1626]: Chào anh nguyễn quốc hưng
                  - generic [ref=e1628]: Dạ mình có thể mang sản phẩm mua tại CellphoneS đến bảo hành ở tất cả chi nhánh toàn quốc ạ, mình đến đọc số điện thoại để bên em kiểm tra hỗ trợ bảo hành cho mình
                  - generic [ref=e1630]: Thân mến.
                  - button "Phản hồi" [ref=e1632] [cursor=pointer]
            - generic [ref=e1637]:
              - generic [ref=e1638]:
                - generic [ref=e1639]:
                  - generic [ref=e1640]: "n"
                  - paragraph [ref=e1642]: nguyen the thuc
                - generic [ref=e1643]: 1 tuần trước
              - generic [ref=e1647]:
                - paragraph [ref=e1649]: M mới mua máy đt Oppo a6t bjo muốn đổi sang máy khác có đc ko
                - button "Phản hồi" [ref=e1650] [cursor=pointer]
                - generic [ref=e1654]: Thu gọn phản hồi
              - generic [ref=e1661]:
                - generic [ref=e1662]:
                  - generic [ref=e1663]:
                    - paragraph [ref=e1669]: Quản trị viên
                    - generic [ref=e1670]: QTV
                  - generic [ref=e1671]: 1 tuần trước
                - generic [ref=e1675]:
                  - generic [ref=e1676]: Chào Anh Thuc
                  - generic [ref=e1678]: Dạ hiện em kiểm tra SĐT *****315 chưa có thông tin mua hàng sản phẩm điện thoại Oppo a6t. Mình có thể cho em xin SĐT khác để em kiểm tra nhé. Mong nhận được phản hồi từ Anh
                  - button "Phản hồi" [ref=e1680] [cursor=pointer]
            - generic [ref=e1685]:
              - generic [ref=e1686]:
                - generic [ref=e1687]:
                  - generic [ref=e1688]: Đ
                  - paragraph [ref=e1690]: Đặng Dũng
                - generic [ref=e1691]: 2 tuần trước
              - generic [ref=e1695]:
                - paragraph [ref=e1697]: Chỉ nhánh ở tây ninh 855 đường cách mạng tháng 8 còn bán điện thoại gaming black shark 4s không ạ
                - button "Phản hồi" [ref=e1698] [cursor=pointer]
                - generic [ref=e1702]: Thu gọn phản hồi
              - generic [ref=e1709]:
                - generic [ref=e1710]:
                  - generic [ref=e1711]:
                    - paragraph [ref=e1717]: Quản trị viên
                    - generic [ref=e1718]: QTV
                  - generic [ref=e1719]: 2 tuần trước
                - generic [ref=e1723]:
                  - generic [ref=e1724]: Chào Anh Dũng!
                  - generic [ref=e1726]: Dạ rất tiếc hiện bên em chưa có sản phẩm mình quan tâm ạ
                  - generic [ref=e1729]:
                    - text: Mình tham khảo
                    - link "https://cellphones.com.vn/dien-thoai-xiaomi-17t.html" [ref=e1730] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
                  - link "https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html" [ref=e1733] [cursor=pointer]:
                    - /url: https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html
                  - generic [ref=e1734]: Mình nhớ chọn khu vực để có giá ưu đãi chính xác nhé
                  - button "Phản hồi" [ref=e1736] [cursor=pointer]
                  - generic [ref=e1740]: Xem tất cả 3 phản hồi
            - button "Xem thêm 7011 bình luận" [ref=e1745] [cursor=pointer]
    - contentinfo [ref=e1749]:
      - generic [ref=e1752]:
        - generic [ref=e1753]:
          - generic [ref=e1754]:
            - paragraph [ref=e1756]: Tổng đài hỗ trợ miễn phí
            - list [ref=e1758]:
              - listitem [ref=e1759]:
                - generic [ref=e1760]:
                  - strong [ref=e1761]: Mua hàng - bảo hành
                  - text: ":"
                  - link [ref=e1762] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1763]: "1800.2097"
                  - text: "- phím 1 (7h30 - 22h00)"
                  - strong [ref=e1764]: Hỗ trợ kỹ thuật
                  - text: ":"
                  - link [ref=e1765] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1766]: "1800.2097"
                  - text: "- phím 2 (7h30 - 22h00)"
              - listitem [ref=e1767]:
                - generic [ref=e1768]:
                  - strong [ref=e1769]: Khiếu nại
                  - text: ":"
                  - link [ref=e1770] [cursor=pointer]:
                    - /url: tel:18002063
                    - strong [ref=e1771]: "1800.2063"
                  - text: (8h00 - 21h30)
          - generic [ref=e1772]:
            - paragraph [ref=e1774]: Phương thức thanh toán
            - list [ref=e1776]:
              - listitem [ref=e1777]:
                - link "Apple Pay":
                  - /url: https://cellphones.com.vn/sforum/apple-pay-viet-nam
                  - img "Apple Pay"
              - listitem [ref=e1778]:
                - link "Vnpay":
                  - /url: https://cellphones.com.vn/sforum/vnpay-la-gi-cach-dang-ky-vnpay-thanh-toan-vnpay-chi-tiet
                  - img "Vnpay"
              - listitem [ref=e1779]:
                - link "MoMo":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-vi-momo-cellphones
                  - img "MoMo"
              - listitem [ref=e1780]:
                - link "Onepay":
                  - /url: https://cellphones.com.vn/huong-dan-mua-hang-va-thanh-toan-qua-cong-onepay
                  - img "Onepay"
              - listitem [ref=e1781]:
                - link "Kredivo":
                  - /url: https://cellphones.com.vn/uu-dai-doi-tac/kredivo
                  - img "Kredivo"
              - listitem [ref=e1782]:
                - link "Zalopay":
                  - /url: https://cellphones.com.vn/sforum/huong-dan-toan-bang-zalopay-khi-mua-hang-tren-website-cellphones
                  - img "Zalopay"
              - listitem [ref=e1783]:
                - link "Fundiin":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-cong-fundiin-tren-website-cellphones
                  - img "Fundiin"
          - generic [ref=e1784]:
            - paragraph [ref=e1785]: ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI
            - generic [ref=e1786]:
              - paragraph [ref=e1787]: Nhận ngay voucher 10%
              - paragraph [ref=e1788]: Voucher sẽ được gửi sau 24h, chỉ áp dụng cho khách hàng mới
            - generic [ref=e1789]:
              - text: Email
              - textbox "Email" [ref=e1790]:
                - /placeholder: Nhập email của bạn
            - generic [ref=e1791]:
              - text: Số điện thoại
              - textbox "Số điện thoại" [ref=e1792]:
                - /placeholder: Nhập số điện thoại của bạn
            - paragraph [ref=e1793]:
              - text: Bằng việc đăng ký nhận tin, bạn đã đọc và đồng ý với
              - link "Chính sách bảo mật của CellphoneS." [ref=e1794] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=privacy-policy
            - button "ĐĂNG KÝ NGAY" [ref=e1796] [cursor=pointer]
        - generic [ref=e1797]:
          - paragraph [ref=e1799]: Thông tin và chính sách
          - list [ref=e1801]:
            - listitem [ref=e1802]:
              - link "Mua hàng và thanh toán Online" [ref=e1803] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1804]:
              - link "Mua hàng trả góp" [ref=e1805] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tra-gop
            - listitem [ref=e1806]:
              - link "Mua hàng trả góp bằng thẻ tín dụng" [ref=e1807] [cursor=pointer]:
                - /url: https://cellphones.com.vn/huong-dan-mua-hang-tra-gop-bang-the-tin-dung-tai-cellphones
            - listitem [ref=e1808]:
              - link "Chính sách giao hàng" [ref=e1809] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1810]:
              - link "Chính sách đổi trả" [ref=e1811] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=refund-policy
            - listitem [ref=e1812]:
              - link "Tra điểm Smember" [ref=e1813] [cursor=pointer]:
                - /url: https://smember.com.vn?company_id=cellphones
            - listitem [ref=e1814]:
              - link "Xem ưu đãi Smember" [ref=e1815] [cursor=pointer]:
                - /url: https://cellphones.com.vn/uu-dai-smember
            - listitem [ref=e1816]:
              - link "Tra thông tin bảo hành" [ref=e1817] [cursor=pointer]:
                - /url: https://smember.com.vn/warranty?company_id=cellphones
            - listitem [ref=e1818]:
              - link "Tra cứu hoá đơn điện tử" [ref=e1819] [cursor=pointer]:
                - /url: https://hddt.cellphones.com.vn/
            - listitem [ref=e1820]:
              - link "Thông tin hoá đơn mua hàng" [ref=e1821] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-hoa-don-khi-mua-hang-cellphones
            - listitem [ref=e1822]:
              - link "Trung tâm bảo hành chính hãng" [ref=e1823] [cursor=pointer]:
                - /url: https://cellphones.com.vn/bao-hanh/apple
            - listitem [ref=e1824]:
              - link "Quy định về việc sao lưu dữ liệu" [ref=e1825] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-viec-sao-luu-du-lieu
            - listitem [ref=e1826]:
              - link "Chính sách khui hộp sản phẩm Apple" [ref=e1827] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-khui-hop-apple
            - listitem [ref=e1828]:
              - link "VAT Refund" [ref=e1829] [cursor=pointer]:
                - /url: https://cellphones.com.vn/vat-refund
        - generic [ref=e1830]:
          - paragraph [ref=e1832]: Dịch vụ và thông tin khác
          - generic [ref=e1833]:
            - list [ref=e1834]:
              - listitem [ref=e1835]:
                - link "Khách hàng doanh nghiệp (B2B)" [ref=e1836] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
              - listitem [ref=e1837]:
                - link "Ưu đãi thanh toán" [ref=e1838] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/danh-sach-khuyen-mai
              - listitem [ref=e1839]:
                - link "Quy chế hoạt động" [ref=e1840] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos
              - listitem [ref=e1841]:
                - link "Chính sách bảo mật thông tin cá nhân" [ref=e1842] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos?part=privacy-policy
              - listitem [ref=e1843]:
                - link "Chính sách bảo mật dữ liệu đánh giá trên Zalo mini app" [ref=e1844] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/quy-dinh-dang-tai-danh-gia-tren-zalo-mini-app
              - listitem [ref=e1845]:
                - link "Chính sách Bảo hành" [ref=e1846] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/chinh-sach-bao-hanh
              - listitem [ref=e1847]:
                - link "Liên hệ hợp tác kinh doanh" [ref=e1848] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/lien-he-hop-tac
              - listitem [ref=e1849]:
                - link "Tuyển dụng" [ref=e1850] [cursor=pointer]:
                  - /url: https://tuyendung.cellphones.com.vn/
              - listitem [ref=e1851]:
                - link "Dịch vụ bảo hành mở rộng" [ref=e1852] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/bieu-phi-bao-hanh-mo-rong
              - listitem [ref=e1853]:
                - link "YouTube Shopping Affiliate" [ref=e1854] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/youtube-shopping-affiliate
              - listitem [ref=e1855]:
                - generic [ref=e1856]:
                  - paragraph [ref=e1857]: Mua sắm dễ dàng – Ưu đãi ngập tràn cùng app CellphoneS
                  - generic [ref=e1858]:
                    - img "QR tải app" [ref=e1859]
                    - generic [ref=e1860]:
                      - link "Tải app từ Google Play" [ref=e1861] [cursor=pointer]:
                        - /url: https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember
                        - img "Tải app từ Google Play"
                      - link "Tải app từ App Store" [ref=e1862] [cursor=pointer]:
                        - /url: https://apps.apple.com/vn/app/smember/id6502395577?l=vi
                        - img "Tải app từ App Store"
            - generic [ref=e1866]:
              - paragraph [ref=e1867]: Định giá máy chuyên sâu
              - generic [ref=e1868]:
                - paragraph [ref=e1869]: Miễn phí • Chỉ 2 phút
                - button "Định giá ngay" [ref=e1870] [cursor=pointer]
        - generic [ref=e1871]:
          - paragraph [ref=e1873]: Kết nối với CellphoneS
          - generic [ref=e1874]:
            - generic [ref=e1875]:
              - link "CellphoneS Youtube Chanel":
                - /url: https://www.youtube.com/@CellphoneSOfficial
                - img "CellphoneS Youtube Chanel"
            - generic [ref=e1876]:
              - link "CellphoneS Fanpage":
                - /url: https://www.facebook.com/CellphoneSVietnam
                - img "CellphoneS Fanpage"
            - generic [ref=e1877]:
              - link "CellphoneS Instagram":
                - /url: https://www.instagram.com/cellphonesvn/
                - img "CellphoneS Instagram"
            - generic [ref=e1878]:
              - link "CellphoneS Tiktok":
                - /url: https://www.tiktok.com/@cellphones.official
                - img "CellphoneS Tiktok"
            - generic [ref=e1879]:
              - link "CellphoneS Zalo":
                - /url: https://oa.zalo.me/3894196696036261863
                - img "CellphoneS Zalo"
          - paragraph [ref=e1881]: Website thành viên
          - generic [ref=e1882]:
            - generic [ref=e1883]:
              - paragraph [ref=e1884]: Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính
              - link "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính" [ref=e1885] [cursor=pointer]:
                - /url: https://dienthoaivui.com.vn
                - img "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính"
            - generic [ref=e1886]:
              - paragraph [ref=e1887]: Trung tâm bảo hành uỷ quyền Apple
              - link "Trung tâm bảo hành uỷ quyền Apple" [ref=e1888] [cursor=pointer]:
                - /url: https://cares.vn/
                - img "Trung tâm bảo hành uỷ quyền Apple"
            - generic [ref=e1889]:
              - paragraph [ref=e1890]: Kênh thông tin giải trí công nghệ cho giới trẻ
              - link "Kênh thông tin giải trí công nghệ cho giới trẻ" [ref=e1891] [cursor=pointer]:
                - /url: https://schannel.vn/
                - img "Kênh thông tin giải trí công nghệ cho giới trẻ"
            - generic [ref=e1892]:
              - paragraph [ref=e1893]: Trang thông tin công nghệ mới nhất
              - link "Trang thông tin công nghệ mới nhất" [ref=e1894] [cursor=pointer]:
                - /url: https://cellphones.com.vn/sforum
                - img "Trang thông tin công nghệ mới nhất"
      - generic [ref=e1896]:
        - generic [ref=e1898]:
          - generic [ref=e1899]:
            - generic [ref=e1900]:
              - generic [ref=e1902]:
                - link "iPhone 18 Pro" [ref=e1903] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/iphone-18-pro.html
                - generic [ref=e1905]: "|"
              - link "iPhone 18 Pro Max" [ref=e1908] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-18-pro-max.html
            - generic [ref=e1910]:
              - generic [ref=e1912]:
                - link "iPhone Duo" [ref=e1913] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-duo.html
                - generic [ref=e1915]: "|"
              - generic [ref=e1917]:
                - link "iPhone 17" [ref=e1918] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-17.html
                - generic [ref=e1920]: "|"
              - link "iPhone 17 Pro Max" [ref=e1923] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-17-pro-max.html
            - generic [ref=e1925]:
              - generic [ref=e1927]:
                - link "iPhone 16" [ref=e1928] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-16.html
                - generic [ref=e1930]: "|"
              - generic [ref=e1932]:
                - link "iPhone cũ" [ref=e1933] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/hang-cu/iphone.html
                - generic [ref=e1935]: "|"
              - link "Macbook Neo" [ref=e1938] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/mac/macbook-neo.html
          - generic [ref=e1940]:
            - generic [ref=e1941]:
              - generic [ref=e1943]:
                - link "Điện thoại" [ref=e1944] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile.html
                - generic [ref=e1946]: "|"
              - generic [ref=e1948]:
                - link "Điện thoại iPhone" [ref=e1949] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple.html
                - generic [ref=e1951]: "|"
              - link "Xiaomi" [ref=e1954] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/xiaomi.html
            - generic [ref=e1956]:
              - generic [ref=e1958]:
                - link "Điện thoại Samsung Galaxy" [ref=e1959] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/samsung.html
                - generic [ref=e1961]: "|"
              - link "Điện thoại OPPO" [ref=e1964] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/oppo.html
            - link "Camera giám sát an ninh" [ref=e1969] [cursor=pointer]:
              - /url: https://cellphones.com.vn/phu-kien/camera/an-ninh.html
          - generic [ref=e1971]:
            - generic [ref=e1972]:
              - generic [ref=e1974]:
                - link "Laptop" [ref=e1975] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop.html
                - generic [ref=e1977]: "|"
              - generic [ref=e1979]:
                - link "Laptop Acer" [ref=e1980] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/acer.html
                - generic [ref=e1982]: "|"
              - generic [ref=e1984]:
                - link "Laptop Dell" [ref=e1985] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/dell.html
                - generic [ref=e1987]: "|"
              - link "Laptop HP" [ref=e1990] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/hp.html
            - generic [ref=e1992]:
              - generic [ref=e1994]:
                - link "Tivi" [ref=e1995] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi.html
                - generic [ref=e1997]: "|"
              - generic [ref=e1999]:
                - link "Tivi Samsung" [ref=e2000] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/samsung.html
                - generic [ref=e2002]: "|"
              - generic [ref=e2004]:
                - link "Tivi Xiaomi" [ref=e2005] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/xiaomi.html
                - generic [ref=e2007]: "|"
              - link "Tivi LG" [ref=e2010] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tivi/lg.html
            - generic [ref=e2012]:
              - generic [ref=e2014]:
                - link "Z Flip 8" [ref=e2015] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-flip-8.html
                - generic [ref=e2017]: "|"
              - generic [ref=e2019]:
                - link "Z Fold 8" [ref=e2020] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8.html
                - generic [ref=e2022]: "|"
              - generic [ref=e2024]:
                - link "Z Fold 8 Ultra" [ref=e2025] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8-ultra.html
                - generic [ref=e2027]: "|"
              - link "Build PC" [ref=e2030] [cursor=pointer]:
                - /url: https://cellphones.com.vn/may-tinh-de-ban/build-pc.html
          - generic [ref=e2032]:
            - generic [ref=e2033]:
              - generic [ref=e2035]:
                - link "Máy hút bụi" [ref=e2036] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/nha-thong-minh/may-hut-bui.html
                - generic [ref=e2038]: "|"
              - link "Máy lọc không khí" [ref=e2041] [cursor=pointer]:
                - /url: https://cellphones.com.vn/nha-thong-minh/may-loc-khong-khi.html
            - generic [ref=e2043]:
              - generic [ref=e2045]:
                - link "Airpods 5" [ref=e2046] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/apple-airpods-5.html
                - generic [ref=e2048]: "|"
              - generic [ref=e2050]:
                - link "Redmi Note 17" [ref=e2051] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/xiaomi/redmi/note-17-series.html
                - generic [ref=e2053]: "|"
              - link "Xiaomi 17T" [ref=e2056] [cursor=pointer]:
                - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
            - generic [ref=e2058]:
              - generic [ref=e2060]:
                - link "Apple Watch Series 12" [ref=e2061] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/series-12.html
                - generic [ref=e2063]: "|"
              - link "Apple Watch Ultra 4" [ref=e2066] [cursor=pointer]:
                - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/ultra-4.html
        - generic [ref=e2069]:
          - paragraph [ref=e2071]: "Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 cấp tại Sở KH & ĐT TP. HCM. Địa chỉ văn phòng: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh, Việt Nam. Điện thoại: 028.7108.9666."
          - generic [ref=e2072]:
            - link "Đã thông báo bộ công thương" [ref=e2073] [cursor=pointer]:
              - /url: https://online.gov.vn/nen-tang/eda5eb96-7aa4-4fb7-b5e6-3aefd3dd52c8
              - img "Đã thông báo bộ công thương"
            - link [ref=e2074] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&refurl=https://cellphones.com.vn/dia-chi-cua-hang
              - img "DMCA.com Protection Status" [ref=e2075]
    - generic [ref=e2079]:
      - generic [ref=e2080]:
        - img "Cookie icon" [ref=e2081]
        - text: Cookie & trải nghiệm CellphoneS
      - paragraph [ref=e2082]: Cookies được sử dụng nhằm ghi nhận các thiết lập cần thiết để website hoạt động ổn định và hỗ trợ trải nghiệm mua sắm thuận tiện hơn.
      - generic [ref=e2083]:
        - generic [ref=e2084]: Danh sách Cookies
        - paragraph [ref=e2085]: Việc từ chối một số loại cookie sẽ có thể ảnh hưởng đến hoạt động của một số chức năng trên website
      - generic [ref=e2086]:
        - generic [ref=e2087]:
          - generic [ref=e2088]: Ghi nhớ cài đặt và tùy chọn cá nhân
          - generic [ref=e2090] [cursor=pointer]
        - generic [ref=e2092]:
          - generic [ref=e2093]: Nâng cao chất lượng dịch vụ và cá nhân hóa trải nghiệm
          - generic [ref=e2095] [cursor=pointer]
        - generic [ref=e2097]:
          - generic [ref=e2098]: Cung cấp thông tin sản phẩm, dịch vụ, khuyến mại và quảng cáo phù hợp với sở thích của bạn
          - generic [ref=e2100] [cursor=pointer]
      - paragraph [ref=e2102]:
        - text: Tìm hiểu thêm tại
        - link "Chính sách thu thập và xử lý dữ liệu cá nhân" [ref=e2103] [cursor=pointer]:
          - /url: /tos?part=privacy-policy
        - text: .
      - generic [ref=e2104]:
        - button "Từ chối" [ref=e2105]
        - button "Xác nhận tất cả" [ref=e2106]
  - status
```

# Test source

```ts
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
> 136 |     expect(missing).toEqual([]);
      |                     ^ Error: expect(received).toEqual(expected) // deep equality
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
```