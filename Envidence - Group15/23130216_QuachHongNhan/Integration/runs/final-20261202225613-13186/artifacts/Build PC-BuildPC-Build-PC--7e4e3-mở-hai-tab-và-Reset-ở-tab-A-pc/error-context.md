# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Build PC/BuildPC.spec.mjs >> Build PC — Xây dựng và quản lý cấu hình PC >> PC-033: đồng bộ trạng thái cấu hình khi mở hai tab và Reset ở tab A
- Location: Build PC/BuildPC.spec.mjs:182:3

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('.build-component-complete')
Expected: 0
Received: 1
Timeout:  4000ms

Call log:
  - Expect "toHaveCount" locator('.build-component-complete') with timeout 4000ms
  - waiting for locator('.build-component-complete')
    11 × locator resolved to 1 element
       - unexpected value "1"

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
        - list [ref=e127]:
          - listitem [ref=e128]:
            - link "Trang chủ" [ref=e135] [cursor=pointer]:
              - /url: https://cellphones.com.vn/
          - listitem [ref=e136]:
            - generic [ref=e137]: /
            - link "Máy tính để bàn" [ref=e138] [cursor=pointer]:
              - /url: /may-tinh-de-ban.html
          - listitem [ref=e139]:
            - generic [ref=e140]: /
            - paragraph [ref=e141]: Build PC
        - generic [ref=e143]:
          - generic [ref=e144]:
            - link [ref=e147] [cursor=pointer]:
              - /url: https://cellphones.com.vn/may-tinh-pc-cps-van-phong-intel-i5-gen-12.html
              - img "PC CPS văn phòng" [ref=e148]
            - link [ref=e151] [cursor=pointer]:
              - /url: https://cellphones.com.vn/pc-cps-quantum-blaze-5070-ti.html
              - img "PC CPS Quantum Blaze 5070 Ti" [ref=e152]
            - link [ref=e155] [cursor=pointer]:
              - /url: https://cellphones.com.vn/pc-cps-creator-pro-570.html
              - img "PC CPS Creator" [ref=e156]
            - link [ref=e159] [cursor=pointer]:
              - /url: https://cellphones.com.vn/pc-cps-core-work-s320.html
              - img "PC CPS Core Work" [ref=e160]
            - link [ref=e163] [cursor=pointer]:
              - /url: javascript:void(0)
              - img "PC 10 triệu" [ref=e164]
            - link [ref=e167] [cursor=pointer]:
              - /url: javascript:void(0)
              - img "PC trên 15 triệu" [ref=e168]
          - generic [ref=e169]:
            - button "Go to slide 1" [ref=e170] [cursor=pointer]
            - button "Go to slide 2" [ref=e171] [cursor=pointer]
            - button "Go to slide 3" [ref=e172] [cursor=pointer]
            - button "Go to slide 4" [ref=e173] [cursor=pointer]
            - button "Go to slide 5" [ref=e174] [cursor=pointer]
            - button "Go to slide 6" [ref=e175] [cursor=pointer]
        - generic [ref=e176]:
          - heading "Gợi ý cấu hình PC theo nhu cầu" [level=2] [ref=e177]
          - generic [ref=e179]:
            - generic [ref=e180] [cursor=pointer]:
              - img "PC Gaming" [ref=e181]
              - generic [ref=e182]: PC Gaming
            - generic [ref=e184] [cursor=pointer]:
              - img "PC Đồ họa" [ref=e185]
              - generic [ref=e186]: PC Đồ họa
            - generic [ref=e188] [cursor=pointer]:
              - img "PC Văn phòng - Học tập" [ref=e189]
              - generic [ref=e190]: PC Văn phòng - Học tập
            - generic [ref=e192] [cursor=pointer]:
              - img "PC AI" [ref=e193]
              - generic [ref=e194]: PC AI
          - heading "Build PC" [level=1] [ref=e196]
          - paragraph [ref=e197]: Chọn các linh kiện máy tính bạn cần để xây dựng cấu hình máy
          - generic [ref=e198]:
            - generic [ref=e199]:
              - generic [ref=e201]:
                - generic [ref=e203]:
                  - img "Giảm đến 39%" [ref=e204]
                  - paragraph [ref=e206]: CPU
                - button "Chọn" [ref=e207]
              - generic [ref=e209]:
                - generic [ref=e211]:
                  - img "Giảm đến 28%" [ref=e212]
                  - paragraph [ref=e214]: Mainboard
                - button "Chọn" [ref=e215]
              - generic [ref=e217]:
                - generic [ref=e219]:
                  - img "Giảm đến 44%" [ref=e220]
                  - paragraph [ref=e222]: Card màn hình
                - button "Chọn" [ref=e223]
              - generic [ref=e225]:
                - generic [ref=e227]:
                  - img "Chỉ từ 650.000đ" [ref=e228]
                  - paragraph [ref=e230]: RAM
                - button "Chọn" [ref=e231]
              - generic [ref=e233]:
                - paragraph [ref=e238]: Ổ cứng SSD
                - button "Chọn" [ref=e239]
              - generic [ref=e241]:
                - generic [ref=e243]:
                  - img "Dung lượng 1 TB chỉ 1.390.000đ" [ref=e244]
                  - paragraph [ref=e246]: Ổ cứng HDD
                - button "Chọn" [ref=e247]
              - generic [ref=e249]:
                - paragraph [ref=e254]: Case máy tính
                - button "Chọn" [ref=e255]
              - generic [ref=e257]:
                - paragraph [ref=e262]: Nguồn máy tính
                - button "Chọn" [ref=e263]
              - generic [ref=e265]:
                - paragraph [ref=e270]: Tản nhiệt CPU
                - button "Chọn" [ref=e271]
              - generic [ref=e273]:
                - paragraph [ref=e278]: Tản nhiệt Case
                - button "Chọn" [ref=e279]
              - generic [ref=e281]:
                - paragraph [ref=e286]: Màn hình
                - button "Chọn" [ref=e287]
              - generic [ref=e289]:
                - paragraph [ref=e294]: Chuột
                - button "Chọn" [ref=e295]
              - generic [ref=e297]:
                - paragraph [ref=e302]: Bàn phím
                - button "Chọn" [ref=e303]
              - generic [ref=e305]:
                - paragraph [ref=e310]: Tai nghe
                - button "Chọn" [ref=e311]
            - generic [ref=e312]:
              - generic [ref=e313]:
                - generic [ref=e314]:
                  - generic [ref=e315]:
                    - generic [ref=e316]: Bạn chưa chọn cấu hình nào
                    - img "cps-img" [ref=e317]
                  - generic [ref=e319]:
                    - generic [ref=e320]: Bạn không chắc về cấu hình?
                    - generic [ref=e321] [cursor=pointer]: Nhận tư vấn từ chuyên gia
                - generic:
                  - generic:
                    - banner:
                      - paragraph: Nội dung chương trình
                    - contentinfo:
                      - button "Đóng"
              - iframe [ref=e327]:
                - generic [ref=f2e1]:
                  - generic "Trình phát video YouTube" [ref=f2e3]
                  - generic [ref=f2e5]:
                    - generic:
                      - generic:
                        - generic [ref=f2e6] [cursor=pointer]
                        - button "Phát video" [ref=f2e10] [cursor=pointer]
                        - button "Ẩn các nút điều khiển trình phát" [ref=f2e12] [cursor=pointer]
                        - generic [ref=f2e14]:
                          - generic [ref=f2e21]:
                            - generic [ref=f2e22]:
                              - link "Hướng dẫn tự build PC tại website CellphoneS" [ref=f2e23] [cursor=pointer]:
                                - /url: https://www.youtube.com/watch?v=Ag-uGr7LQ4k
                              - link "CellphoneS" [ref=f2e24] [cursor=pointer]:
                                - /url: /channel/UC4K3-N4jDkyqwrsrpDs8iUg
                            - generic [ref=f2e26]:
                              - button [ref=f2e27] [cursor=pointer]
                              - generic [ref=f2e29]:
                                - generic: CellphoneS
                                - generic: 56,4 N người đăng ký
                          - generic [ref=f2e30]:
                            - button "Chia sẻ" [ref=f2e33] [cursor=pointer]
                            - link "Xem trên YouTube" [ref=f2e44] [cursor=pointer]:
                              - /url: https://www.youtube.com/watch?v=Ag-uGr7LQ4k
                              - generic [ref=f2e45]: Xem trên
          - heading "Cửa hàng hỗ trợ Build PC" [level=2] [ref=e328]
          - generic [ref=e331]:
            - generic [ref=e332]:
              - link [ref=e333] [cursor=pointer]:
                - /url: https://g.page/r/CZcTd_IfEBt9EBA
                - img "HUB PC 133 Thái Hà, P. Trung Liệt, Q, Đống Đa, Hà Nội" [ref=e334]
              - generic [ref=e335]:
                - generic [ref=e336]: HUB PC 133 Thái Hà, P. Trung Liệt, Q, Đống Đa, Hà Nội
                - generic [ref=e337]: "Mở cửa: 8h00 - 22h00 (tất cả các ngày trong tuần)"
                - generic [ref=e338]: "Hotline: (024) 7100 7133"
              - generic [ref=e340]:
                - link [ref=e341] [cursor=pointer]:
                  - /url: tel:02471007133
                - link [ref=e345] [cursor=pointer]:
                  - /url: https://g.page/r/CZcTd_IfEBt9EBA
            - generic [ref=e353]:
              - link [ref=e354] [cursor=pointer]:
                - /url: https://g.page/r/CSw3xpegdNvnEAE
                - img "190B Hoàng Văn Thụ, P4, Q. Tân Bình, TP. HCM" [ref=e355]
              - generic [ref=e356]:
                - generic [ref=e357]: 190B Hoàng Văn Thụ, P4, Q. Tân Bình, TP. HCM
                - generic [ref=e358]: "Mở cửa: 8h00 - 22h00 (tất cả các ngày trong tuần)"
                - generic [ref=e359]: "Hotline: (028) 7100 0190"
              - generic [ref=e361]:
                - link [ref=e362] [cursor=pointer]:
                  - /url: tel:02871000190
                - link [ref=e366] [cursor=pointer]:
                  - /url: https://g.page/r/CSw3xpegdNvnEAE
            - generic [ref=e374]:
              - link [ref=e375] [cursor=pointer]:
                - /url: https://g.page/cps377hcm?share
                - img "377-379 Điện Biên Phủ, P. 25, Q. Bình Thạnh, TP. HCM" [ref=e376]
              - generic [ref=e377]:
                - generic [ref=e378]: 377-379 Điện Biên Phủ, P. 25, Q. Bình Thạnh, TP. HCM
                - generic [ref=e379]: "Mở cửa: 8h00 - 22h00 (tất cả các ngày trong tuần)"
                - generic [ref=e380]: "Hotline: (028) 7107 7377"
              - generic [ref=e382]:
                - link [ref=e383] [cursor=pointer]:
                  - /url: tel:02871077377
                - link [ref=e387] [cursor=pointer]:
                  - /url: https://g.page/cps377hcm?share
          - generic [ref=e395]:
            - heading "Trải nghiệm build PC tại cửa hàng" [level=3] [ref=e396]
            - generic [ref=e399]:
              - generic [ref=e400]:
                - link [ref=e402] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e403]
                - link [ref=e405] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e406]
                - link [ref=e408] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e409]
                - link [ref=e411] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e412]
                - link [ref=e414] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e415]
                - link [ref=e417] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e418]
                - link [ref=e420] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e421]
                - link [ref=e423] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e424]
                - link [ref=e426] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e427]
                - link [ref=e429] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e430]
                - link [ref=e432] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e433]
                - link [ref=e435] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e436]
                - link [ref=e438] [cursor=pointer]:
                  - /url: javascript:void(0)
                  - img "Hình KH build PC" [ref=e439]
              - button "Previous slide" [ref=e440] [cursor=pointer]
              - button "Next slide" [ref=e444] [cursor=pointer]
          - generic [ref=e448]:
            - generic [ref=e449]:
              - paragraph [ref=e450]:
                - text: Một chiếc PC phù hợp vừa giúp làm việc hiệu quả, vừa mang đến trải nghiệm giải trí mượt mà. Nếu bạn đang băn khoăn cách
                - link [ref=e451] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/may-tinh-de-ban/build-pc.html
                  - strong [ref=e452]: build PC
                - text: giá tốt nhưng vẫn mạnh mẽ và ổn định, bài viết sau từ CellphoneS sẽ hướng dẫn chi tiết cách chọn linh kiện, tối ưu hiệu năng và ngân sách theo từng nhu cầu.
              - heading [level=2] [ref=e453]:
                - strong [ref=e454]: Build PC nghĩa là gì?
              - paragraph [ref=e455]:
                - strong [ref=e456]: Build PC
                - text: hay
                - strong [ref=e457]: xây dựng cấu hình máy tính
                - text: là quá trình chọn từng linh kiện như CPU, card đồ họa, RAM, ổ cứng… và lắp ráp thành bộ PC hoàn chỉnh. So với việc mua máy tính nguyên bộ, tự build giúp bạn tối ưu hiệu năng, kiểm soát chi phí và tùy chỉnh cấu hình phù hợp cho học tập, làm việc hay chơi game, thiết kế đồ họa.
              - paragraph [ref=e458]:
                - img "Giới thiệu về build PC" [ref=e459]
              - heading [level=2] [ref=e460]:
                - strong [ref=e461]: Build dàn PC hoàn chỉnh cần những gì?
              - paragraph [ref=e462]:
                - text: Một dàn PC hoàn chỉnh sẽ cần những linh kiện, phụ kiện nào? Dưới đây là tất cả những bộ phận một bộ
                - link [ref=e463] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/may-tinh-de-ban.html
                  - strong [ref=e464]: máy tính bàn
                - text: hoàn chỉnh cần có.
              - heading "Nhóm linh kiện phần cứng chính" [level=3] [ref=e465]:
                - strong [ref=e466]:
                  - generic [ref=e467]: Nhóm linh kiện phần cứng chính
              - paragraph [ref=e468]: Dàn PC mạnh mẽ được tạo nên từ nhiều linh kiện phần cứng hoạt động đồng bộ. Đây là nền tảng quyết định tốc độ xử lý, khả năng đa nhiệm và độ bền của hệ thống.
              - table [ref=e469]:
                - rowgroup [ref=e470]:
                  - row [ref=e471]:
                    - cell [ref=e472]:
                      - paragraph [ref=e473]:
                        - strong [ref=e474]: Linh kiện
                    - cell [ref=e475]:
                      - paragraph [ref=e476]:
                        - strong [ref=e477]: Giá bán
                    - cell [ref=e478]:
                      - paragraph [ref=e479]:
                        - strong [ref=e480]: Chức năng
                  - row [ref=e481]:
                    - cell [ref=e482]:
                      - paragraph [ref=e483]:
                        - strong [ref=e484]: CPU
                    - cell [ref=e485]:
                      - paragraph [ref=e486]: Từ 1.290.000đ
                    - cell [ref=e487]:
                      - paragraph [ref=e488]: Trung tâm điều khiển được ví như "bộ não" xử lý mọi tác vụ của máy tính.
                  - row [ref=e489]:
                    - cell [ref=e490]:
                      - paragraph [ref=e491]:
                        - strong [ref=e492]: Mainboard
                    - cell [ref=e493]:
                      - paragraph [ref=e494]: Từ 1.590.000đ
                    - cell [ref=e495]:
                      - paragraph [ref=e496]: "\"Hệ thần kinh\" kết nối và giao tiếp giữa các linh kiện."
                  - row [ref=e497]:
                    - cell [ref=e498]:
                      - paragraph [ref=e499]:
                        - strong [ref=e500]: Card màn hình
                    - cell [ref=e501]:
                      - paragraph [ref=e502]: Từ 3.690.000đ
                    - cell [ref=e503]:
                      - paragraph [ref=e504]: "\"Cơ quan thị giác\" xử lý và hiển thị hình ảnh, đồ họa."
                  - row [ref=e505]:
                    - cell [ref=e506]:
                      - paragraph [ref=e507]:
                        - strong [ref=e508]: RAM
                    - cell [ref=e509]:
                      - paragraph [ref=e510]: Từ 690.000đ
                    - cell [ref=e511]:
                      - paragraph [ref=e512]: "\"Trí nhớ ngắn hạn\" để lưu trữ dữ liệu tạm thời cho các tác vụ đang thực hiện."
                  - row [ref=e513]:
                    - cell [ref=e514]:
                      - paragraph [ref=e515]:
                        - strong [ref=e516]: Ổ cứng (SSD/HDD)
                    - cell [ref=e517]:
                      - paragraph [ref=e518]: Từ 135.000đ
                    - cell [ref=e519]:
                      - paragraph [ref=e520]: "\"Trí nhớ dài hạn\" lưu trữ hệ điều hành, phần mềm và dữ liệu."
                  - row [ref=e521]:
                    - cell [ref=e522]:
                      - paragraph [ref=e523]:
                        - strong [ref=e524]: Case máy tính
                    - cell [ref=e525]:
                      - paragraph [ref=e526]: Từ 250.000đ
                    - cell [ref=e527]:
                      - paragraph [ref=e528]: "\"Khung xương\" bảo vệ linh kiện và hỗ trợ tản nhiệt."
                  - row [ref=e529]:
                    - cell [ref=e530]:
                      - paragraph [ref=e531]:
                        - strong [ref=e532]: Nguồn máy tính
                    - cell [ref=e533]:
                      - paragraph [ref=e534]: Từ 390.000đ
                    - cell [ref=e535]:
                      - paragraph [ref=e536]: "\"Trái tim\" cung cấp điện năng cho toàn bộ hệ thống."
                  - row [ref=e537]:
                    - cell [ref=e538]:
                      - paragraph [ref=e539]:
                        - strong [ref=e540]: Tản nhiệt
                    - cell [ref=e541]:
                      - paragraph [ref=e542]: Từ 80.000đ
                    - cell [ref=e543]:
                      - paragraph [ref=e544]: "\"Hệ thống bài tiết\", giảm nhiệt độ CPU/GPU để duy trì hiệu suất."
                  - row [ref=e545]:
                    - cell [ref=e546]:
                      - paragraph [ref=e547]:
                        - strong [ref=e548]: Tổng
                    - cell [ref=e549]:
                      - paragraph [ref=e550]: Từ 8.115.000đ
                    - cell [ref=e551]:
                      - paragraph [ref=e552]: "-"
              - heading [level=4] [ref=e553]:
                - strong [ref=e554]: CPU (Bộ vi xử lý)
              - paragraph [ref=e555]:
                - text: CPU được coi như là "bộ não" của một chiếc PC, giữ vai trò xử lý các tác vụ từ cơ bản như duyệt web cho đến công việc phức tạp như dựng hình 3D hoặc xử lý dữ liệu lớn,... Vậy nên, việc chọn bộ vi xử lý trong quá trình
                - strong [ref=e556]: build máy tính
                - text: là điều cần đặc biệt lưu tâm để đảm bảo thiết bị hoạt động hiệu quả.
              - paragraph [ref=e557]:
                - img "CPU (Bộ vi xử lý)" [ref=e558]
              - paragraph [ref=e559]: Có ba yếu tố cần quan tâm khi chọn CPU gồm số lõi, số luồng và xung nhịp. Trong đó, số lượng lõi, luồng sẽ ảnh hưởng tới hiệu quả thực hiện các tác vụ đa nhiệm hay những ứng dụng nặng. Xung nhịp của CPU sẽ ảnh hưởng tới hiệu năng đơn luồng, thường phục vụ nhu cầu chơi game hoặc sử dụng các ứng dụng đơn giản.
              - paragraph [ref=e560]: Hiện tại, người dùng có thể dễ dàng tìm kiếm các phiên bản bộ xử lý của Intel hoặc AMD. Trong đó, các mẫu CPU Intel Core thường được sử dụng khi tự build PC chơi game, giải trí. Các mẫu CPU AMD Ryzen với hiệu năng đa nhiệm vượt trội sẽ phù hợp để trang bị trên dàn PC dành cho công việc.
              - heading [level=4] [ref=e561]:
                - strong [ref=e562]: Mainboard (Bo mạch chủ)
              - paragraph [ref=e563]: Nếu CPU được coi là bộ não thì mainboard hay bo mạch chủ lại được coi khung xương. Bởi bo mạch chủ có vai trò kết nối các bộ phận riêng lẻ trở thành một hệ thống có tính thống nhất.
              - paragraph [ref=e564]:
                - img "Mainboard (Bo mạch chủ)" [ref=e565]
              - paragraph [ref=e566]: Tuỳ vào loại thùng máy, bộ PC có thể được trang bị nhiều kích thước bo mạch chủ như ATX, Micro-ATX, Mini-ITX,...khi build máy tính. Ngoài ra, socket và chipset cũng là yếu tố cần được quan tâm trên mainboard. Đây là hai tiêu chí quyết định khả năng tương thích với CPU cũng như các tính năng bổ sung như số lượng cổng USB, PCIe,...
              - heading [level=4] [ref=e567]:
                - strong [ref=e568]: Card màn hình
              - paragraph [ref=e569]: Card màn hình là loại linh kiện nâng cao, chịu trách nhiệm xử lý hình ảnh, đồ hoạ và chất lượng hiển thị trên màn hình. VGA không chỉ là linh kiện quan trọng với game thủ mà còn là linh kiện không thể thiếu trong các ngành như AI, blockchain, thiết kế đồ hoạ,...
              - paragraph [ref=e570]:
                - img "VGA/Card màn hình (Nếu không dùng GPU tích hợp)" [ref=e571]
              - paragraph [ref=e572]: Dù có rất nhiều thương hiệu card đồ hoạ rời nhưng trên thị trường, VGA hiện đang được chia ra thành hai dòng sản phẩm chính là NVIDIA GeForce và AMD Radeon. Tuy nhiên, các mẫu card màn hình NVIDIA GeForce lại có được độ phổ biến rộng, giúp việc tìm kiếm sản phẩm phù hợp khi muốn tự build máy tính cá nhân trở nên dễ dàng hơn.
              - heading [level=4] [ref=e573]:
                - strong [ref=e574]: RAM (Bộ nhớ tạm thời)
              - paragraph [ref=e575]: Khi tự build PC, việc chọn RAM sao cho phù hợp cũng là điều cần chú ý tới. Bởi đây là bộ lưu trữ tạm thời, giúp CPU truy cập vào các dữ liệu một cách nhanh chóng. Nhờ đó mà máy tính cũng sẽ nâng cao được tốc độ xử lý và khả năng hoạt động đa nhiệm.
              - paragraph [ref=e576]:
                - img "RAM (Bộ nhớ tạm thời)" [ref=e577]
              - paragraph [ref=e578]: Có hai yếu tố về RAM khi build máy tính cần quan tâm là dung lượng và tốc độ bus. Trong đó, dung lượng tối thiểu mà một chiếc PC cần có ở thời điểm hiện tại là khoảng 8GB. Dung lượng này sẽ đủ để thực hiện các hoạt động giải trí cơ bản và công việc văn phòng. Tuy nhiên, dung lượng lý tưởng mà PC cần sở hữu nên từ 16 - 32GB.
              - paragraph [ref=e579]: Tốc độ bus sẽ ảnh hưởng trực tiếp tới khả năng truyền tải dữ liệu giữa RAM và CPU. Yếu tố này sẽ đặc biệt quan trọng với những người tự build máy tính để sử dụng cho nhu cầu làm việc chuyên nghiệp hay chơi game đồ hoạ.
              - heading [level=4] [ref=e580]:
                - strong [ref=e581]: Ổ cứng (SSD/HDD)
              - paragraph [ref=e582]: Ổ cứng cung cấp không gian để máy tính có thể cài đặt hệ điều hành, phần mềm và lưu trữ dữ liệu cá nhân. Ổ cứng hiện nay được chia ra thành hai dòng sản phẩm là HDD và SSD với dung lượng đa dạng như 128GB, 256GB, 1TB, 2TB,... để lựa chọn khi tự build máy tính.
              - paragraph [ref=e583]:
                - img "Ổ cứng (SSD/HDD)" [ref=e584]
              - paragraph [ref=e585]: Trong đó, ổ cứng SSD với độ bền và tốc độ đọc - ghi cao thường được ưu tiên sử dụng để cài đặt hệ điều hành và phần mềm. Ổ cứng HDD với mức giá phải chăng cùng dung lượng lớn vượt trội lại được ưu tiên để lưu trữ dữ liệu. Ngoài ra, dòng ổ cứng HDD còn là lựa chọn tối ưu để build PC giá rẻ.
              - heading [level=4] [ref=e586]:
                - strong [ref=e587]: Case máy tính (Vỏ thùng máy)
              - paragraph [ref=e588]: Case máy tính được coi như trang phục bên ngoài của một bộ máy tính cá nhân. Vỏ thùng máy ngày nay không chỉ có tác dụng bảo vệ linh kiện mà còn đóng nhiều vai trò khác như hỗ trợ tản nhiệt, nâng cao tính thẩm mỹ cho PC và không gian sử dụng. Bởi vậy khi build máy tính, việc chọn case phù hợp cũng sẽ nâng cao hiệu suất và độ ổn định của PC.
              - paragraph [ref=e589]:
                - img "Case máy tính (Vỏ thùng máy)" [ref=e590]
              - paragraph [ref=e591]: Tương tự như mainboard, case máy tính hiện nay có rất nhiều kích thước để chọn lựa. Ngoài ra, người dùng cũng cần quan tâm tới không gian bên trong thùng máy để đảm bảo được khả năng nâng cấp trong tương lai nếu có nhu cầu sử dụng cao.
              - heading [level=4] [ref=e592]:
                - strong [ref=e593]: Nguồn máy tính (PSU - Power Supply Unit)
              - paragraph [ref=e594]: Nguồn máy tính là linh kiện cung cấp và điều phối năng lượng cho toàn bộ dàn PC. Bộ nguồn của PC không chỉ giúp duy trì khả năng hoạt động ổn định mà còn có vai trò bảo vệ an toàn cho các linh kiện trước những rủi ro về mặt điện áp.
              - paragraph [ref=e595]:
                - img "Nguồn máy tính (PSU - Power Supply Unit)" [ref=e596]
              - paragraph [ref=e597]: Tuỳ vào cấu hình build máy tính, công suất bộ nguồn có thể cân nhắc lựa chọn trong khoảng từ 500W - 850W. Ngoài ra, việc đạt tiêu chuẩn an toàn 80 Plus Bronze/Silver/Gold/Platinum cũng là điều cần có trên một bộ PSU.
              - heading [level=4] [ref=e598]:
                - strong [ref=e599]: Tản nhiệt CPU
              - paragraph [ref=e600]: Tản nhiệt CPU có tác dụng làm mát, giúp bộ xử lý hoạt động ổn định ở cường độ cao trong thời gian dài. Hệ thống làm mát này còn đồng thời giúp kéo dài tuổi thọ cho linh kiện, đặc biệt là với những thiết bị thường xuyên phải chạy các tác vụ nặng.
              - paragraph [ref=e601]:
                - img "Tản nhiệt CPU" [ref=e602]
              - paragraph [ref=e603]: Khi tự build máy tính, người dùng có thể cân nhắc giữa tản khí và tản nước. Trong đó, tản nhiệt khí có mức giá rẻ hơn và rất dễ lắp đặt. Tản nhiệt nước tuy có mức giá cao nhưng lại mang tới khả năng làm mát hiệu quả, phù hợp với những dàn PC cao cấp.
              - heading [level=3] [ref=e604]:
                - strong [ref=e605]: Thiết bị ngoại vi
              - paragraph [ref=e606]: Ngoài các linh kiện bên trong, một bộ PC hoàn chỉnh còn cần tới thiết bị ngoại vi. Đâu là những thiết bị ngoại vi cần phải có khi muốn tự build máy tính?
              - table [ref=e607]:
                - rowgroup [ref=e608]:
                  - row [ref=e609]:
                    - cell [ref=e610]:
                      - paragraph [ref=e611]:
                        - strong [ref=e612]: Thiết bị ngoại vi
                    - cell [ref=e613]:
                      - paragraph [ref=e614]:
                        - strong [ref=e615]: Giá bán
                  - row [ref=e616]:
                    - cell [ref=e617]:
                      - paragraph [ref=e618]:
                        - strong [ref=e619]: Màn hình
                    - cell [ref=e620]:
                      - paragraph [ref=e621]: Từ 1.290.000đ
                  - row [ref=e622]:
                    - cell [ref=e623]:
                      - paragraph [ref=e624]:
                        - strong [ref=e625]: Bàn phím
                    - cell [ref=e626]:
                      - paragraph [ref=e627]: Từ 149.000đ
                  - row [ref=e628]:
                    - cell [ref=e629]:
                      - paragraph [ref=e630]:
                        - strong [ref=e631]: Chuột
                    - cell [ref=e632]:
                      - paragraph [ref=e633]: Từ 75.000đ
                  - row [ref=e634]:
                    - cell [ref=e635]:
                      - paragraph [ref=e636]:
                        - strong [ref=e637]: Tai nghe
                    - cell [ref=e638]:
                      - paragraph [ref=e639]: Từ 140.000đ
                  - row [ref=e640]:
                    - cell [ref=e641]:
                      - paragraph [ref=e642]:
                        - strong [ref=e643]: Loa
                    - cell [ref=e644]:
                      - paragraph [ref=e645]: Từ 220.000đ
                  - row [ref=e646]:
                    - cell [ref=e647]:
                      - paragraph [ref=e648]:
                        - strong [ref=e649]: Tổng
                    - cell [ref=e650]:
                      - paragraph [ref=e651]:
                        - strong [ref=e652]: 1.874.000đ
              - heading [level=4] [ref=e653]:
                - strong [ref=e654]: Màn hình
              - paragraph [ref=e655]: Màn hình là thiết bị ngoại vi không thể thiếu với bất kỳ bộ máy tính để bàn nào. Với sự đa dạng về kích thước, tần số quét và độ phân giải, người dùng sẽ luôn có thể tìm được màn hình phù hợp khi tự build PC giá rẻ.
              - paragraph [ref=e656]:
                - img "Màn hình" [ref=e657]
              - paragraph [ref=e658]: Với một bộ PC để chơi game, tần số quét là tiêu chí cần quan tâm tới khi chọn màn hình. Với các game thủ phổ thông, một chiếc màn hình 120 - 144Hz đã đủ để phục vụ nhu cầu giải trí. Còn với game thủ chuyên nghiệp, màn hình nên có tần số quét 240 - 360Hz.
              - paragraph [ref=e659]: Còn khi tự build máy tính cho mục đích đồ họa, thiết kế, độ phân giải và độ chính xác màu là hai tiêu chí nên được ưu tiên. Để đảm bảo hình ảnh sắc nét, sống động, màn hình nên sở hữu độ phân giải 4K, Delta E < 2 và các không gian màu sRGB, DCI-P3, AdobeRGB.
              - heading [level=4] [ref=e660]:
                - strong [ref=e661]: Bàn phím
              - paragraph [ref=e662]: Ngoài màn hình, bàn phím cũng là thiết bị ngoại vi không thể thiếu trong bất kỳ bộ PC từ cơ bản tới cao cấp nào. Bàn phím sẽ là công cụ hỗ trợ việc nhập dữ liệu, câu lệnh để điều khiển máy tính.
              - paragraph [ref=e663]:
                - img "Bàn phím" [ref=e664]
              - paragraph [ref=e665]: Người làm văn phòng sẽ thường kết hợp các mẫu bàn phím không dây hoặc có thiết kế nhỏ gọn, tiện lợi. Ngược lại, các game thủ sẽ ưu tiên những dòng bàn phím cơ để có được tốc độ phản hồi và độ chính xác cao trong khi thực hiện thao tác điều khiển.
              - heading [level=4] [ref=e666]:
                - strong [ref=e667]: Chuột
              - paragraph [ref=e668]: Nếu như bàn phím có chức năng đưa ra câu lệnh, nhập dữ liệu thì chuột lại là thiết bị giúp người dùng tương tác thuận tiện với máy tính. Tương tự như bàn phím, các mẫu chuột máy tính hiện nay cũng được chia ra thành nhiều dòng sản phẩm nhằm tối ưu cho từng đối tượng như người làm văn phòng, game thủ,…
              - paragraph [ref=e669]:
                - img "Chuột" [ref=e670]
              - paragraph [ref=e671]: Ngoài ra, một số sản phẩm còn sở hữu thiết kế công thái học để mang tới sự thoải mái khi sử dụng trong thời gian dài. Đây sẽ là sự lựa chọn nâng cao nhằm tối ưu hiệu suất sử dụng máy tính.
              - heading [level=4] [ref=e672]:
                - strong [ref=e673]: Tai nghe hoặc loa (Nếu cần âm thanh)
              - paragraph [ref=e674]: Trong quá trình tự build máy tính, người dùng còn có thể trang bị thêm cho bộ PC của mình tai nghe hoặc loa. Đây là những thiết bị ngoại vi quan trọng, giúp nâng cao các trải nghiệm liên quan tới âm thanh như xem phim, nghe nhạc, học trực tuyến,...
              - paragraph [ref=e675]:
                - img "Tai nghe hoặc loa (Nếu cần âm thanh)" [ref=e676]
              - paragraph [ref=e677]: Tai nghe với khả năng tái tạo âm thanh chi tiết sẽ phù hợp với nhu cầu trải nghiệm âm thanh độc lập, riêng tư. Trong khi đó, loa sẽ là lựa chọn lý tưởng để thưởng thức âm thanh trong các không gian rộng hoặc muốn chia sẻ trải nghiệm cùng người khác.
              - heading [level=3] [ref=e678]:
                - strong [ref=e679]: Phụ kiện/Tiện ích khác
              - paragraph [ref=e680]:
                - text: Trong quá trình
                - strong [ref=e681]: build PC
                - text: ", người dùng còn có thể trang bị thêm nhiều phụ kiện và tiện ích khác để trang bị cho chiếc máy tính cá nhân. Dưới đây là một số gợi ý tới từ CellphoneS nhằm giúp nâng cao trải nghiệm trên chiếc máy tính cá nhân."
              - table [ref=e682]:
                - rowgroup [ref=e683]:
                  - row [ref=e684]:
                    - cell [ref=e685]:
                      - paragraph [ref=e686]:
                        - strong [ref=e687]: Phụ kiện tiện ích
                    - cell [ref=e688]:
                      - paragraph [ref=e689]:
                        - strong [ref=e690]: Giá bán
                  - row [ref=e691]:
                    - cell [ref=e692]:
                      - paragraph [ref=e693]:
                        - strong [ref=e694]: Webcam
                    - cell [ref=e695]:
                      - paragraph [ref=e696]: Từ 420.000đ
                  - row [ref=e697]:
                    - cell [ref=e698]:
                      - paragraph [ref=e699]:
                        - strong [ref=e700]: USB Wifi
                        - text: hoặc
                        - strong [ref=e701]: Card mạng LAN
                    - cell [ref=e702]:
                      - paragraph [ref=e703]: Từ 135.000đ hoặc Từ 249.000đ
                  - row [ref=e704]:
                    - cell [ref=e705]:
                      - paragraph [ref=e706]:
                        - strong [ref=e707]: Bộ lưu điện
                    - cell [ref=e708]:
                      - paragraph [ref=e709]: Từ 790.000đ
                  - row [ref=e710]:
                    - cell [ref=e711]:
                      - paragraph [ref=e712]:
                        - strong [ref=e713]: Bộ tin học văn phòng bản quyền
                    - cell [ref=e714]:
                      - paragraph [ref=e715]: Từ 1.690.000đ
                  - row [ref=e716]:
                    - cell [ref=e717]:
                      - paragraph [ref=e718]:
                        - strong [ref=e719]: Tổng
                    - cell [ref=e720]:
                      - paragraph [ref=e721]:
                        - strong [ref=e722]: "-"
              - heading [level=4] [ref=e723]:
                - strong [ref=e724]: Webcam
              - paragraph [ref=e725]: Với nhu cầu làm việc từ xa, học trực tuyến tăng cao, webcam sẽ là món phụ kiện nên cân nhắc trang bị khi tự mình build máy tính. Ngoài ra, webcam cũng sẽ là phụ kiện mà những người làm công việc streaming cần có để đảm bảo mang tới nội dung chất lượng, ổn định cho người xem.
              - paragraph [ref=e726]:
                - img "Webcam"
              - paragraph [ref=e727]: Nếu để gọi video cơ bản, các webcam có độ phân giải HD (720p) - Full HD (1080p) đã đủ để đáp ứng nhu cầu. Còn với công việc livestream yêu cầu hình ảnh chất lượng cao, webcam nên có độ phân giải ở mức 4K (2160p).
              - heading [level=4] [ref=e728]:
                - strong [ref=e729]: USB WiFi hoặc card mạng LAN
              - paragraph [ref=e730]: Tùy vào nhu cầu sử dụng mà người dùng nên trang bị thêm cho chiếc PC của mình card mạng LAN hoặc USB WiFi. USB WiFi tuy mang tới sự tiện lợi nhưng lại bị phụ thuộc vào băng tần của bộ phát mạng và vị trí đặt thiết bị.
              - paragraph [ref=e731]:
                - img "USB WiFi hoặc card mạng LAN"
              - paragraph [ref=e732]: Đối với game thủ hoặc nhà sáng tạo nội dung, bộ PC nên được ưu tiên trang bị card mạng LAN để có được tốc độ truyền tải cao cùng tính ổn định. Tuy nhiên, việc đi dây để sử dụng cổng mạng LAN sẽ gây bất tiện trong quá trình bố trí và di chuyển PC.
              - heading [level=4] [ref=e733]:
                - strong [ref=e734]: Bộ lưu điện (UPS)
              - paragraph [ref=e735]: Tuy không còn quá phổ biến nhưng bộ lưu điện cũng là một phụ kiện có thể trang bị cho PC. Với chức năng cung cấp nguồn điện dự phòng, bộ lưu điện sẽ giảm thiểu rủi ro liên quan tới hỏng phần cứng do nguồn cấp năng lượng bị cắt đột ngột.
              - paragraph [ref=e736]:
                - img "Bộ lưu điện (UPS)"
              - paragraph [ref=e737]: Nhờ việc cung cấp năng lượng dự phòng cho máy tính khi mất điện, người dùng cũng có đủ thời gian để sao lưu và hạn chế mất các dữ liệu quan trọng. Ngoài ra, một số mẫu UPS còn sở hữu khả năng ổn áp dòng điện, giúp phần cứng của PC được bảo vệ an toàn khi nguồn cấp năng lượng không ổn định.
              - heading [level=4] [ref=e738]:
                - strong [ref=e739]: Bộ phần mềm tin học văn phòng
              - paragraph [ref=e740]: Khi build PC, nhiều người thường chỉ tập trung vào cấu hình phần cứng mà quên mất tầm quan trọng của phần mềm văn phòng. Một bộ Microsoft Office bản quyền giúp máy hoạt động ổn định, bảo mật và hỗ trợ đầy đủ công cụ Word, Excel, PowerPoint phục vụ học tập và công việc.
              - paragraph [ref=e741]: Bạn có thể Office 365 Personal chỉ 28.000đ/tháng là lựa chọn tiết kiệm, phù hợp khi mua nhóm 5 người. Nếu bạn muốn sử dụng lâu dài mà không cần gia hạn hàng năm, Office 2024 bản quyền vĩnh viễn là lựa chọn đáng đầu tư.
              - heading [level=2] [ref=e742]:
                - strong [ref=e743]: Lợi ích của việc build máy tính
              - paragraph [ref=e744]:
                - text: So với chọn mua một bộ máy tính có sẵn, việc
                - strong [ref=e745]: tự build máy tính
                - text: "mang lại những lợi ích gì? Dưới đây là những lợi ích của việc tự lắp ráp một chiếc máy tính cá nhân:"
              - heading [level=3] [ref=e746]:
                - strong [ref=e747]: Tiết kiệm chi phí
              - paragraph [ref=e748]: Việc tự build máy tính sẽ giúp người dùng tiết kiệm được rất nhiều chi phí. Lý do đầu tiên đó là việc lắp ráp một chiếc máy tính sẽ giúp tối ưu hiệu năng theo đúng nhu cầu sử dụng thực tế. Đây là điều mà các mẫu PC được lắp ráp sẵn khó có thể đáp ứng được.
              - paragraph [ref=e749]:
                - img "Lợi ích của việc build PC máy tính"
              - paragraph [ref=e750]:
                - text: Ngoài ra, quá trình
                - strong [ref=e751]: tự build PC
                - text: còn đem đến sự chủ động trong việc lựa chọn các linh kiện tới từ nhiều thương hiệu, từ phổ thông cho tới cao cấp. Nhờ đó, người dùng sẽ luôn tìm được những linh kiện phần cứng, thiết bị ngoại vi, phụ kiện phù hợp với điều kiện kinh tế.
              - heading [level=3] [ref=e752]:
                - strong [ref=e753]: Cấu hình mạnh, hiệu năng mượt mà hơn
              - paragraph [ref=e754]: Một trong những ưu điểm lớn nhất của việc tự build máy tính đó là khả năng tối ưu hiệu năng theo nhu cầu. Điều này đồng nghĩa với việc người dùng sẽ luôn sở hữu cho mình một chiếc máy với cấu hình mạnh mẽ để có được hiệu năng mượt mà trong công việc và quá trình giải trí.
              - paragraph [ref=e755]:
                - img "Lợi ích của việc build PC máy tính"
              - paragraph [ref=e756]: Ngoài các lựa chọn phần cứng phổ biến, người dùng sẽ có cơ hội trang bị cho chiếc PC cá nhân những dòng CPU, VGA, mainboard,...thế hệ mới. Không chỉ dừng ở đó, người dùng cũng có thể chủ động lựa chọn màn hình, bàn phím, chuột, tai nghe,...
              - heading [level=3] [ref=e757]:
                - strong [ref=e758]: Có thể cá nhân hóa theo sở thích
              - paragraph [ref=e759]: Việc tự build máy tính còn mang tính cá nhân hóa cao khi người dùng có thể tùy chỉnh thiết kế và cấu hình theo sở thích cá nhân. Sự thay đổi ở đây không chỉ trong cấu hình mà còn cả ngoại hình của máy tính. Người dùng sẽ dễ dàng lựa chọn các linh kiện phần cứng được tích hợp LED RGB để nâng cao tính thẩm mỹ cho bộ máy tính.
              - paragraph [ref=e760]:
                - img "Lợi ích của việc build PC máy tính"
              - paragraph [ref=e761]: Thông qua việc chọn lựa case máy tính, bộ PC sẽ được thể hiện đa dạng phong cách cũng như được tối ưu về khả năng tản nhiệt. Ngoài ra, một số dòng mainboard còn được tối ưu cho nhu cầu DIY để người dùng chủ động lắp đặt thêm đèn LED, phụ kiện cho máy tính.
              - heading [level=2] [ref=e762]:
                - strong [ref=e763]: Kinh nghiệm Build máy tính giá rẻ, phù hợp
              - paragraph [ref=e764]:
                - text: Việc
                - strong [ref=e765]: tự xây dựng cấu hình PC
                - text: giá rẻ tuy mang lại nhiều lợi ích nhưng cũng yêu cầu phải có những kinh nghiệm nhất định. Hãy tham khảo những chia sẻ dưới đây của CellphoneS để có thêm kinh nghiệm trong việc cấu hình một dàn PC giá rẻ, phù hợp nhu cầu nhé!
              - heading [level=3] [ref=e766]:
                - strong [ref=e767]: Xác định nhu cầu, ngân sách
              - paragraph [ref=e768]: Để sở hữu bộ PC giá rẻ, phù hợp, người dùng cần xác định rõ nhu cầu sử dụng máy tính vào mục đích gì. Đồng thời, việc xác định nhu cầu còn giúp người dùng lựa chọn những linh kiện phù hợp với ngân sách.
              - paragraph [ref=e769]: Với nhu cầu học tập và làm việc văn phòng, dàn PC sẽ cần sở hữu bộ xử lý có từ 4 nhân trở lên để hỗ trợ đa nhiệm cơ bản. PC chơi game nhẹ lại cần được trang bị CPU có từ 4 tới 6 nhân cùng VGA tầm trung. Riêng nhu cầu livestream, đồ hoạ, bộ PC sẽ cần CPU mạnh hơn (6-8 nhân) cùng card màn hình có hiệu suất cao.
              - paragraph [ref=e770]:
                - img "Kinh nghiệm Build PC giá rẻ, phù hợp"
              - paragraph [ref=e771]: "Ngoài ra, người dùng cũng có thể tối ưu hiệu năng cho chiếc PC tự build bằng cách phân chia ngân sách. Giả sử ngân sách build máy tính là 10 triệu, người dùng có thể lựa chọn linh kiện như sau:"
              - list [ref=e772]:
                - listitem [ref=e773]:
                  - paragraph [ref=e774]: 40% ngân sách (4 triệu) cho CPU và mainboard
                - listitem [ref=e775]:
                  - paragraph [ref=e776]: 25% ngân sách (2.5 triệu) cho RAM và ổ cứng
                - listitem [ref=e777]:
                  - paragraph [ref=e778]: 25% ngân sách (2.5 triệu) cho GPU (Đối với PC chơi game, đồ hoạ)
                - listitem [ref=e779]:
                  - paragraph [ref=e780]: 10% ngân sách (1 triệu) cho case và PSU, tản nhiệt
              - paragraph [ref=e781]: Người dùng cũng có thể tận dụng những linh kiện cũ như RAM, ổ cứng, bộ nguồn,...của bộ PC cũ. Nhờ việc chỉ nâng cấp những thành phần “nút thắt cổ chai”, người dùng sẽ vừa có thể nâng cao hiệu năng cho máy tính, vừa tiết kiệm chi phí cho việc trang bị linh kiện mới.
              - heading [level=3] [ref=e782]:
                - strong [ref=e783]: Chọn lựa linh kiện chất lượng
              - paragraph [ref=e784]:
                - text: Việc lựa chọn linh kiện chất lượng khi
                - strong [ref=e785]: build PC
                - text: không chỉ giúp bộ máy chạy ổn định mà còn đồng thời hạn chế hư hỏng, tối ưu chi phí và thời gian sửa chữa. Đầu tiên, cần đảm bảo rằng CPU và mainboard tương thích tốt với nhau bằng cách kiểm tra thông số socket, chipset của các sản phẩm này.
              - paragraph [ref=e786]: Ngoài ra, mainboard được sử dụng cũng nên có hỗ trợ RAM có tốc độ bus cao và các phiên bản PCIe mới. Điều này sẽ giúp việc nâng cấp cấu hình sau một khoảng thời gian sử dụng được dễ dàng hơn.
              - paragraph [ref=e787]:
                - img "Kinh nghiệm Build PC giá rẻ, phù hợp"
              - paragraph [ref=e788]: Tiếp đến, RAM và ổ cứng SSD của dàn PC nên tới từ các thương hiệu uy tín như Samsung, Kingston, Crucial, WD,...Và để an toàn hơn, các linh kiện này cũng nên được hỗ trợ bảo hành tối thiểu 3 năm.
              - paragraph [ref=e789]:
                - text: Bộ nguồn cũng là một bộ phận quan trọng nhưng thường ít được chú ý đến khi
                - strong [ref=e790]: tự build máy tính
                - text: . Bất cứ sự không ổn định nào trong nguồn điện cũng có thể khiến linh kiện bị hư hỏng. Bởi vậy, bộ nguồn không nên chỉ có công suất phù hợp cấu hình mà còn cần được cấp chứng nhận 80 Plus.
              - paragraph [ref=e791]:
                - img "Kinh nghiệm Build PC giá rẻ, phù hợp"
              - paragraph [ref=e792]: Đối với card màn hình, người dùng có thể lựa chọn cả những sản phẩm đã qua sử dụng nhưng vẫn còn bảo hành để tối ưu chi phí. Cuối cùng, về tản nhiệt, người dùng có thể cân nhắc các lựa chọn quạt kèm case hay tản khí giá rẻ như Cooler Master Hyper 212, Noctua NH-U12S SE-AM4,...
              - heading [level=3] [ref=e793]:
                - strong [ref=e794]: Lắp ráp linh kiện đúng cách
              - paragraph [ref=e795]: Ngoài kinh nghiệm lựa chọn, kinh nghiệm lắp ráp các linh kiện đúng cách để PC hoạt động ổn định cũng là điều cần biết. Quá trình tự build máy tính cần chuẩn bị một không gian bằng phẳng và sạch sẽ, hạn chế tối đa bụi bẩn, tĩnh điện. Ngoài ra, một chiếc tuốc nơ vít từ tính cũng sẽ giúp việc build PC giá rẻ diễn ra dễ dàng hơn.
              - paragraph [ref=e796]:
                - img "Lắp ráp linh kiện đúng cách"
              - paragraph [ref=e797]: Trong quá trình lắp tản nhiệt CPU, người dùng cần thoa thêm một lớp keo tản nhiệt phía trên bề mặt bộ xử lý. Bằng cách cho một chấm keo nhỏ vào giữa, keo tản nhiệt sẽ tự động trải đều bề mặt bộ xử lý khi siết và cố định CPU.
              - paragraph [ref=e798]: Trước khi hoàn tất việc lắp đặt, máy tính cần được thực hiện POST test (Kiểm tra máy lần đầu) bằng cách lắp CPU, RAM, VGA, PSU và kết nối với màn hình để chạy BIOS. Nhờ vậy, các linh kiện sẽ được xác định có hoạt động tốt hay không để tránh gây ảnh hưởng tới toàn bộ hệ thống.
              - paragraph [ref=e799]:
                - img "Lắp ráp linh kiện đúng cách"
              - paragraph [ref=e800]: Sau khi xác nhận các bộ phận hoạt động tốt, PC cần được cài đặt hệ điều hành và cập nhật driver, BIOS mới nhất để hệ thống chạy ổn định. Điều này giúp máy tính tiếp cận được với các tính năng mới để tối ưu hiệu năng.
              - paragraph [ref=e801]: Hệ thống dây cáp cũng cần được quản lý gọn gàng để tối ưu luồng không khí bên trong case. Để kiểm tra hiệu năng và nhiệt độ, người dùng có thể sử dụng các phần mềm như FurMark hay Prime95. Nhiệt độ hoạt động ổn định của CPU/GPU sẽ ở dưới 75℃.
              - heading [level=2] [ref=e802]:
                - strong [ref=e803]: Hướng dẫn cấu hình PC đúng nhu cầu
              - paragraph [ref=e804]:
                - text: Làm sao để có thể build máy tính theo đúng nhu cầu sử dụng? Tham khảo ngay những chia sẻ dưới đây của CellphoneS để biết cách
                - strong [ref=e805]: tự build máy tính
                - text: "phù hợp:"
              - heading [level=3] [ref=e806]:
                - strong [ref=e807]: Build máy tính Gaming
              - paragraph [ref=e808]:
                - text: Khi tự build PC gaming, có hai yếu tố chính cần quan tâm đến hiệu năng xử lý đơn luồng và khả năng đồ họa. Để có được tốc độ xử lý đa nhiệm tốt, dàn
                - link [ref=e809] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/may-tinh-de-ban/pc-gaming.html
                  - strong [ref=e810]: PC gaming
                - text: cần phải được trang bị CPU có tối thiểu 4 - 6 nhân. Còn với nhu cầu chơi game cấu hình cao, CPU mà máy tính sở hữu cần có 6 - 8 nhân.
              - paragraph [ref=e811]:
                - img "Build PC Gaming"
              - paragraph [ref=e812]: Ngoài ra, dàn PC cũng sẽ cần được trang bị các dòng card màn hình rời tầm trung nếu nhu cầu chỉ dừng ở các tựa game nhẹ. Tuy nhiên, để có được trải nghiệm tuyệt vời trong quá trình giải trí, máy tính cần sở hữu các phiên bản VGA cao cấp, với kiến trúc tiên tiến cùng dung lượng bộ nhớ lớn.
              - heading [level=3] [ref=e813]:
                - strong [ref=e814]: Build máy tính đồ hoạ
              - paragraph [ref=e815]:
                - text: PC phục vụ đồ hoạ sẽ đồng thời phải có được khả năng đa nhiệm cùng đồ hoạ vượt trội. Chính bởi vậy, để
                - strong [ref=e816]: build máy tính đồ hoạ
                - text: ", người dùng sẽ cần lựa chọn các phiên bản CPU và VGA cao cấp. Kèm theo đó là dung lượng RAM và bộ nhớ lớn, giúp việc lưu trữ và thực hiện đa nhiệm trở nên nhanh chóng, dễ dàng hơn."
              - paragraph [ref=e817]:
                - img "Build PC đồ hoạ"
              - paragraph [ref=e818]: Để phục vụ cho công việc liên quan tới đồ hoạ, dàn PC cũng cần được tích hợp thêm màn hình có độ phân giải 2K đến 4K, hỗ trợ các không gian màu chuyên nghiệp. Điều này sẽ giúp hình ảnh luôn có được độ chi tiết, sống động và thể hiện được trọn vẹn ý tưởng của nhà sáng tạo.
              - heading [level=3] [ref=e819]:
                - strong [ref=e820]: Build máy tính văn phòng
              - paragraph [ref=e821]: Trái ngược với PC gaming, dàn PC văn phòng lại ưu tiên hiệu năng ổn định, tiết kiệm điện và xử lý các tác vụ cơ bản. Bởi vậy, thay vì lựa chọn các dòng CPU có xung nhịp lớn, việc build máy tính văn phòng sẽ ưu tiên lựa chọn bộ xử lý có nhiều nhân và luồng.
              - paragraph [ref=e822]:
                - img "Build PC Văn phòng"
              - paragraph [ref=e823]:
                - text: Và để nâng cao tốc độ xử lý đa nhiệm, dung lượng RAM cũng là điều cần quan tâm khi
                - strong [ref=e824]: tự build PC
                - text: giá rẻ văn phòng. Dung lượng RAM mà PC cần có tối thiểu là 8GB. Tuy nhiên, để phù hợp xử lý khối lượng lớn dữ liệu, dàn PC giá rẻ này nên sở hữu khoảng 16GB RAM.
              - heading [level=2] [ref=e825]:
                - strong [ref=e826]: Hướng dẫn build máy tính theo tầm giá
              - paragraph [ref=e827]:
                - text: Ngoài việc
                - strong [ref=e828]: build cấu hình PC
                - text: dựa vào nhu cầu, khách hàng còn có thể build máy tính theo tầm giá. Dưới đây là một số gợi ý
                - strong [ref=e829]: xây dựng cấu hình PC
                - text: "dựa vào phân khúc giá để khách hàng có lựa chọn phù hợp:"
              - heading [level=3] [ref=e830]:
                - strong [ref=e831]: Build máy tính học sinh, sinh viên
              - paragraph [ref=e832]: Máy tính dành cho học sinh, sinh viên được sử dụng cho các mục đích phổ thông như làm việc văn phòng, học online và giải trí nhẹ nhàng. Chính bởi điều này mà chi phí để build máy tính cho học sinh, sinh viên cũng không quá cao, chỉ trong khoảng 6 - 10 triệu đồng.
              - paragraph [ref=e833]:
                - img "Build PC học sinh, sinh viên"
              - paragraph [ref=e834]: Trong khoảng giá này, chiếc PC giá rẻ vẫn được trang bị các phiên bản CPU thế hệ mới của dòng Intel Core i3 hay Ryzen 3. Để có được khả năng đa nhiệm ổn định, PC nên được trang bị tối thiểu 8GB RAM. Một ổ cứng SSD có dung lượng 240 - 512GB sẽ giúp việc cài đặt phần mềm, lưu trữ dữ liệu cá nhân được thực hiện thoải mái hơn.
              - paragraph [ref=e835]:
                - text: Với yêu cầu xử lý đồ hoạ không quá cao, dàn PC có thể tận dụng GPU tích hợp cùng bộ xử lý. Điều này sẽ đồng thời giúp quá trình
                - strong [ref=e836]: tự build PC giá rẻ
                - text: .
              - heading [level=3] [ref=e837]:
                - strong [ref=e838]: Xây dựng cấu hình PC tầm trung
              - paragraph [ref=e839]: Để sở hữu dàn PC vừa có thể làm việc, vừa có thể chơi các tựa game như Dota 2, Valorant, Liên Minh Huyền Thoại,...ngân sách build máy tính tầm trung nên từ 11 - 20 triệu đồng. Bởi với mức ngân sách này, PC sẽ được trang bị cấu hình đủ mạnh để xử lý tốt các tác vụ chỉnh sửa video, đồ hoạ 2D hay chơi game với độ phân giải Full HD.
              - paragraph [ref=e840]: Bộ máy tính nên được trang bị các phiên bản chip Intel Core i5 hoặc Ryzen 5. Kèm theo đó là 16GB RAM để đảm bảo dàn PC chạy đa nhiệm mượt mà. Với nhu cầu sử dụng cao hơn, PC cần được lắp đặt ổ cứng SSD có dung lượng 512GB trở lên.
              - paragraph [ref=e841]:
                - img "Build PC tầm trung"
              - paragraph [ref=e842]:
                - text: Với nhu cầu đồ hoạ tầm trung, các dòng card đồ hoạ như GeForce GTX 1650, GeForce RTX 3050,...nên được đầu tư khi lựa chọn linh kiện
                - strong [ref=e843]: xây dựng cấu hình PC
                - text: . Phiên bản máy tính này sẽ là sự lựa chọn linh hoạt cho cả học sinh, sinh viên và người làm sáng tạo, game thủ phổ thông.
              - heading [level=3] [ref=e844]:
                - strong [ref=e845]: Build PC “xịn”
              - paragraph [ref=e846]:
                - text: Để tự build máy tính “xịn”, có cấu hình đủ mạnh để chơi game nặng, dựng phim, livestream hay làm các tác vụ chuyên sâu khác, bộ PC cần có mức giá từ 25 - 40 triệu đồng. Ở phân khúc cao cấp này, mức giá
                - strong [ref=e847]: tự build máy tính
                - text: sẽ còn có thể cao hơn tùy vào nhu cầu thực tế của từng người.
              - paragraph [ref=e848]: Dàn PC nên được trang bị các phiên bản chip Intel Core i7/i9 hoặc Ryzen 7/9, kết hợp cùng tối thiểu 32GB RAM để có khả năng xử lý nhiều tác vụ nặng cùng lúc. Ổ cứng nên lựa chọn là SSD NVMe tốc độ cao nhằm rút ngắn thời gian tải phần mềm, game.
              - paragraph [ref=e849]:
                - img "Build PC “xịn”"
              - paragraph [ref=e850]: Về đồ hoạ, dàn PC cần được đầu tư các dòng card màn hình cao cấp như GeForce RTX 4060/4070,...Ngoài ra, máy tính nên được trang bị thêm các loại tản nhiệt nước AIO, tản khí lớn và bộ nguồn công suất cao.
              - heading [level=2] [ref=e851]:
                - strong [ref=e852]: Hướng dẫn cách lắp đặt PC hiệu quả
              - paragraph [ref=e853]: "Việc lắp ráp máy tính cần được thực hiện một cách cẩn trọng và đúng kỹ thuật để đảm bảo sự an toàn, hiệu quả vận hành. Dưới đây là các bước hướng dẫn chi tiết cách tự lắp dàn PC:"
              - list [ref=e854]:
                - listitem [ref=e855]:
                  - paragraph [ref=e856]: "Bước 1: Chuẩn bị các dụng cụ cần thiết như tua vít, kìm,..."
                - listitem [ref=e857]:
                  - paragraph [ref=e858]: "Bước 2: Kiểm tra và đảm bảo đã chuẩn bị đầy đủ các linh kiện phần cứng cần có"
                - listitem [ref=e859]:
                  - paragraph [ref=e860]: "Bước 3: Lắp CPU, RAM và VGA (Nếu có) vào mainboard"
                - listitem [ref=e861]:
                  - paragraph [ref=e862]: "Bước 4: Lắp mainboard vào bên trong case máy tính"
                - listitem [ref=e863]:
                  - paragraph [ref=e864]: "Bước 5: Gắn bộ nguồn (PSU) vào đúng vị trí trong case và cố định bằng các vít đi kèm"
                - listitem [ref=e865]:
                  - paragraph [ref=e866]: "Bước 6: Lắp ổ cứng vào các khay chứa và kết nối với bo mạch chủ bằng cáp SATA hoặc NVMe"
                - listitem [ref=e867]:
                  - paragraph [ref=e868]: "Bước 7: Kết nối các linh kiện với mainboard bằng dây cáp và sắp xếp gọn gàng để tăng tính thẩm mỹ và khả năng lưu thông không khí"
                - listitem [ref=e869]:
                  - paragraph [ref=e870]: "Bước 8: Kiểm tra lần cuối, kết nối PSU với nguồn điện và khởi động"
                - listitem [ref=e871]:
                  - paragraph [ref=e872]: "Bước 9: Liên kết PC với các thiết bị ngoại vi và cài đặt hệ điều hành để bắt đầu sử dụng"
              - paragraph [ref=e873]:
                - img "Hướng dẫn cách lắp đặt PC hiệu quả"
              - heading [level=2] [ref=e874]:
                - strong [ref=e875]: Cần lưu ý điều gì khi tự build PC tại nhà?
              - paragraph [ref=e876]: "Việc build máy tính tại nhà cần lưu ý những điều gì? Dưới đây là một số lưu ý quan trọng mà người đọc cần biết trước khi tự lắp ráp dàn PC tại nhà:"
              - list [ref=e877]:
                - listitem [ref=e878]:
                  - paragraph [ref=e879]: "Chuẩn bị đầy đủ: Các bộ phận như CPU, mainboard, RAM, ổ cứng,...cần được chuẩn bị đầy đủ để máy tính hoạt động ổn định. Đồng thời, người lắp đặt cũng cần chuẩn bị thêm dụng cụ và không gian phù hợp cho việc lắp PC"
                - listitem [ref=e880]:
                  - paragraph [ref=e881]:
                    - text: "Lắp ráp cẩn thận và tuần tự: Quá trình t"
                    - strong [ref=e882]: ự xây dựng cấu hình PC
                    - text: nên được thực hiện tuần tự. Các bộ phận cần được lắp đặt vào mainboard và case trước khi kết nối nguồn điện. Ngoài ra, dàn PC cũng cần chạy POST test để đảm bảo các bộ phận hoạt động ổn định
                - listitem [ref=e883]:
                  - paragraph [ref=e884]: "Lựa chọn nơi mua uy tín: Những đơn vị lớn như CellphoneS không chỉ cung cấp sản phẩm chính hãng mà còn có đội ngũ kỹ thuật viên luôn sẵn sàng hỗ trợ. Kèm theo đó là chính sách bảo hành minh bạch cùng các chế độ hậu mãi giúp khách hàng an tâm hơn trong quá trình lắp dàn PC"
              - paragraph [ref=e885]:
                - img "Cần lưu ý điều gì khi tự build PC tại nhà"
              - heading [level=2] [ref=e886]:
                - strong [ref=e887]: Build PC giá rẻ, cấu hình mạnh tại CellphoneS
              - paragraph [ref=e888]:
                - text: CellphoneS đang phân phối đa dạng các loại phần cứng, linh kiện, phụ kiện máy tính chính hãng. Kèm theo đó là đội ngũ hỗ trợ viên giàu kinh nghiệm, luôn sẵn sàng tư vấn để giúp khách hàng
                - strong [ref=e889]: build máy tính
                - text: theo đúng nhu cầu của bản thân.
              - paragraph [ref=e890]:
                - img "Build PC giá rẻ, cấu hình mạnh tại CellphoneS"
              - paragraph [ref=e891]: Khách hàng sẽ có thể sở hữu dàn PC giá rẻ thông qua các sự kiện khuyến mãi, chiết khấu hội viên, hỗ trợ trả góp,... tại CellphoneS. Ngoài ra, dàn PC của khách hàng sẽ còn được CellphoneS hỗ trợ lắp đặt miễn phí tại cửa hàng.
              - heading "Câu hỏi thường gặp" [level=2] [ref=e892]
              - heading "Tự build PC có khó không?" [level=3] [ref=e893]
              - paragraph [ref=e894]: Không quá khó nếu bạn đã tìm hiểu trước về các linh kiện cơ bản và quy trình lắp ráp. Hiện nay có nhiều hướng dẫn chi tiết giúp người mới tự build PC dễ dàng hơn. Tuy nhiên, cần cẩn thận khi lắp CPU, RAM, tản nhiệt và đấu nối dây nguồn để tránh hư hỏng linh kiện.
              - heading "Nên mua linh kiện cũ hay mới để tiết kiệm?" [level=3] [ref=e895]
              - paragraph [ref=e896]: Nếu ngân sách hạn chế, bạn có thể cân nhắc một số linh kiện cũ như CPU, RAM hoặc card đồ họa từ nguồn uy tín để tiết kiệm chi phí. Tuy nhiên, linh kiện mới vẫn là lựa chọn an toàn hơn nhờ chế độ bảo hành đầy đủ, tuổi thọ cao và ít rủi ro phát sinh trong quá trình sử dụng.
              - heading "Làm sao để kiểm tra các linh kiện PC định mua có tương thích với nhau không?" [level=3] [ref=e897]
              - paragraph [ref=e898]: Hãy kiểm tra các yếu tố như socket CPU và bo mạch chủ, chuẩn RAM được hỗ trợ, kích thước case, công suất nguồn và khả năng tương thích của card đồ họa. Ngoài ra, bạn có thể sử dụng các công cụ kiểm tra cấu hình trực tuyến hoặc nhờ nhân viên kỹ thuật tư vấn trước khi mua linh kiện.
            - generic [ref=e899]: Xem thêm
          - generic [ref=e904]:
            - generic [ref=e905]:
              - paragraph [ref=e906]: Hỏi và đáp
              - generic [ref=e907]:
                - img "cps ant icon" [ref=e908]
                - generic [ref=e909]:
                  - paragraph [ref=e911]: Hãy đặt câu hỏi cho chúng tôi
                  - paragraph [ref=e912]: CellphoneS sẽ phản hồi trong vòng 1 giờ. Nếu Quý khách gửi câu hỏi sau 22h, chúng tôi sẽ trả lời vào sáng hôm sau. Thông tin có thể thay đổi theo thời gian, vui lòng đặt câu hỏi để nhận được cập nhật mới nhất!
                  - generic [ref=e914]:
                    - textbox "Viết câu hỏi của bạn tại đây" [ref=e915]
                    - button "Gửi câu hỏi" [ref=e916] [cursor=pointer]
            - generic [ref=e920]:
              - paragraph: CellphoneS sẽ trả lời trong 1 giờ (sau 22h, phản hồi vào sáng hôm sau). Một số thông tin có thể thay đổi, Quý khách hãy đặt câu hỏi để được cập nhật mới nhất.
              - generic [ref=e921]:
                - generic [ref=e923]:
                  - generic [ref=e924]:
                    - generic [ref=e925]:
                      - generic [ref=e926]: H
                      - paragraph [ref=e928]: Huỳnh Hữu Phát
                    - generic [ref=e929]: 1 tuần trước
                  - generic [ref=e933]:
                    - paragraph [ref=e935]: Build mình bộ pc tone trắng, màn hình hồng cho nữ. Dùng để làm việc và chơi game. Tài chính 30tr chưa kèm bàn phím và chuột. Lắp trong hôm nay luôn đc kh shop
                    - button "Phản hồi" [ref=e936] [cursor=pointer]
                    - generic [ref=e940]: Thu gọn phản hồi
                  - generic [ref=e947]:
                    - generic [ref=e948]:
                      - generic [ref=e949]:
                        - paragraph [ref=e955]: Quản trị viên
                        - generic [ref=e956]: QTV
                      - generic [ref=e957]: 1 tuần trước
                    - generic [ref=e961]:
                      - generic [ref=e962]: Xin chào anh Phát,
                      - generic [ref=e964]: Dạ em xin phép chuyển thông tin đến bộ phận liên quan. Mình chờ nghe máy tư vấn thêm thông tin trong 60 phút qua số *****929 ạ.
                      - button "Phản hồi" [ref=e966] [cursor=pointer]
                - generic [ref=e971]:
                  - generic [ref=e972]:
                    - generic [ref=e973]:
                      - generic [ref=e974]: "N"
                      - paragraph [ref=e976]: NGUYỄN ĐỨC TRÌNH
                    - generic [ref=e977]: 1 tuần trước
                  - generic [ref=e981]:
                    - paragraph [ref=e983]: giúp mình biuld pc+màn hình 27inch dùng cho ks xây dựng. đo bốc autocad, sketchup, tin văn phòng khoảng giá 25tr
                    - button "Phản hồi" [ref=e984] [cursor=pointer]
                    - generic [ref=e988]: Thu gọn phản hồi
                  - generic [ref=e995]:
                    - generic [ref=e996]:
                      - generic [ref=e997]:
                        - paragraph [ref=e1003]: Quản trị viên
                        - generic [ref=e1004]: QTV
                      - generic [ref=e1005]: 1 tuần trước
                    - generic [ref=e1009]:
                      - generic [ref=e1010]: Chào Anh Trình
                      - generic [ref=e1012]: Dạ em đã tiếp nhận thông tin và chuyển đến bộ phận PC sẽ liên hệ hỗ trợ mình qua SĐT *****0 trong vòng 60p. Mình hỗ trợ lắng nghe cuộc gọi đến giúp em nhé
                      - button "Phản hồi" [ref=e1014] [cursor=pointer]
                - generic [ref=e1019]:
                  - generic [ref=e1020]:
                    - generic [ref=e1021]:
                      - generic [ref=e1022]: "N"
                      - paragraph [ref=e1024]: Nguyễn Bá Minh Khải
                    - generic [ref=e1025]: 1 tháng trước
                  - generic [ref=e1029]:
                    - paragraph [ref=e1031]: Với các linh kiện như v thì giá khoản bao nhiêu ạ
                    - paragraph [ref=e1033]: PSU AcBel 400–450WRAM 16GB DDR3 (2×8GB)SSD 120–128GB SATACPU i5-4590Mainboard H81
                    - button "Phản hồi" [ref=e1034] [cursor=pointer]
                    - generic [ref=e1038]: Thu gọn phản hồi
                  - generic [ref=e1045]:
                    - generic [ref=e1046]:
                      - generic [ref=e1047]:
                        - paragraph [ref=e1053]: Quản trị viên
                        - generic [ref=e1054]: QTV
                      - generic [ref=e1055]: 1 tháng trước
                    - generic [ref=e1059]:
                      - generic [ref=e1060]: Xin chào Anh Khai ạ!
                      - generic [ref=e1062]: Dạ về thông tin sản phẩm này, không biết mình ở khu vực nào, *****863 em báo cửa hàng kiểm tra và tư vấn cụ thể đến mình trong 60ph ạ
                      - generic [ref=e1064]: Thân mến!
                      - button "Phản hồi" [ref=e1066] [cursor=pointer]
                - generic [ref=e1071]:
                  - generic [ref=e1072]:
                    - generic [ref=e1073]:
                      - generic [ref=e1074]: Q
                      - paragraph [ref=e1076]: Quang Vu Nguyen
                    - generic [ref=e1077]: 2 tháng trước
                  - generic [ref=e1081]:
                    - paragraph [ref=e1083]: Build PC tại của hàng thì khoản bảo nhiều ngày mới nhận hàng vậy shop?
                    - button "Phản hồi" [ref=e1084] [cursor=pointer]
                    - generic [ref=e1088]: Thu gọn phản hồi
                  - generic [ref=e1095]:
                    - generic [ref=e1096]:
                      - generic [ref=e1097]:
                        - paragraph [ref=e1103]: Quản trị viên
                        - generic [ref=e1104]: QTV
                      - generic [ref=e1105]: 2 tháng trước
                    - generic [ref=e1109]:
                      - generic [ref=e1110]: Chào Anh Quang,
                      - generic [ref=e1112]: Dạ build PC bên em có chi nhánh chuyển build PC gửi về chi nhánh cho mình ạ. Chuyển từ 3-5 ngày không tính ngày lên đơn ạ.
                      - generic [ref=e1114]: Dạ trường hợp mình em xin phép chuyển thông tin đến bộ phận liên quan, Các bạn sẽ liên hệ tư vấn mình trong 60 phút qua sdt *****931. Mong mình hỗ trợ em chờ nghe điện thoại nhé ạ
                      - button "Phản hồi" [ref=e1116] [cursor=pointer]
                - generic [ref=e1121]:
                  - generic [ref=e1122]:
                    - generic [ref=e1123]:
                      - generic [ref=e1124]: M
                      - paragraph [ref=e1126]: Mạnh Hoàng Nguyễn
                    - generic [ref=e1127]: 2 tháng trước
                  - generic [ref=e1131]:
                    - paragraph [ref=e1133]: Tôi muốn build 2 bộ pc dùng cho thiết kế ở Bãi Cháy, xin tư vấn
                    - button "Phản hồi" [ref=e1134] [cursor=pointer]
                    - generic [ref=e1138]: Thu gọn phản hồi
                  - generic [ref=e1145]:
                    - generic [ref=e1146]:
                      - generic [ref=e1147]:
                        - paragraph [ref=e1153]: Quản trị viên
                        - generic [ref=e1154]: QTV
                      - generic [ref=e1155]: 2 tháng trước
                    - generic [ref=e1159]:
                      - generic [ref=e1160]: Dạ xin chào anh Hoàng
                      - generic [ref=e1162]: Dạ về trường hợp này em xin phép tạo đơn đặt hàng tư vấn PC miễn phí và nhân viên kỹ thuật sẽ liên hệ qua số điện thoại *****844 trong 60 phút tới ạ
                      - button "Phản hồi" [ref=e1164] [cursor=pointer]
                - button "Xem thêm 198 bình luận" [ref=e1168] [cursor=pointer]
        - generic:
          - generic:
            - banner:
              - paragraph: Chọn lại từ đầu
            - generic: Tất cả linh kiện bạn đã chọn sẽ được xóa khỏi danh sách. Bạn có chắc muốn chọn lại linh kiện từ đầu?
            - contentinfo:
              - generic: Giữ lại
              - generic: Chọn lại từ đầu
      - strong [ref=e1173] [cursor=pointer]: Liên hệ
    - contentinfo [ref=e1179]:
      - generic [ref=e1182]:
        - generic [ref=e1183]:
          - generic [ref=e1184]:
            - paragraph [ref=e1186]: Tổng đài hỗ trợ miễn phí
            - list [ref=e1188]:
              - listitem [ref=e1189]:
                - generic [ref=e1190]:
                  - strong [ref=e1191]: Mua hàng - bảo hành
                  - text: ":"
                  - link [ref=e1192] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1193]: "1800.2097"
                  - text: "- phím 1 (7h30 - 22h00)"
                  - strong [ref=e1194]: Hỗ trợ kỹ thuật
                  - text: ":"
                  - link [ref=e1195] [cursor=pointer]:
                    - /url: tel:18002097
                    - strong [ref=e1196]: "1800.2097"
                  - text: "- phím 2 (7h30 - 22h00)"
              - listitem [ref=e1197]:
                - generic [ref=e1198]:
                  - strong [ref=e1199]: Khiếu nại
                  - text: ":"
                  - link [ref=e1200] [cursor=pointer]:
                    - /url: tel:18002063
                    - strong [ref=e1201]: "1800.2063"
                  - text: (8h00 - 21h30)
          - generic [ref=e1202]:
            - paragraph [ref=e1204]: Phương thức thanh toán
            - list [ref=e1206]:
              - listitem [ref=e1207]:
                - link [ref=e1208] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/sforum/apple-pay-viet-nam
                  - img "Apple Pay" [ref=e1209]
              - listitem [ref=e1210]:
                - link [ref=e1211] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/sforum/vnpay-la-gi-cach-dang-ky-vnpay-thanh-toan-vnpay-chi-tiet
                  - img "Vnpay" [ref=e1212]
              - listitem [ref=e1213]:
                - link [ref=e1214] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-vi-momo-cellphones
                  - img "MoMo" [ref=e1215]
              - listitem [ref=e1216]:
                - link [ref=e1217] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/huong-dan-mua-hang-va-thanh-toan-qua-cong-onepay
                  - img "Onepay" [ref=e1218]
              - listitem [ref=e1219]:
                - link [ref=e1220] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/uu-dai-doi-tac/kredivo
                  - img "Kredivo" [ref=e1221]
              - listitem [ref=e1222]:
                - link [ref=e1223] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/sforum/huong-dan-toan-bang-zalopay-khi-mua-hang-tren-website-cellphones
                  - img "Zalopay" [ref=e1224]
              - listitem [ref=e1225]:
                - link [ref=e1226] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-cong-fundiin-tren-website-cellphones
                  - img "Fundiin" [ref=e1227]
          - generic [ref=e1228]:
            - paragraph [ref=e1229]: ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI
            - generic [ref=e1230]:
              - paragraph [ref=e1231]: Nhận ngay voucher 10%
              - paragraph [ref=e1232]: Voucher sẽ được gửi sau 24h, chỉ áp dụng cho khách hàng mới
            - generic [ref=e1233]:
              - text: Email
              - textbox "Email" [ref=e1234]:
                - /placeholder: Nhập email của bạn
            - generic [ref=e1235]:
              - text: Số điện thoại
              - textbox "Số điện thoại" [ref=e1236]:
                - /placeholder: Nhập số điện thoại của bạn
            - paragraph [ref=e1237]:
              - text: Bằng việc đăng ký nhận tin, bạn đã đọc và đồng ý với
              - link "Chính sách bảo mật của CellphoneS." [ref=e1238] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=privacy-policy
            - button "ĐĂNG KÝ NGAY" [ref=e1240] [cursor=pointer]
        - generic [ref=e1241]:
          - paragraph [ref=e1243]: Thông tin và chính sách
          - list [ref=e1245]:
            - listitem [ref=e1246]:
              - link "Mua hàng và thanh toán Online" [ref=e1247] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1248]:
              - link "Mua hàng trả góp" [ref=e1249] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tra-gop
            - listitem [ref=e1250]:
              - link "Mua hàng trả góp bằng thẻ tín dụng" [ref=e1251] [cursor=pointer]:
                - /url: https://cellphones.com.vn/huong-dan-mua-hang-tra-gop-bang-the-tin-dung-tai-cellphones
            - listitem [ref=e1252]:
              - link "Chính sách giao hàng" [ref=e1253] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-giao-hang
            - listitem [ref=e1254]:
              - link "Chính sách đổi trả" [ref=e1255] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=refund-policy
            - listitem [ref=e1256]:
              - link "Tra điểm Smember" [ref=e1257] [cursor=pointer]:
                - /url: https://smember.com.vn?company_id=cellphones
            - listitem [ref=e1258]:
              - link "Xem ưu đãi Smember" [ref=e1259] [cursor=pointer]:
                - /url: https://cellphones.com.vn/uu-dai-smember
            - listitem [ref=e1260]:
              - link "Tra thông tin bảo hành" [ref=e1261] [cursor=pointer]:
                - /url: https://smember.com.vn/warranty?company_id=cellphones
            - listitem [ref=e1262]:
              - link "Tra cứu hoá đơn điện tử" [ref=e1263] [cursor=pointer]:
                - /url: https://hddt.cellphones.com.vn/
            - listitem [ref=e1264]:
              - link "Thông tin hoá đơn mua hàng" [ref=e1265] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-hoa-don-khi-mua-hang-cellphones
            - listitem [ref=e1266]:
              - link "Trung tâm bảo hành chính hãng" [ref=e1267] [cursor=pointer]:
                - /url: https://cellphones.com.vn/bao-hanh/apple
            - listitem [ref=e1268]:
              - link "Quy định về việc sao lưu dữ liệu" [ref=e1269] [cursor=pointer]:
                - /url: https://cellphones.com.vn/quy-dinh-ve-viec-sao-luu-du-lieu
            - listitem [ref=e1270]:
              - link "Chính sách khui hộp sản phẩm Apple" [ref=e1271] [cursor=pointer]:
                - /url: https://cellphones.com.vn/chinh-sach-khui-hop-apple
            - listitem [ref=e1272]:
              - link "VAT Refund" [ref=e1273] [cursor=pointer]:
                - /url: https://cellphones.com.vn/vat-refund
        - generic [ref=e1274]:
          - paragraph [ref=e1276]: Dịch vụ và thông tin khác
          - generic [ref=e1277]:
            - list [ref=e1278]:
              - listitem [ref=e1279]:
                - link "Khách hàng doanh nghiệp (B2B)" [ref=e1280] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep
              - listitem [ref=e1281]:
                - link "Ưu đãi thanh toán" [ref=e1282] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/danh-sach-khuyen-mai
              - listitem [ref=e1283]:
                - link "Quy chế hoạt động" [ref=e1284] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos
              - listitem [ref=e1285]:
                - link "Chính sách bảo mật thông tin cá nhân" [ref=e1286] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tos?part=privacy-policy
              - listitem [ref=e1287]:
                - link "Chính sách bảo mật dữ liệu đánh giá trên Zalo mini app" [ref=e1288] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/quy-dinh-dang-tai-danh-gia-tren-zalo-mini-app
              - listitem [ref=e1289]:
                - link "Chính sách Bảo hành" [ref=e1290] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/chinh-sach-bao-hanh
              - listitem [ref=e1291]:
                - link "Liên hệ hợp tác kinh doanh" [ref=e1292] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/lien-he-hop-tac
              - listitem [ref=e1293]:
                - link "Tuyển dụng" [ref=e1294] [cursor=pointer]:
                  - /url: https://tuyendung.cellphones.com.vn/
              - listitem [ref=e1295]:
                - link "Dịch vụ bảo hành mở rộng" [ref=e1296] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/bieu-phi-bao-hanh-mo-rong
              - listitem [ref=e1297]:
                - link "YouTube Shopping Affiliate" [ref=e1298] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/youtube-shopping-affiliate
              - listitem [ref=e1299]:
                - generic [ref=e1300]:
                  - paragraph [ref=e1301]: Mua sắm dễ dàng – Ưu đãi ngập tràn cùng app CellphoneS
                  - generic [ref=e1302]:
                    - img "QR tải app" [ref=e1303]
                    - generic [ref=e1304]:
                      - link "Tải app từ Google Play" [ref=e1305] [cursor=pointer]:
                        - /url: https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember
                        - img "Tải app từ Google Play"
                      - link "Tải app từ App Store" [ref=e1306] [cursor=pointer]:
                        - /url: https://apps.apple.com/vn/app/smember/id6502395577?l=vi
                        - img "Tải app từ App Store"
            - generic [ref=e1310]:
              - paragraph [ref=e1311]: Định giá máy chuyên sâu
              - generic [ref=e1312]:
                - paragraph [ref=e1313]: Miễn phí • Chỉ 2 phút
                - button "Định giá ngay" [ref=e1314] [cursor=pointer]
        - generic [ref=e1315]:
          - paragraph [ref=e1317]: Kết nối với CellphoneS
          - generic [ref=e1318]:
            - link [ref=e1320] [cursor=pointer]:
              - /url: https://www.youtube.com/@CellphoneSOfficial
              - img "CellphoneS Youtube Chanel" [ref=e1321]
            - link [ref=e1323] [cursor=pointer]:
              - /url: https://www.facebook.com/CellphoneSVietnam
              - img "CellphoneS Fanpage" [ref=e1324]
            - link [ref=e1326] [cursor=pointer]:
              - /url: https://www.instagram.com/cellphonesvn/
              - img "CellphoneS Instagram" [ref=e1327]
            - link [ref=e1329] [cursor=pointer]:
              - /url: https://www.tiktok.com/@cellphones.official
              - img "CellphoneS Tiktok" [ref=e1330]
            - link [ref=e1332] [cursor=pointer]:
              - /url: https://oa.zalo.me/3894196696036261863
              - img "CellphoneS Zalo" [ref=e1333]
          - paragraph [ref=e1335]: Website thành viên
          - generic [ref=e1336]:
            - generic [ref=e1337]:
              - paragraph [ref=e1338]: Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính
              - link [ref=e1339] [cursor=pointer]:
                - /url: https://dienthoaivui.com.vn
                - img "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính" [ref=e1340]
            - generic [ref=e1341]:
              - paragraph [ref=e1342]: Trung tâm bảo hành uỷ quyền Apple
              - link [ref=e1343] [cursor=pointer]:
                - /url: https://cares.vn/
                - img "Trung tâm bảo hành uỷ quyền Apple" [ref=e1344]
            - generic [ref=e1345]:
              - paragraph [ref=e1346]: Kênh thông tin giải trí công nghệ cho giới trẻ
              - link [ref=e1347] [cursor=pointer]:
                - /url: https://schannel.vn/
                - img "Kênh thông tin giải trí công nghệ cho giới trẻ" [ref=e1348]
            - generic [ref=e1349]:
              - paragraph [ref=e1350]: Trang thông tin công nghệ mới nhất
              - link [ref=e1351] [cursor=pointer]:
                - /url: https://cellphones.com.vn/sforum
                - img "Trang thông tin công nghệ mới nhất" [ref=e1352]
      - generic [ref=e1354]:
        - generic [ref=e1356]:
          - generic [ref=e1357]:
            - generic [ref=e1358]:
              - generic [ref=e1360]:
                - link "iPhone 18 Pro" [ref=e1361] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/iphone-18-pro.html
                - generic [ref=e1363]: "|"
              - link "iPhone 18 Pro Max" [ref=e1366] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-18-pro-max.html
            - generic [ref=e1368]:
              - generic [ref=e1370]:
                - link "iPhone Duo" [ref=e1371] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-duo.html
                - generic [ref=e1373]: "|"
              - generic [ref=e1375]:
                - link "iPhone 17" [ref=e1376] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-17.html
                - generic [ref=e1378]: "|"
              - link "iPhone 17 Pro Max" [ref=e1381] [cursor=pointer]:
                - /url: https://cellphones.com.vn/iphone-17-pro-max.html
            - generic [ref=e1383]:
              - generic [ref=e1385]:
                - link "iPhone 16" [ref=e1386] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple/iphone-16.html
                - generic [ref=e1388]: "|"
              - generic [ref=e1390]:
                - link "iPhone cũ" [ref=e1391] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/hang-cu/iphone.html
                - generic [ref=e1393]: "|"
              - link "Macbook Neo" [ref=e1396] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/mac/macbook-neo.html
          - generic [ref=e1398]:
            - generic [ref=e1399]:
              - generic [ref=e1401]:
                - link "Điện thoại" [ref=e1402] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile.html
                - generic [ref=e1404]: "|"
              - generic [ref=e1406]:
                - link "Điện thoại iPhone" [ref=e1407] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/apple.html
                - generic [ref=e1409]: "|"
              - link "Xiaomi" [ref=e1412] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/xiaomi.html
            - generic [ref=e1414]:
              - generic [ref=e1416]:
                - link "Điện thoại Samsung Galaxy" [ref=e1417] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/samsung.html
                - generic [ref=e1419]: "|"
              - link "Điện thoại OPPO" [ref=e1422] [cursor=pointer]:
                - /url: https://cellphones.com.vn/mobile/oppo.html
            - link "Camera giám sát an ninh" [ref=e1427] [cursor=pointer]:
              - /url: https://cellphones.com.vn/phu-kien/camera/an-ninh.html
          - generic [ref=e1429]:
            - generic [ref=e1430]:
              - generic [ref=e1432]:
                - link "Laptop" [ref=e1433] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop.html
                - generic [ref=e1435]: "|"
              - generic [ref=e1437]:
                - link "Laptop Acer" [ref=e1438] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/acer.html
                - generic [ref=e1440]: "|"
              - generic [ref=e1442]:
                - link "Laptop Dell" [ref=e1443] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/laptop/dell.html
                - generic [ref=e1445]: "|"
              - link "Laptop HP" [ref=e1448] [cursor=pointer]:
                - /url: https://cellphones.com.vn/laptop/hp.html
            - generic [ref=e1450]:
              - generic [ref=e1452]:
                - link "Tivi" [ref=e1453] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi.html
                - generic [ref=e1455]: "|"
              - generic [ref=e1457]:
                - link "Tivi Samsung" [ref=e1458] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/samsung.html
                - generic [ref=e1460]: "|"
              - generic [ref=e1462]:
                - link "Tivi Xiaomi" [ref=e1463] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/tivi/xiaomi.html
                - generic [ref=e1465]: "|"
              - link "Tivi LG" [ref=e1468] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tivi/lg.html
            - generic [ref=e1470]:
              - generic [ref=e1472]:
                - link "Z Flip 8" [ref=e1473] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-flip-8.html
                - generic [ref=e1475]: "|"
              - generic [ref=e1477]:
                - link "Z Fold 8" [ref=e1478] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8.html
                - generic [ref=e1480]: "|"
              - generic [ref=e1482]:
                - link "Z Fold 8 Ultra" [ref=e1483] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-8-ultra.html
                - generic [ref=e1485]: "|"
              - link "Build PC" [ref=e1488] [cursor=pointer]:
                - /url: https://cellphones.com.vn/may-tinh-de-ban/build-pc.html
          - generic [ref=e1490]:
            - generic [ref=e1491]:
              - generic [ref=e1493]:
                - link "Máy hút bụi" [ref=e1494] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/nha-thong-minh/may-hut-bui.html
                - generic [ref=e1496]: "|"
              - link "Máy lọc không khí" [ref=e1499] [cursor=pointer]:
                - /url: https://cellphones.com.vn/nha-thong-minh/may-loc-khong-khi.html
            - generic [ref=e1501]:
              - generic [ref=e1503]:
                - link "Airpods 5" [ref=e1504] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/apple-airpods-5.html
                - generic [ref=e1506]: "|"
              - generic [ref=e1508]:
                - link "Redmi Note 17" [ref=e1509] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/mobile/xiaomi/redmi/note-17-series.html
                - generic [ref=e1511]: "|"
              - link "Xiaomi 17T" [ref=e1514] [cursor=pointer]:
                - /url: https://cellphones.com.vn/dien-thoai-xiaomi-17t.html
            - generic [ref=e1516]:
              - generic [ref=e1518]:
                - link "Apple Watch Series 12" [ref=e1519] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/series-12.html
                - generic [ref=e1521]: "|"
              - link "Apple Watch Ultra 4" [ref=e1524] [cursor=pointer]:
                - /url: https://cellphones.com.vn/do-choi-cong-nghe/apple-watch/ultra-4.html
        - generic [ref=e1527]:
          - paragraph [ref=e1529]: "Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 cấp tại Sở KH & ĐT TP. HCM. Địa chỉ văn phòng: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh, Việt Nam. Điện thoại: 028.7108.9666."
          - generic [ref=e1530]:
            - link "Đã thông báo bộ công thương" [ref=e1531] [cursor=pointer]:
              - /url: https://online.gov.vn/nen-tang/eda5eb96-7aa4-4fb7-b5e6-3aefd3dd52c8
              - img "Đã thông báo bộ công thương"
            - link [ref=e1532] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&refurl=https://cellphones.com.vn/may-tinh-de-ban/build-pc.html
              - img "DMCA.com Protection Status" [ref=e1533]
  - status [ref=e1534]:
    - generic [ref=e1535]: Đã xoá cấu hình
