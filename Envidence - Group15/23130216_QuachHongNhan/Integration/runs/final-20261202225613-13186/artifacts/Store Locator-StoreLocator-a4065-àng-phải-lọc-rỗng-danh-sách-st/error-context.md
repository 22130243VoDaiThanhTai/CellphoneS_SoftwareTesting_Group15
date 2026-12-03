# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Store Locator/StoreLocator.spec.cjs >> Store Locator — Hệ thống cửa hàng CellphoneS >> ST-014: nhập từ khóa không tồn tại vào ô tìm kiếm cửa hàng phải lọc rỗng danh sách
- Location: Store Locator/StoreLocator.spec.cjs:165:3

# Error details

```
Error: expect(received).toBeLessThan(expected)

Expected: < 51
Received:   51
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
              - generic [ref=e162]:
                - textbox "Nhập vị trí để tìm cửa hàng gần nhất" [active] [ref=e163]: zzzzqqq999
                - button [ref=e164]
              - generic [ref=e167]:
                - combobox [ref=e168] [cursor=pointer]:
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
                - combobox [ref=e169] [cursor=pointer]:
                  - option "Chọn quận/huyện" [disabled] [selected]
                  - option "Quận 1"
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
          - generic [ref=e170]:
            - generic [ref=e171]:
              - generic [ref=e172]:
                - text: Có
                - strong [ref=e173]: "51"
                - text: cửa hàng khu vực Hồ Chí Minh
              - generic [ref=e174] [cursor=pointer]:
                - paragraph [ref=e175]: CellphoneS 218-220 Trần Quang Khải, P. Tân Định, Q.1, TP. HCM
                - generic [ref=e176]:
                  - img "info" [ref=e177]
                  - strong [ref=e180]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e181]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e186]: "02871000218"
                - generic [ref=e191]:
                  - link "Gọi điện |" [ref=e192]:
                    - /url: tel:02871000218
                  - link "Chat Zalo |" [ref=e197]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e199]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 220 Trần Quang Khải, Tân Định, Quận 1,
                    - img "marker-google-logo" [ref=e200]
                    - text: Xem đường đi
              - generic [ref=e201] [cursor=pointer]:
                - paragraph [ref=e202]: CellphoneS 55B Trần Quang Khải, P. Tân Định, Q. 1, TP. HCM
                - generic [ref=e203]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e208]: "02871083355"
                - generic [ref=e213]:
                  - link "Gọi điện |" [ref=e214]:
                    - /url: tel:02871083355
                  - link "Chat Zalo |" [ref=e219]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e221]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 55B Trần Quang Khải, P, Quận 1,
                    - img "marker-google-logo" [ref=e222]
                    - text: Xem đường đi
              - generic [ref=e223] [cursor=pointer]:
                - paragraph [ref=e224]: CellphoneS 114 Phan Đăng Lưu, P. 3, Q. Phú Nhuận, TP. HCM
                - generic [ref=e225]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e230]: "02871097020"
                - generic [ref=e235]:
                  - link "Gọi điện |" [ref=e236]:
                    - /url: tel:02871097020
                  - link "Chat Zalo |" [ref=e241]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e243]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng điện thoại, laptop, phụ kiện | CellphoneS Phú Nhuận - Phan Đăng Lưu, 114 Phan Đăng Lưu, Phường 3, Phú Nhuận,
                    - img "marker-google-logo" [ref=e244]
                    - text: Xem đường đi
              - generic [ref=e245] [cursor=pointer]:
                - paragraph [ref=e246]: CellphoneS 157-159 Nguyễn Thị Minh Khai, P. Phạm Ngũ Lão, Q. 1, TP. HCM
                - generic [ref=e247]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e252]: "02871066159"
                - generic [ref=e257]:
                  - link "Gọi điện |" [ref=e258]:
                    - /url: tel:02871066159
                  - link "Chat Zalo |" [ref=e263]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e265]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 157 - 159, Đ. Nguyễn Thị Minh Khai, Phường Phạm Ngũ Lão, Quận 1, Hồ Chí Minh 7000
                    - img "marker-google-logo" [ref=e266]
                    - text: Xem đường đi
              - generic [ref=e267] [cursor=pointer]:
                - paragraph [ref=e268]: CellphoneS 134 Nguyễn Thái Học, P. Phạm Ngũ Lão, Q.1, TP HCM
                - generic [ref=e269]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e274]: "02871000132"
                - generic [ref=e279]:
                  - link "Gọi điện |" [ref=e280]:
                    - /url: tel:02871000132
                  - link "Chat Zalo |" [ref=e285]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e287]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng điện thoại CellphoneS - Nguyễn Thái Học, 134 Nguyễn Thái Học, Phường Phạm Ngũ Lão, Quận 1,
                    - img "marker-google-logo" [ref=e288]
                    - text: Xem đường đi
              - generic [ref=e289] [cursor=pointer]:
                - paragraph [ref=e290]: CellphoneS 377-379 Điện Biên Phủ, P. 25, Q. Bình Thạnh, TP. HCM
                - generic [ref=e291]:
                  - img "info" [ref=e292]
                  - strong [ref=e295]: TRUNG TÂM LAPTOP - PC - GIA DỤNG
                - generic [ref=e296]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e301]: "02871077377"
                - generic [ref=e306]:
                  - link "Gọi điện |" [ref=e307]:
                    - /url: tel:02871077377
                  - link "Chat Zalo |" [ref=e312]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e314]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 377 Điện Biên Phủ, Phường 25, Bình Thạnh,
                    - img "marker-google-logo" [ref=e315]
                    - text: Xem đường đi
              - generic [ref=e316] [cursor=pointer]:
                - paragraph [ref=e317]: CellphoneS Số 296 đường 3 tháng 2, Phường Hòa Hưng, Thành phố Hồ Chí Minh, Việt Nam
                - generic [ref=e318]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e323]: "02871066288"
                - generic [ref=e328]:
                  - link "Gọi điện |" [ref=e329]:
                    - /url: tel:02871066288
                  - link "Chat Zalo |" [ref=e334]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e336]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=296 3 Tháng 2, Hòa Hưng, Hồ Chí Minh 70000, Vietn
                    - img "marker-google-logo" [ref=e337]
                    - text: Xem đường đi
              - generic [ref=e338] [cursor=pointer]:
                - paragraph [ref=e339]: CellphoneS 567 Lê Quang Định, P.1, Q. Gò Vấp, TP. HCM
                - generic [ref=e340]:
                  - img "info" [ref=e341]
                  - strong [ref=e344]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e345]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e350]: "02871000567"
                - generic [ref=e355]:
                  - link "Gọi điện |" [ref=e356]:
                    - /url: tel:02871000567
                  - link "Chat Zalo |" [ref=e361]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e363]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 567 Lê Quang Định, Phường 1, Gò Vấp,
                    - img "marker-google-logo" [ref=e364]
                    - text: Xem đường đi
              - generic [ref=e365] [cursor=pointer]:
                - paragraph [ref=e366]: CellphoneS 190B Hoàng Văn Thụ, P4, Q. Tân Bình, TP. HCM
                - generic [ref=e367]:
                  - img "info" [ref=e368]
                  - strong [ref=e371]: TRUNG TÂM LAPTOP - PC - GIA DỤNG
                - generic [ref=e372]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e377]: "02871000190"
                - generic [ref=e382]:
                  - link "Gọi điện |" [ref=e383]:
                    - /url: tel:02871000190
                  - link "Chat Zalo |" [ref=e388]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e390]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Trung tâm Laptop, Smart Home giá rẻ | CellphoneS Hoàng Văn Thụ - Tân Bình, 190B Hoàng Văn Thụ, Phường 4, Tân Bình,
                    - img "marker-google-logo" [ref=e391]
                    - text: Xem đường đi
              - generic [ref=e392] [cursor=pointer]:
                - paragraph [ref=e393]: CellphoneS 536 Xô Viết Nghệ Tĩnh, P. 25, Q. Bình Thạnh, TP. HCM
                - generic [ref=e394]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e399]: "02871065536"
                - generic [ref=e404]:
                  - link "Gọi điện |" [ref=e405]:
                    - /url: tel:02871065536
                  - link "Chat Zalo |" [ref=e410]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e412]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 536 Xô Viết Nghệ Tĩnh, Phường 25, Q. Bình Thạnh,
                    - img "marker-google-logo" [ref=e413]
                    - text: Xem đường đi
              - generic [ref=e414] [cursor=pointer]:
                - paragraph [ref=e415]: CellphoneS 347 Nguyễn Tri Phương, Phường 5, Quận 10, TP. HCM
                - generic [ref=e416]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e421]: "02871000347"
                - generic [ref=e426]:
                  - link "Gọi điện |" [ref=e427]:
                    - /url: tel:02871000347
                  - link "Chat Zalo |" [ref=e432]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e434]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 347 Nguyễn Tri Phương, Phường 5, Quận 10,
                    - img "marker-google-logo" [ref=e435]
                    - text: Xem đường đi
              - generic [ref=e436] [cursor=pointer]:
                - paragraph [ref=e437]: CellphoneS 785 Trần Hưng Đạo, P.1, Q.5, TP. HCM
                - generic [ref=e438]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e443]: "02871011785"
                - generic [ref=e448]:
                  - link "Gọi điện |" [ref=e449]:
                    - /url: tel:02871011785
                  - link [ref=e454]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 785 Đ. Trần Hưng Đạo, Phường 1, Quận 5, Hồ Chí Minh 007
                    - img "marker-google-logo" [ref=e455]
                    - text: Xem đường đi
              - generic [ref=e456] [cursor=pointer]:
                - paragraph [ref=e457]: CellphoneS 177 Khánh Hội, P. 3, Q. 4, TP. HCM
                - generic [ref=e458]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e463]: "02871067171"
                - generic [ref=e468]:
                  - link "Gọi điện |" [ref=e469]:
                    - /url: tel:02871067171
                  - link "Chat Zalo |" [ref=e474]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e476]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 177 Khánh Hội, Phường 3, Quận 4,
                    - img "marker-google-logo" [ref=e477]
                    - text: Xem đường đi
              - generic [ref=e478] [cursor=pointer]:
                - paragraph [ref=e479]: CellphoneS 59 Quang Trung, P. 10, Q. Gò Vấp, TP. HCM
                - generic [ref=e480]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e485]: "02871088059"
                - generic [ref=e490]:
                  - link "Gọi điện |" [ref=e491]:
                    - /url: tel:02871088059
                  - link "Chat Zalo |" [ref=e496]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e498]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphone S, 59 Quang Trung, Phường 10, Gò Vấp,
                    - img "marker-google-logo" [ref=e499]
                    - text: Xem đường đi
              - generic [ref=e500] [cursor=pointer]:
                - paragraph [ref=e501]: CellphoneS 457B Lê Đại Hành, P.11, Q.11, TP. HCM
                - generic [ref=e502]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e507]: "02871000457"
                - generic [ref=e512]:
                  - link "Gọi điện |" [ref=e513]:
                    - /url: tel:02871000457
                  - link "Chat Zalo |" [ref=e518]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e520]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 457B Đ. Lê Đại Hành, Phường 11, Quận 11,
                    - img "marker-google-logo" [ref=e521]
                    - text: Xem đường đi
              - generic [ref=e522] [cursor=pointer]:
                - paragraph [ref=e523]: CellphoneS 139 Trần Não, P. Bình An, Q.2, TP. HCM
                - generic [ref=e524]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e529]: "02871000139"
                - generic [ref=e534]:
                  - link "Gọi điện |" [ref=e535]:
                    - /url: tel:02871000139
                  - link "Chat Zalo |" [ref=e540]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e542]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 139 Đ. Trần Não, P. Bình An, Quận 2,
                    - img "marker-google-logo" [ref=e543]
                    - text: Xem đường đi
              - generic [ref=e544] [cursor=pointer]:
                - paragraph [ref=e545]: CellphoneS 672-674 Âu Cơ, P. 14, Q. Tân Bình, TP. HCM
                - generic [ref=e546]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e551]: "02871088672"
                - generic [ref=e556]:
                  - link "Gọi điện |" [ref=e557]:
                    - /url: tel:02871088672
                  - link "Chat Zalo |" [ref=e562]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e564]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 674 Đ. Âu Cơ, Phường 14, Tân Bình,
                    - img "marker-google-logo" [ref=e565]
                    - text: Xem đường đi
              - generic [ref=e566] [cursor=pointer]:
                - paragraph [ref=e567]: CellphoneS 359 Cộng Hòa, P.13, Q. Tân Bình, TP. HCM
                - generic [ref=e568]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e573]: "02871015359"
                - generic [ref=e578]:
                  - link "Gọi điện |" [ref=e579]:
                    - /url: tel:02871015359
                  - link "Chat Zalo |" [ref=e584]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e586]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 359 Đ. Cộng Hòa, Phường 13, Tân Bình,
                    - img "marker-google-logo" [ref=e587]
                    - text: Xem đường đi
              - generic [ref=e588] [cursor=pointer]:
                - paragraph [ref=e589]: CellphoneS 525 Quang Trung, P.10, Q. Gò Vấp, TP. HCM
                - generic [ref=e590]:
                  - img "info" [ref=e591]
                  - strong [ref=e594]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e596]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e601]: "02871000525"
                - generic [ref=e606]:
                  - link "Gọi điện |" [ref=e607]:
                    - /url: tel:02871000525
                  - link "Chat Zalo |" [ref=e612]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e614]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 525A Quang Trung, Phường 10, Gò Vấp,
                    - img "marker-google-logo" [ref=e615]
                    - text: Xem đường đi
              - generic [ref=e616] [cursor=pointer]:
                - paragraph [ref=e617]: CellphoneS 272 Nguyễn Oanh, P.17, Q. Gò Vấp, TP. HCM
                - generic [ref=e618]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e623]: "02871000272"
                - generic [ref=e628]:
                  - link "Gọi điện |" [ref=e629]:
                    - /url: tel:02871000272
                  - link "Chat Zalo |" [ref=e634]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e636]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 272-274, 278 Nguyễn Oanh, Phường 17, Gò Vấp,
                    - img "marker-google-logo" [ref=e637]
                    - text: Xem đường đi
              - generic [ref=e638] [cursor=pointer]:
                - paragraph [ref=e639]: CellphoneS 579 Dương Bá Trạc, P.1, Q.8, TP. HCM
                - generic [ref=e640]:
                  - img "info" [ref=e641]
                  - strong [ref=e644]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e645]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e650]: "02871001579"
                - generic [ref=e655]:
                  - link "Gọi điện |" [ref=e656]:
                    - /url: tel:02871001579
                  - link "Chat Zalo |" [ref=e661]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e663]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 579 D. Bá Trạc, Phường 1, Quận 8,
                    - img "marker-google-logo" [ref=e664]
                    - text: Xem đường đi
              - generic [ref=e665] [cursor=pointer]:
                - paragraph [ref=e666]: CellphoneS 956 Âu Cơ, P.14, Q. Tân Bình, TP. HCM
                - generic [ref=e667]:
                  - img "info" [ref=e668]
                  - strong [ref=e671]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e673]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e678]: "02871000956"
                - generic [ref=e683]:
                  - link "Gọi điện |" [ref=e684]:
                    - /url: tel:02871000956
                  - link "Chat Zalo |" [ref=e689]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e691]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Trung tâm Laptop, Smart Home giá rẻ, 956 Đ. Âu Cơ, Phường 14, Tân Bình,
                    - img "marker-google-logo" [ref=e692]
                    - text: Xem đường đi
              - generic [ref=e693] [cursor=pointer]:
                - paragraph [ref=e694]: CellphoneS 435 Nguyễn Thị Thập, P. Tân Phong, Q.7, TP. HCM
                - generic [ref=e695]:
                  - img "info" [ref=e696]
                  - strong [ref=e699]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e700]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e705]: "02871000435"
                - generic [ref=e710]:
                  - link "Gọi điện |" [ref=e711]:
                    - /url: tel:02871000435
                  - link "Chat Zalo |" [ref=e716]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e718]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Trung tâm Laptop, Smart Home chính hãng, giá tốt, 435 Nguyễn Thị Thập, Tân Phong, Quận 7,
                    - img "marker-google-logo" [ref=e719]
                    - text: Xem đường đi
              - generic [ref=e720] [cursor=pointer]:
                - paragraph [ref=e721]: CellphoneS C3/1A Phạm Hùng, X. Bình Hưng, H. Bình Chánh, TP. HCM
                - generic [ref=e722]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e727]: "02871000312"
                - generic [ref=e732]:
                  - link "Gọi điện |" [ref=e733]:
                    - /url: tel:02871000312
                  - link "Chat Zalo |" [ref=e738]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e740]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, Hẻm C3 Phạm Hùng, Bình Hưng, Bình Chánh,
                    - img "marker-google-logo" [ref=e741]
                    - text: Xem đường đi
              - generic [ref=e742] [cursor=pointer]:
                - paragraph [ref=e743]: CellphoneS 248 Nguyễn Thị Thập, P. Tân Quy, Q.7, TP. HCM
                - generic [ref=e744]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e749]: "02871088248"
                - generic [ref=e754]:
                  - link "Gọi điện |" [ref=e755]:
                    - /url: tel:02871088248
                  - link "Chat Zalo |" [ref=e760]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e762]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 248 Nguyễn Thị Thập, P, Quận 7,
                    - img "marker-google-logo" [ref=e763]
                    - text: Xem đường đi
              - generic [ref=e764] [cursor=pointer]:
                - paragraph [ref=e765]: CellphoneS 161 Nguyễn Sơn, P. Phú Thạnh, Q. Tân Phú, TP. HCM
                - generic [ref=e766]: 8h00 - 21h30 (tất cả các ngày trong tuần)
                - generic [ref=e771]: "02871016161"
                - generic [ref=e776]:
                  - link "Gọi điện |" [ref=e777]:
                    - /url: tel:02871016161
                  - link "Chat Zalo |" [ref=e782]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e784]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 161 Nguyễn Sơn, Phú Thạnh, Tân Phú,
                    - img "marker-google-logo" [ref=e785]
                    - text: Xem đường đi
              - generic [ref=e786] [cursor=pointer]:
                - paragraph [ref=e787]: CellphoneS 571 Huỳnh Tấn Phát, P. Tân Thuận Đông, Q.7, TP. HCM
                - generic [ref=e788]:
                  - img "info" [ref=e789]
                  - strong [ref=e792]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e794]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e799]: "02871000571"
                - generic [ref=e804]:
                  - link "Gọi điện |" [ref=e805]:
                    - /url: tel:02871000571
                  - link "Chat Zalo |" [ref=e810]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e812]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS Huỳnh Tấn Phát, 571 Huỳnh Tấn Phát, Tân Thuận Đông, Quận 7,
                    - img "marker-google-logo" [ref=e813]
                    - text: Xem đường đi
              - generic [ref=e814] [cursor=pointer]:
                - paragraph [ref=e815]: CellphoneS 458 - 460 Hậu Giang, P.12, Q.6, TP. HCM
                - generic [ref=e816]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e821]: "02871000460"
                - generic [ref=e826]:
                  - link "Gọi điện |" [ref=e827]:
                    - /url: tel:02871000460
                  - link "Chat Zalo |" [ref=e832]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e834]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng điện thoại, laptop, phụ kiện | CellphoneS 458 Hậu Giang, 460 Đường Hậu Giang, Phường 12, Quận 6,
                    - img "marker-google-logo" [ref=e835]
                    - text: Xem đường đi
              - generic [ref=e836] [cursor=pointer]:
                - paragraph [ref=e837]: CellphoneS 190 Nguyễn Thị Định, khu phố 2, P. An Phú, Q.2, TP. HCM
                - generic [ref=e838]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e843]: "02871010190"
                - generic [ref=e848]:
                  - link "Gọi điện |" [ref=e849]:
                    - /url: tel:02871010190
                  - link "Chat Zalo |" [ref=e854]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e856]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 190 Nguyễn Thị Định, An Phú, Quận 2,
                    - img "marker-google-logo" [ref=e857]
                    - text: Xem đường đi
              - generic [ref=e858] [cursor=pointer]:
                - paragraph [ref=e859]: CellphoneS 449 - 451 Tân Kỳ Tân Quý, P. Tân Quý, Q. Tân Phú, TP. HCM
                - generic [ref=e860]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e865]: "02871000449"
                - generic [ref=e870]:
                  - link "Gọi điện |" [ref=e871]:
                    - /url: tel:02871000449
                  - link "Chat Zalo |" [ref=e876]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e878]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphone S, 449-451 Tân Kỳ Tân Quý, Tân Quý, Tân Phú,
                    - img "marker-google-logo" [ref=e879]
                    - text: Xem đường đi
              - generic [ref=e880] [cursor=pointer]:
                - paragraph [ref=e881]: CellphoneS 386 Hương Lộ 2, P. Bình Trị Đông, Q. Bình Tân (Ngã Tư Bốn Xã), TP. HCM
                - generic [ref=e882]: 8h00 - 21h30 (tất cả các ngày trong tuần)
                - generic [ref=e887]: "02871087386"
                - generic [ref=e892]:
                  - link "Gọi điện |" [ref=e893]:
                    - /url: tel:02871087386
                  - link "Chat Zalo |" [ref=e898]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e900]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 386 Hương Lộ 2 (Ngã Tư Bốn Xã, P, Bình Tân,
                    - img "marker-google-logo" [ref=e901]
                    - text: Xem đường đi
              - generic [ref=e902] [cursor=pointer]:
                - paragraph [ref=e903]: CellphoneS 17 Phan Văn Hớn, P. Tân Thới Nhất, Q.12, TP. HCM
                - generic [ref=e904]:
                  - img "info" [ref=e905]
                  - strong [ref=e908]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e909]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e914]: "02871012017"
                - generic [ref=e919]:
                  - link "Gọi điện |" [ref=e920]:
                    - /url: tel:02871012017
                  - link "Chat Zalo |" [ref=e925]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e927]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 17 Phan Văn Hớn, Tân Thới Nhất, Quận 12,
                    - img "marker-google-logo" [ref=e928]
                    - text: Xem đường đi
              - generic [ref=e929] [cursor=pointer]:
                - paragraph [ref=e930]: CellphoneS 472 - 474 Lê Trọng Tấn, P. Tây Thạnh, Q. Tân Phú, TP. HCM
                - generic [ref=e931]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e936]: "02871000472"
                - generic [ref=e941]:
                  - link "Gọi điện |" [ref=e942]:
                    - /url: tel:02871000472
                  - link "Chat Zalo |" [ref=e947]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e949]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 474 đường Lê Trọng Tấn, Sơn Kỳ, Tân Phú,
                    - img "marker-google-logo" [ref=e950]
                    - text: Xem đường đi
              - generic [ref=e951] [cursor=pointer]:
                - paragraph [ref=e952]: CellphoneS 632A Kha Vạn Cân, P. Linh Đông, TP. Thủ Đức, TP. HCM
                - generic [ref=e953]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e958]: "02871000632"
                - generic [ref=e963]:
                  - link "Gọi điện |" [ref=e964]:
                    - /url: tel:02871000632
                  - link "Chat Zalo |" [ref=e969]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e971]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 632A Đ. Kha Vạn Cân, P, Thủ Đức,
                    - img "marker-google-logo" [ref=e972]
                    - text: Xem đường đi
              - generic [ref=e973] [cursor=pointer]:
                - paragraph [ref=e974]: CellphoneS 1075B Hậu Giang, P. 11, Q. 6, TP. HCM
                - generic [ref=e975]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e980]: "02871088075"
                - generic [ref=e985]:
                  - link "Gọi điện |" [ref=e986]:
                    - /url: tel:02871088075
                  - link "Chat Zalo |" [ref=e991]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e993]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 1075B Đường Hậu Giang, Phường 11, Quận 6,
                    - img "marker-google-logo" [ref=e994]
                    - text: Xem đường đi
              - generic [ref=e995] [cursor=pointer]:
                - paragraph [ref=e996]: CellphoneS 241-243, Đỗ Xuân Hợp, P. Phước Long B, Q.9, TP. HCM
                - generic [ref=e997]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1002]: "02871088241"
                - generic [ref=e1007]:
                  - link "Gọi điện |" [ref=e1008]:
                    - /url: tel:02871088241
                  - link "Chat Zalo |" [ref=e1013]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1015]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại chính hãng giá tốt, 241-243 Đ Đỗ Xuân Hợp, Phước Long B, Quận 9,
                    - img "marker-google-logo" [ref=e1016]
                    - text: Xem đường đi
              - generic [ref=e1017] [cursor=pointer]:
                - paragraph [ref=e1018]: CellphoneS 888 Tỉnh Lộ 10, P. Bình Trị Đông A, Q. Bình Tân, TP. HCM
                - generic [ref=e1019]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1024]: "02871068880"
                - generic [ref=e1029]:
                  - link "Gọi điện |" [ref=e1030]:
                    - /url: tel:02871068880
                  - link "Chat Zalo |" [ref=e1035]:
                    - /url: https://oa.zalo.me/1789543726746345449
                  - link [ref=e1037]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 888 TL10, Bình Trị Đông A, Bình Tân, Hồ Chí Minh 7000
                    - img "marker-google-logo" [ref=e1038]
                    - text: Xem đường đi
              - generic [ref=e1039] [cursor=pointer]:
                - paragraph [ref=e1040]: CellphoneS Số 71 Tô Ngọc Vân, Khu phố 4, Phường Linh Tây, Quận Thủ Đức, Thành phố Hồ Chí Minh
                - generic [ref=e1041]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1046]: "02871245071"
                - generic [ref=e1051]:
                  - link "Gọi điện |" [ref=e1052]:
                    - /url: tel:02871245071
                  - link "Chat Zalo |" [ref=e1057]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1059]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 71 Đ. Tô Ngọc Vân, Linh Xuân, Hồ Chí Minh 71309, Vietn
                    - img "marker-google-logo" [ref=e1060]
                    - text: Xem đường đi
              - generic [ref=e1061] [cursor=pointer]:
                - paragraph [ref=e1062]: CellphoneS 18 Võ Văn Ngân, P. Trường Thọ, Q. Thủ Đức, TP. HCM
                - generic [ref=e1063]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1068]: "02871097939"
                - generic [ref=e1073]:
                  - link "Gọi điện |" [ref=e1074]:
                    - /url: tel:02871097939
                  - link "Chat Zalo |" [ref=e1079]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1081]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 18 Đ. Võ Văn Ngân, Linh Chiểu, Thủ Đức,
                    - img "marker-google-logo" [ref=e1082]
                    - text: Xem đường đi
              - generic [ref=e1083] [cursor=pointer]:
                - paragraph [ref=e1084]: CellphoneS 1A Nguyễn Ảnh Thủ, khu phố 1, P. Hiệp Thành, Q.12, TP. HCM
                - generic [ref=e1085]:
                  - img "info" [ref=e1086]
                  - strong [ref=e1089]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e1090]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1095]: "02871088001"
                - generic [ref=e1100]:
                  - link "Gọi điện |" [ref=e1101]:
                    - /url: tel:02871088001
                  - link "Chat Zalo |" [ref=e1106]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1108]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Trung tâm Laptop, Smart Home giá rẻ, 1K Nguyễn Ảnh Thủ, Hiệp
                    - img "marker-google-logo" [ref=e1109]
                    - text: Xem đường đi
              - generic [ref=e1110] [cursor=pointer]:
                - paragraph [ref=e1111]: CellphoneS 127 Nguyễn Thị Tú, P. Bình Hưng Hoà B, Q. Bình Tân, TP. HCM
                - generic [ref=e1112]:
                  - img "info" [ref=e1113]
                  - strong [ref=e1116]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e1118]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1123]: "02871000229"
                - generic [ref=e1128]:
                  - link "Gọi điện |" [ref=e1129]:
                    - /url: tel:02871000229
                  - link "Chat Zalo |" [ref=e1134]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1136]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 127 Nguyễn Thị Tú, Bình Hưng Hoà B, Bình Tân,
                    - img "marker-google-logo" [ref=e1137]
                    - text: Xem đường đi
              - generic [ref=e1138] [cursor=pointer]:
                - paragraph [ref=e1139]: CellphoneS 943 Kha Vạn Cân, P. Linh Trung, Thủ Đức, TP. HCM
                - generic [ref=e1140]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1145]: "02871000943"
                - generic [ref=e1150]:
                  - link "Gọi điện |" [ref=e1151]:
                    - /url: tel:02871000943
                  - link "Chat Zalo |" [ref=e1156]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1158]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS 943 Kha Vạn Cân | Cửa hàng điện thoại, máy tính, laptop, phụ kiện giá rẻ, 943 Đ. Kha Vạn Cân, Linh Chiểu, Thủ Đức,
                    - img "marker-google-logo" [ref=e1159]
                    - text: Xem đường đi
              - generic [ref=e1160] [cursor=pointer]:
                - paragraph [ref=e1161]: CellphoneS 93/8C Nguyễn Ảnh Thủ, P. Trung Mỹ Tây, Q.12, TP. HCM
                - generic [ref=e1162]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1167]: "02871000093"
                - generic [ref=e1172]:
                  - link "Gọi điện |" [ref=e1173]:
                    - /url: tel:02871000093
                  - link "Chat Zalo |" [ref=e1178]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1180]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 93/8C Nguyễn Ảnh Thủ, P, Quận 12,
                    - img "marker-google-logo" [ref=e1181]
                    - text: Xem đường đi
              - generic [ref=e1182] [cursor=pointer]:
                - paragraph [ref=e1183]: CellphoneS 1716/1 Huỳnh Tấn Phát, thị trấn Nhà Bè, Huyện Nhà Bè, TP. HCM
                - generic [ref=e1184]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1189]: "02871061716"
                - generic [ref=e1194]:
                  - link "Gọi điện |" [ref=e1195]:
                    - /url: tel:02871061716
                  - link "Chat Zalo |" [ref=e1200]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1202]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS 1716/1 Huỳnh Tấn Phát, 1716/1, Huỳnh Tấn Phát, Khu phố 5, Nhà Bè,
                    - img "marker-google-logo" [ref=e1203]
                    - text: Xem đường đi
              - generic [ref=e1204] [cursor=pointer]:
                - paragraph [ref=e1205]: CellphoneS 125 Lê Văn Việt, P. Hiệp Phú, Q. 9, TP. HCM
                - generic [ref=e1206]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1211]: "02871061125"
                - generic [ref=e1216]:
                  - link "Gọi điện |" [ref=e1217]:
                    - /url: tel:02871061125
                  - link "Chat Zalo |" [ref=e1222]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1224]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 123-125 Đ. Lê Văn Việt, P, Quận 9,
                    - img "marker-google-logo" [ref=e1225]
                    - text: Xem đường đi
              - generic [ref=e1226] [cursor=pointer]:
                - paragraph [ref=e1227]: CellphoneS Kho tổng Hồ Chí Minh
                - link [ref=e1229]:
                  - /url: ""
                  - img "marker-google-logo" [ref=e1230]
                  - text: Xem đường đi
              - generic [ref=e1231] [cursor=pointer]:
                - paragraph [ref=e1232]: CellphoneS 20/7E Ấp Tiền Lân, Xã Bà Điểm, Huyện Hóc Môn, TP. Hồ Chí Minh
                - generic [ref=e1233]: Dự kiến mở bán (11/12)
                - generic [ref=e1238]: "02871081207"
                - generic [ref=e1243]:
                  - link "Gọi điện |" [ref=e1244]:
                    - /url: tel:02871081207
                  - link "Chat Zalo |" [ref=e1249]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1251]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 20/7E Ấp Tiền Lân, Hóc Môn, Hồ Chí Minh 71706, Vietn
                    - img "marker-google-logo" [ref=e1252]
                    - text: Xem đường đi
              - generic [ref=e1253] [cursor=pointer]:
                - paragraph [ref=e1254]: CellphoneS 241 Lê Văn Việt, P. Hiệp Phú, Q.9, TP. HCM
                - generic [ref=e1255]:
                  - img "info" [ref=e1256]
                  - strong [ref=e1259]: TRUNG TÂM LAPTOP - GIA DỤNG
                - generic [ref=e1261]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1266]: "02871000241"
                - generic [ref=e1271]:
                  - link "Gọi điện |" [ref=e1272]:
                    - /url: tel:02871000241
                  - link "Chat Zalo |" [ref=e1277]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1279]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cửa hàng Laptop, Smart Home | CellphoneS - 241 Lê Văn Việt, 241 Đ. Lê Văn Việt, Hiệp Phú, Quận 9,
                    - img "marker-google-logo" [ref=e1280]
                    - text: Xem đường đi
              - generic [ref=e1281] [cursor=pointer]:
                - paragraph [ref=e1282]: CellphoneS 4/39 Quang Trung, Thới Tam Thôn, H. Hóc Môn, TP. HCM
                - generic [ref=e1283]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1288]: "02871088439"
                - generic [ref=e1293]:
                  - link "Gọi điện |" [ref=e1294]:
                    - /url: tel:02871088439
                  - link "Chat Zalo |" [ref=e1299]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1301]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone S, 39A Đ. Quang Trung, Thới Tam Thôn, H. Hóc Môn,
                    - img "marker-google-logo" [ref=e1302]
                    - text: Xem đường đi
              - generic [ref=e1303] [cursor=pointer]:
                - paragraph [ref=e1304]: CellphoneS 58 Tỉnh Lộ 8, Ấp 1, Xã Tân Thạnh Tây, Huyện Củ Chi, TP. HCM
                - generic [ref=e1305]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1310]: "02871200058"
                - generic [ref=e1315]:
                  - link "Gọi điện |" [ref=e1316]:
                    - /url: tel:02871200058
                  - link "Chat Zalo |" [ref=e1321]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1323]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS, 58 TL8, Ấp 1, Củ Chi, Hồ Chí Minh 700
                    - img "marker-google-logo" [ref=e1324]
                    - text: Xem đường đi
              - generic [ref=e1325] [cursor=pointer]:
                - paragraph [ref=e1326]: CellphoneS 193 Tỉnh Lộ 8, Khu phố 3, Thị trấn Củ Chi, H. Củ Chi, TP. HCM
                - generic [ref=e1327]: 8h00 - 22h00 (tất cả các ngày trong tuần)
                - generic [ref=e1332]: "02871000193"
                - generic [ref=e1337]:
                  - link "Gọi điện |" [ref=e1338]:
                    - /url: tel:02871000193
                  - link "Chat Zalo |" [ref=e1343]:
                    - /url: https://oa.zalo.me/3894196696036261863
                  - link [ref=e1345]:
                    - /url: https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS - Cửa hàng điện thoại, laptop máy tính, phụ kiện chính hãng giá tốt, 193 TL8, Khu phố 3, Củ Chi,
                    - img "marker-google-logo" [ref=e1346]
                    - text: Xem đường đi
              - generic [ref=e1347] [cursor=pointer]: Hiển thị thông tin tất cả cửa hàng
            - generic [ref=e1349] [cursor=pointer]:
              - generic [ref=e1350]:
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
              - link "Map4D Logo" [ref=e1374]:
                - /url: https://www.map4d.vn/
        - generic [ref=e1376]:
          - heading "Dạo online cửa hàng CellphoneS" [level=3] [ref=e1377]
          - generic [ref=e1379]:
            - generic [ref=e1380]:
              - img "Hình ảnh cửa hàng CellphoneS ảnh 1" [ref=e1383]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 2" [ref=e1386]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 3" [ref=e1389]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 4" [ref=e1392]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 5" [ref=e1395]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 7" [ref=e1398]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 9" [ref=e1401]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 10" [ref=e1404]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 11" [ref=e1407]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 12" [ref=e1410]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 13" [ref=e1413]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 15" [ref=e1416]
              - img "Hình ảnh cửa hàng CellphoneS ảnh 16" [ref=e1419]
            - generic [ref=e1420]:
              - button "Go to slide 1" [ref=e1421] [cursor=pointer]
              - button "Go to slide 2" [ref=e1422] [cursor=pointer]
              - button "Go to slide 3" [ref=e1423] [cursor=pointer]
              - button "Go to slide 4" [ref=e1424] [cursor=pointer]
              - button "Go to slide 5" [ref=e1425] [cursor=pointer]
            - button "Next slide" [ref=e1426] [cursor=pointer]
        - generic [ref=e1430]:
          - heading "Dạo online cửa hàng DTV" [level=3] [ref=e1431]
          - generic [ref=e1433]:
            - generic [ref=e1434]:
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 1" [ref=e1437]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 2" [ref=e1440]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 3" [ref=e1443]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 4" [ref=e1446]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 5" [ref=e1449]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 6" [ref=e1452]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 10" [ref=e1455]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 11" [ref=e1458]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 12" [ref=e1461]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 13" [ref=e1464]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ảnh 14" [ref=e1467]
            - generic [ref=e1468]:
              - button "Go to slide 1" [ref=e1469] [cursor=pointer]
              - button "Go to slide 2" [ref=e1470] [cursor=pointer]
              - button "Go to slide 3" [ref=e1471] [cursor=pointer]
              - button "Go to slide 4" [ref=e1472] [cursor=pointer]
            - button "Next slide" [ref=e1473] [cursor=pointer]
        - generic [ref=e1477]:
          - heading [level=3] [ref=e1478]:
            - text: Xem hình ảnh
            - link "CARES.vn" [ref=e1479] [cursor=pointer]:
              - /url: https://cares.vn
            - text: "- Trung tâm bảo hành Apple uỷ quyền chính hãng của CellphoneS"
          - generic [ref=e1481]:
            - generic [ref=e1482]:
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 1" [ref=e1485]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 2" [ref=e1488]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 3" [ref=e1491]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 4" [ref=e1494]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 5" [ref=e1497]
              - img "Hình ảnh cửa hàng Điện Thoại Vui ASP ảnh 6" [ref=e1500]
            - generic [ref=e1501]:
              - button "Go to slide 1" [ref=e1502] [cursor=pointer]
              - button "Go to slide 2" [ref=e1503] [cursor=pointer]
            - button "Next slide" [ref=e1504] [cursor=pointer]
        - generic [ref=e1508]:
          - table [ref=e1509]:
            - rowgroup [ref=e1510]:
              - row [ref=e1511]:
                - columnheader "LIÊN HỆ" [ref=e1512]
                - columnheader "HỢP TÁC KINH DOANH" [ref=e1513]
            - rowgroup [ref=e1514]:
              - row [ref=e1515]:
                - cell [ref=e1516]:
                  - paragraph [ref=e1517]:
                    - strong [ref=e1518]: Tổng đài miễn phí
                  - list [ref=e1519]:
                    - listitem [ref=e1520]:
                      - text: "Mua hàng:"
                      - link "1800.2097" [ref=e1521] [cursor=pointer]:
                        - /url: tel:18002097
                      - text: (7h30 - 22h00)
                    - listitem [ref=e1522]:
                      - text: "Khiếu nại, góp ý:"
                      - link "1800.2063" [ref=e1523] [cursor=pointer]:
                        - /url: tel:18002063
                      - text: (8h00 - 21h00)
                    - listitem [ref=e1524]:
                      - text: "Trung tâm bảo hành:"
                      - link "1800.2064" [ref=e1525] [cursor=pointer]:
                        - /url: tel:18002064
                      - text: (8h00 - 21h30)
                - cell [ref=e1526]:
                  - paragraph [ref=e1527]:
                    - strong [ref=e1528]: "Cho thuê mặt bằng:"
                    - text: Mr. Toan
                    - link "toan.nguyen@cellphones.com.vn" [ref=e1529] [cursor=pointer]:
                      - /url: mailto:toan.nguyen@cellphones.com.vn
                  - paragraph
                - cell [ref=e1530]:
                  - paragraph [ref=e1531]:
                    - strong [ref=e1532]:
                      - strong [ref=e1533]:
                        - strong [ref=e1534]: "Bán hàng doanh nghiệp:"
                    - text: "Tại Miền Nam:- Phòng Doanh Nghiệp Miền Nam:"
                    - link "02871009350" [ref=e1535] [cursor=pointer]:
                      - /url: tel:02871009350
                    - text: (Line 1351 - 1346) -
                    - link "phongb2b@cellphones.com.vn" [ref=e1536] [cursor=pointer]:
                      - /url: mailto:phongb2b@cellphones.com.vn
                    - text: "Tại Miền Bắc - Trung:- Phòng Doanh Nghiệp Miền Bắc:"
                    - link "02471037999" [ref=e1537] [cursor=pointer]:
                      - /url: tel:02471037999
                    - text: (Line 3013 - 3014 - 3101) -
                    - link "b2bmienbac@cellphones.com.vn" [ref=e1538] [cursor=pointer]:
                      - /url: mailto:ecom@cellphones.com.vn
              - row [ref=e1539]:
                - cell [ref=e1540]:
                  - paragraph [ref=e1541]:
                    - link [ref=e1542] [cursor=pointer]:
                      - /url: mailto:ecom@cellphones.com.vn
                      - strong [ref=e1543]: "Xem thêm:"
                  - list [ref=e1544]:
                    - listitem [ref=e1545]:
                      - link "Dịch vụ bán hàng doanh nghiệp B2B" [ref=e1546] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
                      - text: ": Giá tốt nhất"
                    - listitem [ref=e1547]:
                      - link "Thu cũ đổi mới sản phẩm trợ giá tốt nhất" [ref=e1548] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/thu-cu-doi-moi
                    - listitem [ref=e1549]:
                      - link "Nhiều ưu đãi thanh toán từ VNPAY-QR, ZaloPay, MPOS,... và các ngân hàng BIDV, Shinhan, Vietcombank,..." [ref=e1550] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/danh-sach-khuyen-mai#gift
                    - listitem [ref=e1551]: Thanh toán hóa đơn trả góp, điện, nước, internet (thanh toán bằng tiền mặt hoặc cà thẻ ATM)
                    - listitem [ref=e1552]:
                      - 'link "Trả góp từ 0% qua thẻ tín dụng quốc tế với trên 20 ngân hàng & công ty tài chính: Home Credit, Fe Credit, HD Saison, Mirae Asset" [ref=e1553] [cursor=pointer]':
                        - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                    - listitem [ref=e1554]:
                      - link:
                        - /url: https://cellphones.com.vn/tra-gop-online-the-tin-dung
                      - link "Hướng dẫn hoàn thuế VAT cho khách nước ngoài (VAT Refund Guide for International Customers)" [ref=e1555] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/vat-refund
          - paragraph
        - generic [ref=e1556]:
          - generic [ref=e1557]:
            - paragraph [ref=e1558]: Hỏi và đáp
            - generic [ref=e1559]:
              - img "cps ant icon" [ref=e1560]
              - generic [ref=e1561]:
                - paragraph [ref=e1563]: Hãy đặt câu hỏi cho chúng tôi
                - paragraph [ref=e1564]: CellphoneS sẽ phản hồi trong vòng 1 giờ. Nếu Quý khách gửi câu hỏi sau 22h, chúng tôi sẽ trả lời vào sáng hôm sau. Thông tin có thể thay đổi theo thời gian, vui lòng đặt câu hỏi để nhận được cập nhật mới nhất!
                - generic [ref=e1566]:
                  - textbox "Viết câu hỏi của bạn tại đây" [ref=e1567]
                  - button "Gửi câu hỏi" [ref=e1568] [cursor=pointer]
          - generic [ref=e1572]:
            - paragraph: CellphoneS sẽ trả lời trong 1 giờ (sau 22h, phản hồi vào sáng hôm sau). Một số thông tin có thể thay đổi, Quý khách hãy đặt câu hỏi để được cập nhật mới nhất.
            - generic [ref=e1573]:
              - generic [ref=e1575]:
                - generic [ref=e1576]:
                  - generic [ref=e1577]:
                    - generic [ref=e1578]: "N"
                    - paragraph [ref=e1580]: Nguyễn thị thuý
                  - generic [ref=e1581]: 2 ngày trước
                - generic [ref=e1585]:
                  - paragraph [ref=e1587]: Tôi muốn mua hàng ở cơ sở bình hàn hải dương, có ship hàng ngay đc k nhỉ
                  - button "Phản hồi" [ref=e1588] [cursor=pointer]
                  - generic [ref=e1592]: Thu gọn phản hồi
                - generic [ref=e1599]:
                  - generic [ref=e1600]:
                    - generic [ref=e1601]:
                      - paragraph [ref=e1607]: Quản trị viên
                      - generic [ref=e1608]: QTV
                    - generic [ref=e1609]: 2 ngày trước
                  - generic [ref=e1613]:
                    - generic [ref=e1614]: Chào chị Thuý
                    - generic [ref=e1616]: Dạ mình có đang quan tâm sản phẩm nào cụ thể không ạ
                    - generic [ref=e1618]: Mong nhận được phản hồi từ mình ạ.
                    - button "Phản hồi" [ref=e1620] [cursor=pointer]
              - generic [ref=e1625]:
                - generic [ref=e1626]:
                  - generic [ref=e1627]:
                    - generic [ref=e1628]: L
                    - paragraph [ref=e1630]: Lê Thế Hiếu
                  - generic [ref=e1631]: 4 ngày trước
                - generic [ref=e1635]:
                  - paragraph [ref=e1637]: Cho em xin số điện thoại zalo để trao đổi tư vấn mua hàng với ạ
                  - button "Phản hồi" [ref=e1638] [cursor=pointer]
                  - generic [ref=e1642]: Thu gọn phản hồi
                - generic [ref=e1649]:
                  - generic [ref=e1650]:
                    - generic [ref=e1651]:
                      - paragraph [ref=e1657]: Quản trị viên
                      - generic [ref=e1658]: QTV
                    - generic [ref=e1659]: 4 ngày trước
                  - generic [ref=e1663]:
                    - generic [ref=e1664]: Chào Anh Hiếu !
                    - generic [ref=e1666]: Dạ mình có thể nhắn qua zalo https://zalo.me/3894196696*****63 nhé
                    - button "Phản hồi" [ref=e1668] [cursor=pointer]
              - generic [ref=e1673]:
                - generic [ref=e1674]:
                  - generic [ref=e1675]:
                    - generic [ref=e1676]: D
                    - paragraph [ref=e1678]: Dinh Thinh
                  - generic [ref=e1679]: 4 ngày trước
                - generic [ref=e1683]:
                  - paragraph [ref=e1685]: A vừa mua Sạc StarGO Powergo Charge có màn hình 2C1A 100W buổi tối 27/11/2026 mà thấy cổng type C số 2 và usb sử dụng được còn cổng type C số 1 không được, đã đổi dây và thiết bị sạc khác nhau, cổng số 1 vẫn không hoạt động. A mua loại 100w, giờ lên làm thế nào? Có được đổi sang cái khác khi đem qua cửa hàng không ? Nhà a gần CellphoneS 361 Ngọc Hồi, X. Văn Điển, H. Thanh Trì, Hà Nội
                  - button "Phản hồi" [ref=e1686] [cursor=pointer]
                  - generic [ref=e1690]: Thu gọn phản hồi
                - generic [ref=e1697]:
                  - generic [ref=e1698]:
                    - generic [ref=e1699]:
                      - paragraph [ref=e1705]: Quản trị viên
                      - generic [ref=e1706]: QTV
                    - generic [ref=e1707]: 4 ngày trước
                  - generic [ref=e1711]:
                    - generic [ref=e1712]: Chào anh Thinh,
                    - generic [ref=e1714]: dạ em xin gửi lại thông tin đến cửa hàng kiểm tra và liên hệ thông tin đến mình trước 13h hôm nay qua sdt *****xxx ạ
                    - button "Phản hồi" [ref=e1716] [cursor=pointer]
              - generic [ref=e1721]:
                - generic [ref=e1722]:
                  - generic [ref=e1723]:
                    - generic [ref=e1724]: T
                    - paragraph [ref=e1726]: Tila
                  - generic [ref=e1727]: 6 ngày trước
                - generic [ref=e1731]:
                  - paragraph [ref=e1733]: Iphone 16 pro max mình bị vỡ nhẹ lưng gần camera và kính camera cũng bị nứt 1 phần thì có sửa được không?
                  - button "Phản hồi" [ref=e1734] [cursor=pointer]
                  - generic [ref=e1738]: Thu gọn phản hồi
                - generic [ref=e1745]:
                  - generic [ref=e1746]:
                    - generic [ref=e1747]:
                      - paragraph [ref=e1753]: Quản trị viên
                      - generic [ref=e1754]: QTV
                    - generic [ref=e1755]: 6 ngày trước
                  - generic [ref=e1759]:
                    - generic [ref=e1760]: Dạ xin chào chị Tila
                    - generic [ref=e1762]: hiện tại CellphoneS chưa cung cấp dịch vụ sửa chữa. mình có thể tham khảo cửa hàng Điện Thoại Vui – hệ thống sửa chữa, là một thành viên của CellphoneS tại website https://dienthoaivui.com.vn/ hoặc gọi tổng đài miễn phí 18002064 để được tư vấn thêm ạ.
                    - button "Phản hồi" [ref=e1764] [cursor=pointer]
              - generic [ref=e1769]:
                - generic [ref=e1770]:
                  - generic [ref=e1771]:
                    - generic [ref=e1772]: "N"
                    - paragraph [ref=e1774]: Nguyễn Hữu Thái
                  - generic [ref=e1775]: 6 ngày trước
                - generic [ref=e1779]:
                  - paragraph [ref=e1781]: Apad A16 bị lỗi không nhận vân tay bảo hành sử lý sao vậy shop
                  - button "Phản hồi" [ref=e1782] [cursor=pointer]
                  - generic [ref=e1786]: Thu gọn phản hồi
                - generic [ref=e1793]:
                  - generic [ref=e1794]:
                    - generic [ref=e1795]:
                      - paragraph [ref=e1801]: Quản trị viên
                      - generic [ref=e1802]: QTV
                    - generic [ref=e1803]: 6 ngày trước
                  - generic [ref=e1807]:
                    - generic [ref=e1808]: Dạ xin chào anh Thái
                    - generic [ref=e1810]: em kiểm tra thì mình có mua sản phẩm APPLE IPAD 11 A16 WIFI 128GB 2025 XANH DƯƠNG CHÍNH HÃNG (MD4A4) 21/05/2026 15:52
                    - generic [ref=e1812]: Sản phẩm còn bảo hành chính hãng ạ
                    - generic [ref=e1814]: dạ với tình trạng này thì mình vui lòng mang sản phẩm ra cửa hàng CellphoneS bất kỳ để nhân viên kỹ thuật kiểm tra sản phẩm cho mình ạ
                    - generic [ref=e1816]: CellphoneS sẽ tiếp nhận, gửi về trung tâm bảo hành hãng bảo hành ạ
                    - button "Phản hồi" [ref=e1818] [cursor=pointer]
              - generic [ref=e1823]:
                - generic [ref=e1824]:
                  - generic [ref=e1825]:
                    - generic [ref=e1826]: V
                    - paragraph [ref=e1828]: Vo quang vinh
                  - generic [ref=e1829]: 1 tuần trước
                - generic [ref=e1833]:
                  - paragraph [ref=e1835]: CellphoneS ở Long An cũng có giảm giá ngày đen tối lúc mấy giờ vậy anh?
                  - button "Phản hồi" [ref=e1836] [cursor=pointer]
                  - generic [ref=e1840]: Thu gọn phản hồi
                - generic [ref=e1847]:
                  - generic [ref=e1848]:
                    - generic [ref=e1849]:
                      - paragraph [ref=e1855]: Quản trị viên
                      - generic [ref=e1856]: QTV
                    - generic [ref=e1857]: 1 tuần trước
                  - generic [ref=e1861]:
                    - generic [ref=e1862]: Xin chào Anh Vo Quang Vinh ạ
                    - generic [ref=e1864]: Dạ chương trình Black Friday tại CellphoneS áp dụng từ ngày 27/11 đến hết ngày 30/11/2026 trên toàn hệ thống, bao gồm các cửa hàng tại Long An ạ.
                    - generic [ref=e1866]: Các sản phẩm Flash Sale sẽ có khung giờ ưu đãi riêng và số lượng giới hạn. Hiện chưa có lịch giờ giảm giá cố định cho từng cửa hàng. Mình có thể theo dõi trên website CellphoneS để cập nhật deal mới nhất nhé ạ!
                    - generic [ref=e1869]:
                      - text: "Em gửi mình link chương trình:"
                      - link "https://cellphones.com.vn/black-friday" [ref=e1870] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/black-friday
                      - text: ạ.
                    - generic [ref=e1871]: Thân mến.
                    - button "Phản hồi" [ref=e1873] [cursor=pointer]
              - generic [ref=e1878]:
                - generic [ref=e1879]:
                  - generic [ref=e1880]:
                    - generic [ref=e1881]: V
                    - paragraph [ref=e1883]: Vo quang vinh
                  - generic [ref=e1884]: 1 tuần trước
                - generic [ref=e1888]:
                  - paragraph [ref=e1890]: Vào ngày đen tối 27/11/2026, mua A57 Samsung có giảm giá 50℅ không QTV?
                  - button "Phản hồi" [ref=e1891] [cursor=pointer]
                  - generic [ref=e1895]: Thu gọn phản hồi
                - generic [ref=e1902]:
                  - generic [ref=e1903]:
                    - generic [ref=e1904]:
                      - paragraph [ref=e1910]: Quản trị viên
                      - generic [ref=e1911]: QTV
                    - generic [ref=e1912]: 1 tuần trước
                  - generic [ref=e1916]:
                    - generic [ref=e1917]: Xin chào Anh Vo Quang Vinh ạ
                    - generic [ref=e1919]: Dạ chương trình Black Fire-Day tại CellphoneS diễn ra từ ngày 27/11 đến 30/11/2026 với ưu đãi giảm giá lên đến 50% cho một số sản phẩm ạ. Tuy nhiên, hiện chưa có thông tin xác nhận Samsung Galaxy A57 được giảm riêng 50%.
                    - generic [ref=e1922]:
                      - text: Mình theo dõi chương trình vào ngày 27/11 để cập nhật giá ưu đãi tốt nhất nhé ạ .
                      - link "https://cellphones.com.vn/black-friday" [ref=e1923] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/black-friday
                      - text: a
                    - generic [ref=e1924]: Xin thông tin tới Anh ạ
                    - button "Phản hồi" [ref=e1926] [cursor=pointer]
              - generic [ref=e1931]:
                - generic [ref=e1932]:
                  - generic [ref=e1933]:
                    - generic [ref=e1934]: "n"
                    - paragraph [ref=e1936]: nguyễn quốc hưng
                  - generic [ref=e1937]: 1 tuần trước
                - generic [ref=e1941]:
                  - paragraph [ref=e1943]: Ad ơi cho mình hỏi là mình mua 1 sản phẩm của cellphones xong mình đem đi bảo hành tại 1 cửa hàng khác của cellphones thì có được ko ạ
                  - button "Phản hồi" [ref=e1944] [cursor=pointer]
                  - generic [ref=e1948]: Thu gọn phản hồi
                - generic [ref=e1955]:
                  - generic [ref=e1956]:
                    - generic [ref=e1957]:
                      - paragraph [ref=e1963]: Quản trị viên
                      - generic [ref=e1964]: QTV
                    - generic [ref=e1965]: 1 tuần trước
                  - generic [ref=e1969]:
                    - generic [ref=e1970]: Chào anh nguyễn quốc hưng
                    - generic [ref=e1972]: Dạ mình có thể mang sản phẩm mua tại CellphoneS đến bảo hành ở tất cả chi nhánh toàn quốc ạ, mình đến đọc số điện thoại để bên em kiểm tra hỗ trợ bảo hành cho mình
                    - generic [ref=e1974]: Thân mến.
                    - button "Phản hồi" [ref=e1976] [cursor=pointer]
              - generic [ref=e1981]:
                - generic [ref=e1982]:
                  - generic [ref=e1983]:
                    - generic [ref=e1984]: "n"
                    - paragraph [ref=e1986]: nguyen the thuc
                  - generic [ref=e1987]: 1 tuần trước
                - generic [ref=e1991]:
                  - paragraph [ref=e1993]: M mới mua máy đt Oppo a6t bjo muốn đổi sang máy khác có đc ko
                  - button "Phản hồi" [ref=e1994] [cursor=pointer]
                  - generic [ref=e1998]: Thu gọn phản hồi
                - generic [ref=e2005]:
                  - generic [ref=e2006]:
                    - generic [ref=e2007]:
                      - paragraph [ref=e2013]: Quản trị viên
                      - generic [ref=e2014]: QTV
                    - generic [ref=e2015]: 1 tuần trước
                  - generic [ref=e2019]:
                    - generic [ref=e2020]: Chào Anh Thuc
                    - generic [ref=e2022]: Dạ hiện em kiểm tra SĐT *****315 chưa có thông tin mua hàng sản phẩm điện thoại Oppo a6t. Mình có thể cho em xin SĐT khác để em kiểm tra nhé. Mong nhận được phản hồi từ Anh
                    - button "Phản hồi" [ref=e2024] [cursor=pointer]
              - generic [ref=e2029]:
                - generic [ref=e2030]:
                  - generic [ref=e2031]:
                    - generic [ref=e2032]: Đ
                    - paragraph [ref=e2034]: Đặng Dũng
                  - generic [ref=e2035]: 2 tuần trước
                - generic [ref=e2039]:
                  - paragraph [ref=e2041]: Chỉ nhánh ở tây ninh 855 đường cách mạng tháng 8 còn bán điện thoại gaming black shark 4s không ạ
                  - button "Phản hồi" [ref=e2042] [cursor=pointer]
                  - generic [ref=e2046]: Thu gọn phản hồi
                - generic [ref=e2053]:
                  - generic [ref=e2054]:
                    - generic [ref=e2055]:
                      - paragraph [ref=e2061]: Quản trị viên
                      - generic [ref=e2062]: QTV
                    - generic [ref=e2063]: 2 tuần trước
                  - generic [ref=e2067]:
                    - generic [ref=e2068]: Chào Anh Dũng!
                    - generic [ref=e2070]: Dạ rất tiếc hiện bên em chưa có sản phẩm mình quan tâm ạ
                    - generic [ref=e2073]:
                      - text: Mình tham khảo
                      - link "https://cellphones.com.vn/dien-thoai-xiaomi-17t.html" [ref=e2074] [cursor=pointer]:
                        - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
                    - link "https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html" [ref=e2077] [cursor=pointer]:
                      - /url: https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-17-pro-5g.html
                    - generic [ref=e2078]: Mình nhớ chọn khu vực để có giá ưu đãi chính xác nhé
                    - button "Phản hồi" [ref=e2080] [cursor=pointer]
                    - generic [ref=e2084]: Xem tất cả 3 phản hồi
              - button "Xem thêm 7011 bình luận" [ref=e2089] [cursor=pointer]
      - strong [ref=e2094] [cursor=pointer]: Liên hệ
    - contentinfo [ref=e2100]:
      - generic [ref=e2103]:
        - generic [ref=e2104]:
          - generic [ref=e2105]:
            - paragraph [ref=e2107]: Tổng đài hỗ trợ miễn phí
            - list [ref=e2109]:
              - listitem [ref=e2110]:
                - generic [ref=e2111]:
                  - strong [ref=e2112]: Mua hàng - bảo hành
                  - text: ":"
                  - link [ref=e2113] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e2114]: "1800.2097"
                  - text: "- phím 1 (7h30 - 22h00)"
                  - strong [ref=e2115]: Hỗ trợ kỹ thuật
                  - text: ":"
                  - link [ref=e2116] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e2117]: "1800.2097"
                  - text: "- phím 2 (7h30 - 22h00)"
              - listitem [ref=e2118]:
                - generic [ref=e2119]:
                  - strong [ref=e2120]: Khiếu nại
                  - text: ":"
                  - link [ref=e2121] [cursor=pointer]:
                    - /url: tel:18002063
                    - strong [ref=e2122]: "1800.2063"
                  - text: (8h00 - 21h30)
          - generic [ref=e2123]:
            - paragraph [ref=e2125]: Phương thức thanh toán
            - list [ref=e2127]:
              - listitem [ref=e2128]:
                - link "Apple Pay":
                  - /url: https://cellphones.com.vn/sforum/apple-pay-viet-nam
                  - img "Apple Pay"
              - listitem [ref=e2129]:
                - link "Vnpay":
                  - /url: https://cellphones.com.vn/sforum/vnpay-la-gi-cach-dang-ky-vnpay-thanh-toan-vnpay-chi-tiet
                  - img "Vnpay"
              - listitem [ref=e2130]:
                - link "MoMo":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-vi-momo-cellphones
                  - img "MoMo"
              - listitem [ref=e2131]:
                - link "Onepay":
                  - /url: https://cellphones.com.vn/huong-dan-mua-hang-va-thanh-toan-qua-cong-onepay
                  - img "Onepay"
              - listitem [ref=e2132]:
                - link "Kredivo":
                  - /url: https://cellphones.com.vn/uu-dai-doi-tac/kredivo
                  - img "Kredivo"
              - listitem [ref=e2133]:
                - link "Zalopay":
                  - /url: https://cellphones.com.vn/sforum/huong-dan-toan-bang-zalopay-khi-mua-hang-tren-website-cellphones
                  - img "Zalopay"
              - listitem [ref=e2134]:
                - link "Fundiin":
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-cong-fundiin-tren-website-cellphones
                  - img "Fundiin"
          - generic [ref=e2135]:
            - paragraph [ref=e2136]: ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI
            - generic [ref=e2137]:
              - paragraph [ref=e2138]: Nhận ngay voucher 10%
              - paragraph [ref=e2139]: Voucher sẽ được gửi sau 24h, chỉ áp dụng cho khách hàng mới
            - generic [ref=e2140]:
              - text: Email
              - textbox "Email" [ref=e2141]:
                - /placeholder: Nhập email của bạn
            - generic [ref=e2142]:
              - text: Số điện thoại
              - textbox "Số điện thoại" [ref=e2143]:
                - /placeholder: Nhập số điện thoại của bạn
            - paragraph [ref=e2144]:
              - text: Bằng việc đăng ký nhận tin, bạn đã đọc và đồng ý với
              - link "Chính sách bảo mật của CellphoneS." [ref=e2145] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=privacy-policy
            - button "ĐĂNG KÝ NGAY" [ref=e2147] [cursor=pointer]
        - generic [ref=e2148]:
          - paragraph [ref=e2150]: Thông tin và chính sách
          - list [ref=e2152]:
            - listitem [ref=e2153]:
              - link "Mua hàng và thanh toán Online" [ref=e2154] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e2155]:
              - link "Mua hàng trả góp" [ref=e2156] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tra-gop
            - listitem [ref=e2157]:
              - link "Mua hàng trả góp bằng thẻ tín dụng" [ref=e2158] [cursor=pointer]:
                - /url: https://cellphones.com.vn/huong-dan-mua-hang-tra-gop-bang-the-tin-dung-tai-cellphones
            - listitem [ref=e2159]:
              - link "Chính sách giao hàng" [ref=e2160] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e2161]:
              - link "Chính sách đổi trả" [ref=e2162] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=refund-policy
            - listitem [ref=e2163]:
              - link "Tra điểm Smember" [ref=e2164] [cursor=pointer]:
                - /url: https://smember.com.vn?company_id=cellphones
            - listitem [ref=e2165]:
              - link "Xem ưu đãi Smember" [ref=e2166] [cursor=pointer]:
                - /url: https://cellphones.com.vn/uu-dai-smember
            - listitem [ref=e2167]:
              - link "Tra thông tin bảo hành" [ref=e2168] [cursor=pointer]:
                - /url: https://smember.com.vn/warranty?company_id=cellphones
            - listitem [ref=e2169]:
              - link "Tra cứu hoá đơn điện tử" [ref=e2170] [cursor=pointer]:
                - /url: https://hddt.cellphones.com.vn/
            - listitem [ref=e2171]:
              - link "Thông tin hoá đơn mua hàng" [ref=e2172] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-hoa-don-khi-mua-hang-cellphones
            - listitem [ref=e2173]:
              - link "Trung tâm bảo hành chính hãng" [ref=e2174] [cursor=pointer]:
                - /url: https://cellphones.com.vn/bao-hanh/apple
            - listitem [ref=e2175]:
              - link "Quy định về việc sao lưu dữ liệu" [ref=e2176] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-viec-sao-luu-du-lieu
            - listitem [ref=e2177]:
              - link "Chính sách khui hộp sản phẩm Apple" [ref=e2178] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-khui-hop-apple
            - listitem [ref=e2179]:
              - link "VAT Refund" [ref=e2180] [cursor=pointer]:
                - /url: https://cellphones.com.vn/vat-refund
        - generic [ref=e2181]:
          - paragraph [ref=e2183]: Dịch vụ và thông tin khác
          - generic [ref=e2184]:
            - list [ref=e2185]:
              - listitem [ref=e2186]:
                - link "Khách hàng doanh nghiệp (B2B)" [ref=e2187] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
              - listitem [ref=e2188]:
                - link "Ưu đãi thanh toán" [ref=e2189] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/danh-sach-khuyen-mai
              - listitem [ref=e2190]:
                - link "Quy chế hoạt động" [ref=e2191] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos
              - listitem [ref=e2192]:
                - link "Chính sách bảo mật thông tin cá nhân" [ref=e2193] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos?part=privacy-policy
              - listitem [ref=e2194]:
                - link "Chính sách bảo mật dữ liệu đánh giá trên Zalo mini app" [ref=e2195] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/quy-dinh-dang-tai-danh-gia-tren-zalo-mini-app
              - listitem [ref=e2196]:
                - link "Chính sách Bảo hành" [ref=e2197] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/chinh-sach-bao-hanh
              - listitem [ref=e2198]:
                - link "Liên hệ hợp tác kinh doanh" [ref=e2199] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/lien-he-hop-tac
              - listitem [ref=e2200]:
                - link "Tuyển dụng" [ref=e2201] [cursor=pointer]:
                  - /url: https://tuyendung.cellphones.com.vn/
              - listitem [ref=e2202]:
                - link "Dịch vụ bảo hành mở rộng" [ref=e2203] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/bieu-phi-bao-hanh-mo-rong
              - listitem [ref=e2204]:
                - link "YouTube Shopping Affiliate" [ref=e2205] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/youtube-shopping-affiliate
              - listitem [ref=e2206]:
                - generic [ref=e2207]:
                  - paragraph [ref=e2208]: Mua sắm dễ dàng – Ưu đãi ngập tràn cùng app CellphoneS
                  - generic [ref=e2209]:
                    - img "QR tải app" [ref=e2210]
                    - generic [ref=e2211]:
                      - link "Tải app từ Google Play" [ref=e2212] [cursor=pointer]:
                        - /url: https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember
                        - img "Tải app từ Google Play"
                      - link "Tải app từ App Store" [ref=e2213] [cursor=pointer]:
                        - /url: https://apps.apple.com/vn/app/smember/id6502395577?l=vi
                        - img "Tải app từ App Store"
            - generic [ref=e2217]:
              - paragraph [ref=e2218]: Định giá máy chuyên sâu
              - generic [ref=e2219]:
                - paragraph [ref=e2220]: Miễn phí • Chỉ 2 phút
                - button "Định giá ngay" [ref=e2221] [cursor=pointer]
        - generic [ref=e2222]:
          - paragraph [ref=e2224]: Kết nối với CellphoneS
          - generic [ref=e2225]:
            - generic [ref=e2226]:
              - link "CellphoneS Youtube Chanel":
                - /url: https://www.youtube.com/@CellphoneSOfficial
                - img "CellphoneS Youtube Chanel"
            - generic [ref=e2227]:
              - link "CellphoneS Fanpage":
                - /url: https://www.facebook.com/CellphoneSVietnam
                - img "CellphoneS Fanpage"
            - generic [ref=e2228]:
              - link "CellphoneS Instagram":
                - /url: https://www.instagram.com/cellphonesvn/
                - img "CellphoneS Instagram"
            - generic [ref=e2229]:
              - link "CellphoneS Tiktok":
                - /url: https://www.tiktok.com/@cellphones.official
                - img "CellphoneS Tiktok"
            - generic [ref=e2230]:
              - link "CellphoneS Zalo":
                - /url: https://oa.zalo.me/3894196696036261863
                - img "CellphoneS Zalo"
          - paragraph [ref=e2232]: Website thành viên
          - generic [ref=e2233]:
            - generic [ref=e2234]:
              - paragraph [ref=e2235]: Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính
              - link "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính" [ref=e2236] [cursor=pointer]:
                - /url: https://dienthoaivui.com.vn
                - img "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính"
            - generic [ref=e2237]:
              - paragraph [ref=e2238]: Trung tâm bảo hành uỷ quyền Apple
              - link "Trung tâm bảo hành uỷ quyền Apple" [ref=e2239] [cursor=pointer]:
                - /url: https://cares.vn/
                - img "Trung tâm bảo hành uỷ quyền Apple"
            - generic [ref=e2240]:
              - paragraph [ref=e2241]: Kênh thông tin giải trí công nghệ cho giới trẻ
              - link "Kênh thông tin giải trí công nghệ cho giới trẻ" [ref=e2242] [cursor=pointer]:
                - /url: https://schannel.vn/
                - img "Kênh thông tin giải trí công nghệ cho giới trẻ"
            - generic [ref=e2243]:
              - paragraph [ref=e2244]: Trang thông tin công nghệ mới nhất
              - link "Trang thông tin công nghệ mới nhất" [ref=e2245] [cursor=pointer]:
                - /url: https://cellphones.com.vn/sforum
                - img "Trang thông tin công nghệ mới nhất"
      - generic [ref=e2247]:
        - generic [ref=e2249]:
          - generic [ref=e2250]:
            - generic [ref=e2251]:
              - generic [ref=e2253]:
                - link "iPhone 18 Pro" [ref=e2254] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/iphone-18-pro.html
                - generic [ref=e2256]: "|"
              - link "iPhone 18 Pro Max" [ref=e2259] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-18-pro-max.html
            - generic [ref=e2261]:
              - generic [ref=e2263]:
                - link "iPhone Duo" [ref=e2264] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-duo.html
                - generic [ref=e2266]: "|"
              - generic [ref=e2268]:
                - link "iPhone 17" [ref=e2269] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-17.html
                - generic [ref=e2271]: "|"
              - link "iPhone 17 Pro Max" [ref=e2274] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-17-pro-max.html
            - generic [ref=e2276]:
              - generic [ref=e2278]:
                - link "iPhone 16" [ref=e2279] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-16.html
                - generic [ref=e2281]: "|"
              - generic [ref=e2283]:
                - link "iPhone cũ" [ref=e2284] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/hang-cu/iphone.html
                - generic [ref=e2286]: "|"
              - link "Macbook Neo" [ref=e2289] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/mac/macbook-neo.html
          - generic [ref=e2291]:
            - generic [ref=e2292]:
              - generic [ref=e2294]:
                - link "Điện thoại" [ref=e2295] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile.html
                - generic [ref=e2297]: "|"
              - generic [ref=e2299]:
                - link "Điện thoại iPhone" [ref=e2300] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple.html
                - generic [ref=e2302]: "|"
              - link "Xiaomi" [ref=e2305] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/xiaomi.html
            - generic [ref=e2307]:
              - generic [ref=e2309]:
                - link "Điện thoại Samsung Galaxy" [ref=e2310] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/samsung.html
                - generic [ref=e2312]: "|"
              - link "Điện thoại OPPO" [ref=e2315] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/oppo.html
            - link "Camera giám sát an ninh" [ref=e2320] [cursor=pointer]:
              - /url: https://cellphones.com.vn/phu-kien/camera/an-ninh.html
          - generic [ref=e2322]:
            - generic [ref=e2323]:
              - generic [ref=e2325]:
                - link "Laptop" [ref=e2326] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop.html
                - generic [ref=e2328]: "|"
              - generic [ref=e2330]:
                - link "Laptop Acer" [ref=e2331] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/acer.html
                - generic [ref=e2333]: "|"
              - generic [ref=e2335]:
                - link "Laptop Dell" [ref=e2336] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/dell.html
                - generic [ref=e2338]: "|"
              - link "Laptop HP" [ref=e2341] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/hp.html
            - generic [ref=e2343]:
              - generic [ref=e2345]:
                - link "Tivi" [ref=e2346] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi.html
                - generic [ref=e2348]: "|"
              - generic [ref=e2350]:
                - link "Tivi Samsung" [ref=e2351] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/samsung.html
                - generic [ref=e2353]: "|"
              - generic [ref=e2355]:
                - link "Tivi Xiaomi" [ref=e2356] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/xiaomi.html
                - generic [ref=e2358]: "|"
              - link "Tivi LG" [ref=e2361] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tivi/lg.html
            - generic [ref=e2363]:
              - generic [ref=e2365]:
                - link "Z Flip 8" [ref=e2366] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-flip-8.html
                - generic [ref=e2368]: "|"
              - generic [ref=e2370]:
                - link "Z Fold 8" [ref=e2371] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8.html
                - generic [ref=e2373]: "|"
              - generic [ref=e2375]:
                - link "Z Fold 8 Ultra" [ref=e2376] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8-ultra.html
                - generic [ref=e2378]: "|"
              - link "Build PC" [ref=e2381] [cursor=pointer]:
                - /url: https://cellphones.com.vn/may-tinh-de-ban/build-pc.html
          - generic [ref=e2383]:
            - generic [ref=e2384]:
              - generic [ref=e2386]:
                - link "Máy hút bụi" [ref=e2387] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/nha-thong-minh/may-hut-bui.html
                - generic [ref=e2389]: "|"
              - link "Máy lọc không khí" [ref=e2392] [cursor=pointer]:
                - /url: https://cellphones.com.vn/nha-thong-minh/may-loc-khong-khi.html
            - generic [ref=e2394]:
              - generic [ref=e2396]:
                - link "Airpods 5" [ref=e2397] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/apple-airpods-5.html
                - generic [ref=e2399]: "|"
              - generic [ref=e2401]:
                - link "Redmi Note 17" [ref=e2402] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/xiaomi/redmi/note-17-series.html
                - generic [ref=e2404]: "|"
              - link "Xiaomi 17T" [ref=e2407] [cursor=pointer]:
                - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
            - generic [ref=e2409]:
              - generic [ref=e2411]:
                - link "Apple Watch Series 12" [ref=e2412] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/series-12.html
                - generic [ref=e2414]: "|"
              - link "Apple Watch Ultra 4" [ref=e2417] [cursor=pointer]:
                - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/ultra-4.html
        - generic [ref=e2420]:
          - paragraph [ref=e2422]: "Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 cấp tại Sở KH & ĐT TP. HCM. Địa chỉ văn phòng: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh, Việt Nam. Điện thoại: 028.7108.9666."
          - generic [ref=e2423]:
            - link "Đã thông báo bộ công thương" [ref=e2424] [cursor=pointer]:
              - /url: https://online.gov.vn/nen-tang/eda5eb96-7aa4-4fb7-b5e6-3aefd3dd52c8
              - img "Đã thông báo bộ công thương"
            - link [ref=e2425] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&refurl=https://cellphones.com.vn/dia-chi-cua-hang
              - img "DMCA.com Protection Status" [ref=e2426]
    - generic [ref=e2430]:
      - generic [ref=e2431]:
        - img "Cookie icon" [ref=e2432]
        - text: Cookie & trải nghiệm CellphoneS
      - paragraph [ref=e2433]: Cookies được sử dụng nhằm ghi nhận các thiết lập cần thiết để website hoạt động ổn định và hỗ trợ trải nghiệm mua sắm thuận tiện hơn.
      - generic [ref=e2434]:
        - generic [ref=e2435]: Danh sách Cookies
        - paragraph [ref=e2436]: Việc từ chối một số loại cookie sẽ có thể ảnh hưởng đến hoạt động của một số chức năng trên website
      - generic [ref=e2437]:
        - generic [ref=e2438]:
          - generic [ref=e2439]: Ghi nhớ cài đặt và tùy chọn cá nhân
          - generic [ref=e2441] [cursor=pointer]
        - generic [ref=e2443]:
          - generic [ref=e2444]: Nâng cao chất lượng dịch vụ và cá nhân hóa trải nghiệm
          - generic [ref=e2446] [cursor=pointer]
        - generic [ref=e2448]:
          - generic [ref=e2449]: Cung cấp thông tin sản phẩm, dịch vụ, khuyến mại và quảng cáo phù hợp với sở thích của bạn
          - generic [ref=e2451] [cursor=pointer]
      - paragraph [ref=e2453]:
        - text: Tìm hiểu thêm tại
        - link "Chính sách thu thập và xử lý dữ liệu cá nhân" [ref=e2454] [cursor=pointer]:
          - /url: /tos?part=privacy-policy
        - text: .
      - generic [ref=e2455]:
        - button "Từ chối" [ref=e2456]
        - button "Xác nhận tất cả" [ref=e2457]
  - status
```