```

# Test source

```ts
  95  | 
  96  |   // Acceptance giữ đúng Expected (không hạ tiêu chuẩn để ép Pass): khớp Defect G15_23130216_PC_001.
  97  |   test('PC-025: tìm chính xác tên CPU trong popup trả về sản phẩm khớp ở kết quả đầu', async ({ page }) => {
  98  |     const pc = new BuildPcPage(page);
  99  |     await pc.openGroup('CPU');
  100 |     const name = (await pc.cards.first().getByRole('heading', { level: 3 }).innerText()).trim();
  101 |     const response = page.waitForResponse(r => {
  102 |       if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
  103 |       const query = r.request().postDataJSON()?.query || '';
  104 |       return query.includes('query ProductBuildPC') && query.includes(JSON.stringify(name));
  105 |     });
  106 |     await pc.search.fill(name);
  107 |     const res = await response;
  108 |     expect(res.status()).toBe(200);
  109 |     await res.finished();
  110 |     await expect(pc.cards.first().getByRole('heading', { level: 3 })).toContainText(name);
  111 |   });
  112 | 
  113 |   test('PC-026: tìm chuỗi không khớp hiển thị trạng thái rỗng và xóa từ khóa khôi phục danh sách', async ({ page }) => {
  114 |     const pc = new BuildPcPage(page);
  115 |     await pc.openGroup('CPU');
  116 |     const waitNoResult = page.waitForResponse(r => {
  117 |       if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
  118 |       const query = r.request().postDataJSON()?.query || '';
  119 |       return query.includes('query ProductBuildPC') && query.includes('zzx_no_product_987654');
  120 |     });
  121 |     await pc.search.fill('zzx_no_product_987654');
  122 |     expect((await waitNoResult).status()).toBe(200);
  123 |     await expect(page.getByText('Không tìm thấy sản phẩm', { exact: true })).toBeVisible();
  124 |     await expect(pc.cards).toHaveCount(0);
  125 | 
  126 |     const waitRestore = page.waitForResponse(r => {
  127 |       if (!r.url().includes('/v2/graphql/query') || r.request().method() !== 'POST') return false;
  128 |       const query = r.request().postDataJSON()?.query || '';
  129 |       return query.includes('query ProductBuildPC') && !/\bname\s*:/.test(query);
  130 |     });
  131 |     await pc.search.fill('');
  132 |     expect((await waitRestore).status()).toBe(200);
  133 |     await expect(pc.cards.first()).toBeVisible();
  134 |   });
  135 | 
  136 |   test('PC-029: bấm Tải file cấu hình mở trang xem/xuất cấu hình', async ({ page, context }) => {
  137 |     const pc = new BuildPcPage(page);
  138 |     await pc.choose('CPU');
  139 |     const dlBtn = page.getByText('Tải file cấu hình', { exact: true }).first();
  140 |     await expect(dlBtn).toBeVisible();
  141 |     const popupP = context.waitForEvent('page', { timeout: 10000 }).catch(() => null);
  142 |     const dlP = page.waitForEvent('download', { timeout: 10000 }).catch(() => null);
  143 |     await dlBtn.click();
  144 |     const [pop, dl] = await Promise.all([popupP, dlP]);
  145 |     expect(Boolean(pop || dl)).toBe(true);
  146 |     if (pop) await pop.close();
  147 |   });
  148 | 
  149 |   test('PC-030: nhấp đúp không thêm CPU trùng', async ({ page }) => {
  150 |     const pc = new BuildPcPage(page);
  151 |     const cpu = await pc.choose('CPU', { doubleClick: true });
  152 |     await expect(pc.selected).toHaveCount(1);
  153 |     expect((await pc.items())[0].quantity).toBe(1);
  154 |     expect(await pc.total()).toBe(cpu.price);
  155 |   });
  156 | 
  157 |   test('PC-031: tăng/giảm số lượng và hủy xóa tại 1', async ({ page }) => {
  158 |     const pc = new BuildPcPage(page);
  159 |     const cpu = await pc.choose('CPU');
  160 |     await pc.dismissPromotion();
  161 |     await pc.row('CPU').getByRole('button', { name: '+', exact: true }).click();
  162 |     await expect.poll(() => pc.total()).toBe(cpu.price * 2);
  163 |     await pc.row('CPU').getByRole('button', { name: '-', exact: true }).click();
  164 |     await expect.poll(() => pc.total()).toBe(cpu.price);
  165 |     await pc.row('CPU').getByRole('button', { name: '-', exact: true }).click();
  166 |     await expect(page.getByText('Bạn có muốn xoá sản phẩm này ?', { exact: true })).toBeVisible();
  167 |     await page.getByText('Không', { exact: true }).click();
  168 |     expect((await pc.items())[0].quantity).toBe(1);
  169 |     expect(await pc.total()).toBe(cpu.price);
  170 |   });
  171 | 
  172 |   test('PC-032: tải lại trang (F5) vẫn giữ cấu hình đã chọn từ localStorage', async ({ page }) => {
  173 |     const pc = new BuildPcPage(page);
  174 |     const cpu = await pc.choose('CPU');
  175 |     await assertAvailable(page, await page.reload({ waitUntil: 'domcontentloaded' }));
  176 |     await expect(pc.selected).toHaveCount(1);
  177 |     await expect(pc.row('CPU').getByRole('heading', { name: cpu.name, exact: true })).toBeVisible();
  178 |     expect(await pc.total()).toBe(cpu.price);
  179 |   });
  180 | 
  181 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_PC_002 (mất đồng bộ multi-tab khi Reset).
  182 |   test('PC-033: đồng bộ trạng thái cấu hình khi mở hai tab và Reset ở tab A', async ({ page, context }) => {
  183 |     const pcA = new BuildPcPage(page);
  184 |     await pcA.choose('CPU');
  185 |     const pageB = await context.newPage();
  186 |     try {
  187 |       const pcB = new BuildPcPage(pageB);
  188 |       await assertAvailable(pageB, await pageB.goto(BUILD_PC_PATH, { waitUntil: 'domcontentloaded' }));
  189 |       await expect(pageB.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
  190 |       await pcB.dismissPromotion();
  191 |       await expect(pcB.selected).toHaveCount(1);
  192 |       await page.bringToFront();
  193 |       await pcA.reset();
  194 |       await pageB.bringToFront();
> 195 |       await expect(pcB.selected).toHaveCount(0, { timeout: 4000 });
      |                                  ^ Error: expect(locator).toHaveCount(expected) failed
  196 |     } finally {
  197 |       await pageB.close();
  198 |     }
  199 |   });
  200 | 
  201 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_PC_003 (Escape không đóng popup chọn linh kiện).
  202 |   test('PC-034: nhấn phím Escape đóng popup chọn linh kiện', async ({ page }) => {
  203 |     const pc = new BuildPcPage(page);
  204 |     await pc.openGroup('CPU');
  205 |     await page.keyboard.press('Escape');
  206 |     await expect(pc.search).toBeHidden({ timeout: 4000 });
  207 |   });
  208 | 
  209 |   // Acceptance giữ đúng Expected: khớp Defect G15_23130216_PC_004 (nhập khoảng trắng làm rỗng danh sách CPU).
  210 |   test('PC-035: tìm kiếm chỉ chứa khoảng trắng trong popup vẫn giữ danh sách sản phẩm', async ({ page }) => {
  211 |     const pc = new BuildPcPage(page);
  212 |     await pc.openGroup('CPU');
  213 |     await pc.search.fill('     ');
  214 |     await page.waitForTimeout(1800);
  215 |     expect(await pc.cards.count()).toBeGreaterThan(0);
  216 |   });
  217 | 
  218 |   test('PC-036: giao diện Build PC trên màn hình mobile 390x844 không tràn ngang', async ({ browser }) => {
  219 |     const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'vi-VN' });
  220 |     const mPage = await ctx.newPage();
  221 |     try {
  222 |       await assertAvailable(mPage, await mPage.goto(BUILD_PC_PATH, { waitUntil: 'domcontentloaded' }));
  223 |       await expect(mPage.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();
  224 |       const metrics = await mPage.evaluate(() => ({
  225 |         scrollW: document.documentElement.scrollWidth,
  226 |         innerW: window.innerWidth,
  227 |       }));
  228 |       expect(metrics.scrollW).toBeLessThanOrEqual(metrics.innerW + 2);
  229 |     } finally {
  230 |       await ctx.close();
  231 |     }
  232 |   });
  233 | 
  234 |   test.skip(
  235 |     'PC-024: hành vi với sản phẩm hết hàng',
  236 |     {
  237 |       annotation: {
  238 |         type: 'skip-reason',
  239 |         description: 'Catalog hiện tại không có SKU hết hàng khả dụng để kiểm chứng trên môi trường online.',
  240 |       },
  241 |     },
  242 |     async () => {}
  243 |   );
  244 |   test.skip(
  245 |     'PC-027: lưu cấu hình đã chọn vào tài khoản',
  246 |     {
  247 |       annotation: {
  248 |         type: 'skip-reason',
  249 |         description: 'UI Build PC hiện hành không có chức năng Lưu cấu hình vào tài khoản.',
  250 |       },
  251 |     },
  252 |     async () => {}
  253 |   );
  254 |   test.skip(
  255 |     'PC-028: mở lại cấu hình đã lưu',
  256 |     {
  257 |       annotation: {
  258 |         type: 'skip-reason',
  259 |         description: 'Phụ thuộc PC-027; UI Build PC hiện hành chưa hỗ trợ quản lý cấu hình đã lưu.',
  260 |       },
  261 |     },
  262 |     async () => {}
  263 |   );
  264 | });
  265 | 
```