# Test source

```ts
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
> 171 |     expect(await cards(page).count()).toBeLessThan(before);
      |                                       ^ Error: expect(received).toBeLessThan(expected)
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
  251 |   test('ST-023: mở hai tab Hệ thống cửa hàng lọc hai tỉnh khác nhau độc lập không xung đột', async ({ page, context }) => {
  252 |     await selectProvince(page, 'Hồ Chí Minh');
  253 |     const page2 = await context.newPage();
  254 |     try {
  255 |       await open(page2);
  256 |       await selectProvince(page2, 'Đà Nẵng');
  257 |       await expect(page2.locator('.boxMap-store-count')).toContainText('Đà Nẵng');
  258 |       await expect(page.locator('.boxMap-store-count')).toContainText('Hồ Chí Minh');
  259 |     } finally {
  260 |       await page2.close();
  261 |     }
  262 |   });
  263 | 
  264 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_ST_004 (lỗi JS runtime trên trang tải).
  265 |   test('ST-024: tải trang Hệ thống cửa hàng không phát sinh lỗi runtime JavaScript chưa bắt', async ({ browser }) => {
  266 |     const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'vi-VN' });
  267 |     const p = await ctx.newPage();
  268 |     const errors = [];
  269 |     p.on('pageerror', err => errors.push(String(err)));
  270 |     try {
  271 |       await assertAvailable(p, await p.goto(STORE, { waitUntil: 'domcontentloaded' }));
```