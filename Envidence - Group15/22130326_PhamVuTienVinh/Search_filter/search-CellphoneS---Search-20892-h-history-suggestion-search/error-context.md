# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: search.spec.js >> CellphoneS - Search >> TC_Search_18 - TC_Search_18: Search_history_suggestion @search
- Location: tests\search.spec.js:7:5

# Error details

```
Error: TC_Search_18, step 13 (click): locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('a[href*="iphone"].search-history-item, .search-history-item, p:has-text("iphone 18")').first()
    - locator resolved to <p>…</p>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="fixed inset-0 bg-black/55 backdrop-blur-[3px] transition-opacity duration-200 opacity-100"></div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="fixed inset-0 bg-black/55 backdrop-blur-[3px] transition-opacity duration-200 opacity-100"></div> intercepts pointer events
    - retrying click action
      - waiting 100ms
    28 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div class="fixed inset-0 bg-black/55 backdrop-blur-[3px] transition-opacity duration-200 opacity-100"></div> intercepts pointer events
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=f36e1]:
  - generic [ref=f36e2]:
    - banner [ref=f36e3]:
      - generic:
        - generic:
          - generic:
            - generic:
              - text: Sản phẩm
              - strong [ref=f36e7]: Chính hãng - Xuất VAT
              - text: đầy đủ
            - generic:
              - strong [ref=f36e11]: Giao nhanh - Miễn phí
              - text: cho đơn 300k
            - generic:
              - strong [ref=f36e14]: Thu cũ
              - text: giá ngon -
              - strong [ref=f36e15]: Lên đời
              - text: tiết kiệm
            - generic:
              - text: Sản phẩm
              - strong [ref=f36e19]: Chính hãng - Xuất VAT
              - text: đầy đủ
            - generic:
              - strong [ref=f36e23]: Giao nhanh - Miễn phí
              - text: cho đơn 300k
            - generic:
              - strong [ref=f36e26]: Thu cũ
              - text: giá ngon -
              - strong [ref=f36e27]: Lên đời
              - text: tiết kiệm
        - generic:
          - link "Cửa hàng gần bạn" [ref=f36e28] [cursor=pointer]:
            - /url: /dia-chi-cua-hang
          - link "Tra cứu đơn hàng" [ref=f36e34] [cursor=pointer]:
            - /url: https://smember.com.vn/order?company_id=cellphones
          - link "1800 2097" [ref=f36e39] [cursor=pointer]:
            - /url: tel:18002097
      - generic [ref=f36e43]:
        - link [ref=f36e44] [cursor=pointer]:
          - /url: /
          - img "CellphoneS Logo" [ref=f36e47]
          - generic:
            - generic:
              - img "CellphoneS Logo"
        - button "Danh mục" [ref=f36e48] [cursor=pointer]
        - button "Hồ Chí Minh" [ref=f36e56] [cursor=pointer]
        - generic [ref=f36e64]:
          - generic [ref=f36e66]:
            - textbox "Bạn muốn mua gì hôm nay?" [active] [ref=f36e71]: iphone 18
            - img [ref=f36e73] [cursor=pointer]
          - generic [ref=f36e79]:
            - img "Không có kết quả bạn cần tìm!" [ref=f36e80]
            - text: Không có kết quả bạn cần tìm!
        - generic [ref=f36e81] [cursor=pointer]: Giỏ hàng
        - button [ref=f36e89] [cursor=pointer]
    - main [ref=f36e94]:
      - generic [ref=f36e95]:
        - list [ref=f36e97]:
          - listitem [ref=f36e98]:
            - link "Trang chủ" [ref=f36e103] [cursor=pointer]:
              - /url: /
          - listitem [ref=f36e104]:
            - generic [ref=f36e105]: /
            - generic [ref=f36e106]: "Kết quả tìm kiếm cho: 'iphone 18'"
        - heading "Tìm thấy 55 sản phẩm cho từ khóa \"iphone 18\"" [level=1] [ref=f36e107]
        - generic [ref=f36e110]:
          - button "Xem tất cả" [ref=f36e111] [cursor=pointer]
          - button "iPhone 18 series" [ref=f36e112] [cursor=pointer]
          - button "iPhone 18 cũ" [ref=f36e113] [cursor=pointer]
          - button "iPhone 18 Pro cũ" [ref=f36e114] [cursor=pointer]
          - button "iPhone 18 Pro Max cũ" [ref=f36e115] [cursor=pointer]
          - button "Ốp lưng điện thoại IPhone 18" [ref=f36e116] [cursor=pointer]
          - button "Dán kính cường lực màn hình iPhone 18 Pro Max| 18 Pro" [ref=f36e117] [cursor=pointer]
        - generic [ref=f36e118]:
          - generic [ref=f36e119]:
            - generic [ref=f36e120]:
              - generic [ref=f36e121]: Sắp xếp theo
              - generic [ref=f36e122]:
                - button [ref=f36e123] [cursor=pointer]
                - button [ref=f36e128] [cursor=pointer]
                - button [ref=f36e132] [cursor=pointer]
            - generic [ref=f36e136]:
              - generic [ref=f36e138]:
                - link "iPhone 18 Pro Max 512GB iPhone 18 Pro Max 512GB 48.490.000đ Trả góp 0% Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác" [ref=f36e139] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-512gb.html
                  - img "iPhone 18 Pro Max 512GB" [ref=f36e144]
                  - heading "iPhone 18 Pro Max 512GB" [level=3] [ref=f36e145]
                  - paragraph [ref=f36e147]: 48.490.000đ
                  - generic [ref=f36e148]: Trả góp 0%
                  - paragraph [ref=f36e153]: Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác
                - generic [ref=f36e154]:
                  - generic [ref=f36e155]: 2 Giờ
                  - button [ref=f36e165] [cursor=pointer]
              - generic [ref=f36e169]:
                - link "iPhone 18 Pro 256GB iPhone 18 Pro 256GB 38.990.000đ Trả góp 0% Chi thêm 30K - nhận Sim/Esim 5G VNSKY, có ngay 3GB data/ngày+500 phút gọi Mobifone & VNSKY, miễn phí 30 ngày đầu - chỉ áp dụng tại cửa hàng và 3 km khác" [ref=f36e170] [cursor=pointer]:
                  - /url: /iphone-18-pro.html
                  - img "iPhone 18 Pro 256GB" [ref=f36e175]
                  - heading "iPhone 18 Pro 256GB" [level=3] [ref=f36e176]
                  - paragraph [ref=f36e178]: 38.990.000đ
                  - generic [ref=f36e179]: Trả góp 0%
                  - paragraph [ref=f36e184]: Chi thêm 30K - nhận Sim/Esim 5G VNSKY, có ngay 3GB data/ngày+500 phút gọi Mobifone & VNSKY, miễn phí 30 ngày đầu - chỉ áp dụng tại cửa hàng và 3 km khác
                - generic [ref=f36e185]:
                  - generic [ref=f36e186]: 2 Giờ
                  - button [ref=f36e196] [cursor=pointer]
              - generic [ref=f36e200]:
                - link "iPhone 18 Pro Max 256GB iPhone 18 Pro Max 256GB 41.690.000đ 41.990.000đ Giảm 1% Trả góp 0% Ưu đãi thanh toán giảm đến 2 triệu và 3 km khác" [ref=f36e201] [cursor=pointer]:
                  - /url: /iphone-18-pro-max.html
                  - img "iPhone 18 Pro Max 256GB" [ref=f36e206]
                  - heading "iPhone 18 Pro Max 256GB" [level=3] [ref=f36e207]
                  - generic [ref=f36e208]:
                    - paragraph [ref=f36e209]: 41.690.000đ
                    - paragraph [ref=f36e210]: 41.990.000đ
                  - generic [ref=f36e211]:
                    - text: Giảm
                    - generic [ref=f36e212]: 1%
                  - generic [ref=f36e213]: Trả góp 0%
                  - paragraph [ref=f36e218]: Ưu đãi thanh toán giảm đến 2 triệu và 3 km khác
                - generic [ref=f36e219]:
                  - generic [ref=f36e220]: 2 Giờ
                  - button [ref=f36e230] [cursor=pointer]
              - generic [ref=f36e234]:
                - link "iPhone 18 Pro Max 2TB CellphoneS image placeholder iPhone 18 Pro Max 2TB 77.690.000đ 80.990.000đ Giảm 4% Trả góp 0% Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác" [ref=f36e235] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-2tb.html
                  - generic [ref=f36e239]:
                    - img "iPhone 18 Pro Max 2TB" [ref=f36e240]
                    - img "CellphoneS image placeholder" [ref=f36e241]
                  - heading "iPhone 18 Pro Max 2TB" [level=3] [ref=f36e242]
                  - generic [ref=f36e243]:
                    - paragraph [ref=f36e244]: 77.690.000đ
                    - paragraph [ref=f36e245]: 80.990.000đ
                  - generic [ref=f36e246]:
                    - text: Giảm
                    - generic [ref=f36e247]: 4%
                  - generic [ref=f36e248]: Trả góp 0%
                  - paragraph [ref=f36e253]: Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác
                - generic [ref=f36e254]:
                  - generic [ref=f36e255]: 2 Giờ
                  - button [ref=f36e265] [cursor=pointer]
              - generic [ref=f36e269]:
                - link "iPhone 18 Pro 512GB CellphoneS image placeholder iPhone 18 Pro 512GB 44.990.000đ 45.490.000đ Giảm 1% Trả góp 0% Chi thêm 30K - nhận Sim/Esim 5G VNSKY, có ngay 3GB data/ngày+500 phút gọi Mobifone & VNSKY, miễn phí 30 ngày đầu - chỉ áp dụng tại cửa hàng và 3 km khác" [ref=f36e270] [cursor=pointer]:
                  - /url: /iphone-18-pro-512gb.html
                  - generic [ref=f36e274]:
                    - img "iPhone 18 Pro 512GB" [ref=f36e275]
                    - img "CellphoneS image placeholder" [ref=f36e276]
                  - heading "iPhone 18 Pro 512GB" [level=3] [ref=f36e277]
                  - generic [ref=f36e278]:
                    - paragraph [ref=f36e279]: 44.990.000đ
                    - paragraph [ref=f36e280]: 45.490.000đ
                  - generic [ref=f36e281]:
                    - text: Giảm
                    - generic [ref=f36e282]: 1%
                  - generic [ref=f36e283]: Trả góp 0%
                  - paragraph [ref=f36e288]: Chi thêm 30K - nhận Sim/Esim 5G VNSKY, có ngay 3GB data/ngày+500 phút gọi Mobifone & VNSKY, miễn phí 30 ngày đầu - chỉ áp dụng tại cửa hàng và 3 km khác
                - generic [ref=f36e289]:
                  - generic [ref=f36e290]: 2 Giờ
                  - button [ref=f36e300] [cursor=pointer]
              - generic [ref=f36e304]:
                - link "iPhone 18 Pro Max 1TB CellphoneS image placeholder iPhone 18 Pro Max 1TB 58.190.000đ 61.490.000đ Giảm 5% Trả góp 0% Chi thêm 30K - nhận Sim/Esim 5G VNSKY, có ngay 3GB data/ngày+500 phút gọi Mobifone & VNSKY, miễn phí 30 ngày đầu - chỉ áp dụng tại cửa hàng và 3 km khác" [ref=f36e305] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-1tb.html
                  - generic [ref=f36e309]:
                    - img "iPhone 18 Pro Max 1TB" [ref=f36e310]
                    - img "CellphoneS image placeholder" [ref=f36e311]
                  - heading "iPhone 18 Pro Max 1TB" [level=3] [ref=f36e312]
                  - generic [ref=f36e313]:
                    - paragraph [ref=f36e314]: 58.190.000đ
                    - paragraph [ref=f36e315]: 61.490.000đ
                  - generic [ref=f36e316]:
                    - text: Giảm
                    - generic [ref=f36e317]: 5%
                  - generic [ref=f36e318]: Trả góp 0%
                  - paragraph [ref=f36e323]: Chi thêm 30K - nhận Sim/Esim 5G VNSKY, có ngay 3GB data/ngày+500 phút gọi Mobifone & VNSKY, miễn phí 30 ngày đầu - chỉ áp dụng tại cửa hàng và 3 km khác
                - generic [ref=f36e324]:
                  - generic [ref=f36e325]: 2 Giờ
                  - button [ref=f36e335] [cursor=pointer]
              - generic [ref=f36e339]:
                - link "iPhone 18 Pro 2TB CellphoneS image placeholder iPhone 18 Pro 2TB 74.590.000đ 77.990.000đ Giảm 4% Trả góp 0% Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác" [ref=f36e340] [cursor=pointer]:
                  - /url: /iphone-18-pro-2tb.html
                  - generic [ref=f36e344]:
                    - img "iPhone 18 Pro 2TB" [ref=f36e345]
                    - img "CellphoneS image placeholder" [ref=f36e346]
                  - heading "iPhone 18 Pro 2TB" [level=3] [ref=f36e347]
                  - generic [ref=f36e348]:
                    - paragraph [ref=f36e349]: 74.590.000đ
                    - paragraph [ref=f36e350]: 77.990.000đ
                  - generic [ref=f36e351]:
                    - text: Giảm
                    - generic [ref=f36e352]: 4%
                  - generic [ref=f36e353]: Trả góp 0%
                  - paragraph [ref=f36e358]: Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác
                - generic [ref=f36e359]:
                  - generic [ref=f36e360]: 2 Giờ
                  - button [ref=f36e370] [cursor=pointer]
              - generic [ref=f36e374]:
                - link "iPhone 18 Pro 1TB CellphoneS image placeholder iPhone 18 Pro 1TB 55.890.000đ 58.490.000đ Giảm 4% Trả góp 0% Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác" [ref=f36e375] [cursor=pointer]:
                  - /url: /iphone-18-pro-1tb.html
                  - generic [ref=f36e379]:
                    - img "iPhone 18 Pro 1TB" [ref=f36e380]
                    - img "CellphoneS image placeholder" [ref=f36e381]
                  - heading "iPhone 18 Pro 1TB" [level=3] [ref=f36e382]
                  - generic [ref=f36e383]:
                    - paragraph [ref=f36e384]: 55.890.000đ
                    - paragraph [ref=f36e385]: 58.490.000đ
                  - generic [ref=f36e386]:
                    - text: Giảm
                    - generic [ref=f36e387]: 4%
                  - generic [ref=f36e388]: Trả góp 0%
                  - paragraph [ref=f36e393]: Trả góp 0% lãi suất, tối đa 6 tháng, trả trước từ 20% qua CTTC hoặc 0đ qua thẻ tín dụng và 3 km khác
                - generic [ref=f36e394]:
                  - generic [ref=f36e395]: 2 Giờ
                  - button [ref=f36e405] [cursor=pointer]
              - generic [ref=f36e409]:
                - link "iPhone 18 Pro 256GB - Cũ đẹp iPhone 18 Pro 256GB - Cũ đẹp 36.490.000đ 38.990.000đ S-Student giảm thêm 700.000đ Giảm 6% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e410] [cursor=pointer]:
                  - /url: /iphone-18-pro-256gb-cu-dep.html
                  - img "iPhone 18 Pro 256GB - Cũ đẹp" [ref=f36e415]
                  - heading "iPhone 18 Pro 256GB - Cũ đẹp" [level=3] [ref=f36e416]
                  - generic [ref=f36e417]:
                    - paragraph [ref=f36e418]: 36.490.000đ
                    - paragraph [ref=f36e419]: 38.990.000đ
                  - generic [ref=f36e420]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e421]:
                    - text: Giảm
                    - generic [ref=f36e422]: 6%
                  - generic [ref=f36e423]: Trả góp 0%
                  - paragraph [ref=f36e428]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e430] [cursor=pointer]
              - generic [ref=f36e434]:
                - link "iPhone 18 Pro 512GB - Đã kích hoạt iPhone 18 Pro 512GB - Đã kích hoạt 43.490.000đ 45.490.000đ S-Student giảm thêm 700.000đ Giảm 4% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e435] [cursor=pointer]:
                  - /url: /iphone-18-pro-512gb-cu-da-kich-hoat.html
                  - img "iPhone 18 Pro 512GB - Đã kích hoạt" [ref=f36e440]
                  - heading "iPhone 18 Pro 512GB - Đã kích hoạt" [level=3] [ref=f36e441]
                  - generic [ref=f36e442]:
                    - paragraph [ref=f36e443]: 43.490.000đ
                    - paragraph [ref=f36e444]: 45.490.000đ
                  - generic [ref=f36e445]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e446]:
                    - text: Giảm
                    - generic [ref=f36e447]: 4%
                  - generic [ref=f36e448]: Trả góp 0%
                  - paragraph [ref=f36e453]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e455] [cursor=pointer]
              - generic [ref=f36e459]:
                - link "iPhone 18 Pro Max 256GB - Đổi bảo hành iPhone 18 Pro Max 256GB - Đổi bảo hành 40.190.000đ 41.990.000đ S-Student giảm thêm 700.000đ Giảm 4% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e460] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-256gb-cu-doi-bao-hanh.html
                  - img "iPhone 18 Pro Max 256GB - Đổi bảo hành" [ref=f36e465]
                  - heading "iPhone 18 Pro Max 256GB - Đổi bảo hành" [level=3] [ref=f36e466]
                  - generic [ref=f36e467]:
                    - paragraph [ref=f36e468]: 40.190.000đ
                    - paragraph [ref=f36e469]: 41.990.000đ
                  - generic [ref=f36e470]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e471]:
                    - text: Giảm
                    - generic [ref=f36e472]: 4%
                  - generic [ref=f36e473]: Trả góp 0%
                  - paragraph [ref=f36e478]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e480] [cursor=pointer]
              - generic [ref=f36e484]:
                - link "iPhone 18 Pro 1TB - Đổi bảo hành iPhone 18 Pro 1TB - Đổi bảo hành 56.490.000đ 58.490.000đ S-Student giảm thêm 700.000đ Giảm 3% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e485] [cursor=pointer]:
                  - /url: /iphone-18-pro-1tb-cu-doi-bao-hanh.html
                  - img "iPhone 18 Pro 1TB - Đổi bảo hành" [ref=f36e490]
                  - heading "iPhone 18 Pro 1TB - Đổi bảo hành" [level=3] [ref=f36e491]
                  - generic [ref=f36e492]:
                    - paragraph [ref=f36e493]: 56.490.000đ
                    - paragraph [ref=f36e494]: 58.490.000đ
                  - generic [ref=f36e495]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e496]:
                    - text: Giảm
                    - generic [ref=f36e497]: 3%
                  - generic [ref=f36e498]: Trả góp 0%
                  - paragraph [ref=f36e503]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e505] [cursor=pointer]
              - generic [ref=f36e509]:
                - link "iPhone 18 Pro Max 512GB - Đã kích hoạt iPhone 18 Pro Max 512GB - Đã kích hoạt 46.990.000đ 48.490.000đ S-Student giảm thêm 700.000đ Giảm 3% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e510] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-512gb-cu-da-kich-hoat.html
                  - img "iPhone 18 Pro Max 512GB - Đã kích hoạt" [ref=f36e515]
                  - heading "iPhone 18 Pro Max 512GB - Đã kích hoạt" [level=3] [ref=f36e516]
                  - generic [ref=f36e517]:
                    - paragraph [ref=f36e518]: 46.990.000đ
                    - paragraph [ref=f36e519]: 48.490.000đ
                  - generic [ref=f36e520]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e521]:
                    - text: Giảm
                    - generic [ref=f36e522]: 3%
                  - generic [ref=f36e523]: Trả góp 0%
                  - paragraph [ref=f36e528]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e530] [cursor=pointer]
              - generic [ref=f36e534]:
                - link "iPhone 18 Pro 256GB - Đã kích hoạt iPhone 18 Pro 256GB - Đã kích hoạt 37.490.000đ 38.990.000đ S-Student giảm thêm 700.000đ Giảm 4% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e535] [cursor=pointer]:
                  - /url: /iphone-18-pro-256gb-cu-da-kich-hoat.html
                  - img "iPhone 18 Pro 256GB - Đã kích hoạt" [ref=f36e540]
                  - heading "iPhone 18 Pro 256GB - Đã kích hoạt" [level=3] [ref=f36e541]
                  - generic [ref=f36e542]:
                    - paragraph [ref=f36e543]: 37.490.000đ
                    - paragraph [ref=f36e544]: 38.990.000đ
                  - generic [ref=f36e545]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e546]:
                    - text: Giảm
                    - generic [ref=f36e547]: 4%
                  - generic [ref=f36e548]: Trả góp 0%
                  - paragraph [ref=f36e553]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e555] [cursor=pointer]
              - generic [ref=f36e559]:
                - link "iPhone 18 Pro Max 256GB - Đã kích hoạt iPhone 18 Pro Max 256GB - Đã kích hoạt 39.990.000đ 41.990.000đ S-Student giảm thêm 700.000đ Giảm 5% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e560] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-256gb-cu-da-kich-hoat.html
                  - img "iPhone 18 Pro Max 256GB - Đã kích hoạt" [ref=f36e565]
                  - heading "iPhone 18 Pro Max 256GB - Đã kích hoạt" [level=3] [ref=f36e566]
                  - generic [ref=f36e567]:
                    - paragraph [ref=f36e568]: 39.990.000đ
                    - paragraph [ref=f36e569]: 41.990.000đ
                  - generic [ref=f36e570]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e571]:
                    - text: Giảm
                    - generic [ref=f36e572]: 5%
                  - generic [ref=f36e573]: Trả góp 0%
                  - paragraph [ref=f36e578]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e580] [cursor=pointer]
              - generic [ref=f36e584]:
                - link "iPhone 18 Pro Max 256GB - Cũ xước cấn iPhone 18 Pro Max 256GB - Cũ xước cấn 37.490.000đ 41.990.000đ S-Student giảm thêm 700.000đ Giảm 11% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e585] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-256gb-cu-xuoc-can.html
                  - img "iPhone 18 Pro Max 256GB - Cũ xước cấn" [ref=f36e590]
                  - heading "iPhone 18 Pro Max 256GB - Cũ xước cấn" [level=3] [ref=f36e591]
                  - generic [ref=f36e592]:
                    - paragraph [ref=f36e593]: 37.490.000đ
                    - paragraph [ref=f36e594]: 41.990.000đ
                  - generic [ref=f36e595]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e596]:
                    - text: Giảm
                    - generic [ref=f36e597]: 11%
                  - generic [ref=f36e598]: Trả góp 0%
                  - paragraph [ref=f36e603]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e605] [cursor=pointer]
              - generic [ref=f36e609]:
                - link "iPhone 18 Pro Max 512GB - Cũ xước cấn iPhone 18 Pro Max 512GB - Cũ xước cấn 43.990.000đ 48.490.000đ S-Student giảm thêm 700.000đ Giảm 9% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e610] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-512gb-cu-xuoc-can.html
                  - img "iPhone 18 Pro Max 512GB - Cũ xước cấn" [ref=f36e615]
                  - heading "iPhone 18 Pro Max 512GB - Cũ xước cấn" [level=3] [ref=f36e616]
                  - generic [ref=f36e617]:
                    - paragraph [ref=f36e618]: 43.990.000đ
                    - paragraph [ref=f36e619]: 48.490.000đ
                  - generic [ref=f36e620]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e621]:
                    - text: Giảm
                    - generic [ref=f36e622]: 9%
                  - generic [ref=f36e623]: Trả góp 0%
                  - paragraph [ref=f36e628]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e630] [cursor=pointer]
              - generic [ref=f36e634]:
                - link "iPhone 18 Pro Max 256GB - Cũ trầy xước iPhone 18 Pro Max 256GB - Cũ trầy xước 38.490.000đ 41.990.000đ S-Student giảm thêm 700.000đ Giảm 8% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e635] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-256gb-cu-tray-xuoc.html
                  - img "iPhone 18 Pro Max 256GB - Cũ trầy xước" [ref=f36e640]
                  - heading "iPhone 18 Pro Max 256GB - Cũ trầy xước" [level=3] [ref=f36e641]
                  - generic [ref=f36e642]:
                    - paragraph [ref=f36e643]: 38.490.000đ
                    - paragraph [ref=f36e644]: 41.990.000đ
                  - generic [ref=f36e645]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e646]:
                    - text: Giảm
                    - generic [ref=f36e647]: 8%
                  - generic [ref=f36e648]: Trả góp 0%
                  - paragraph [ref=f36e653]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e655] [cursor=pointer]
              - generic [ref=f36e659]:
                - link "iPhone 18 Pro Max 2TB - Đã kích hoạt iPhone 18 Pro Max 2TB - Đã kích hoạt 77.490.000đ 80.990.000đ S-Student giảm thêm 700.000đ Giảm 4% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e660] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-2tb-cu-da-kich-hoat.html
                  - img "iPhone 18 Pro Max 2TB - Đã kích hoạt" [ref=f36e665]
                  - heading "iPhone 18 Pro Max 2TB - Đã kích hoạt" [level=3] [ref=f36e666]
                  - generic [ref=f36e667]:
                    - paragraph [ref=f36e668]: 77.490.000đ
                    - paragraph [ref=f36e669]: 80.990.000đ
                  - generic [ref=f36e670]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e671]:
                    - text: Giảm
                    - generic [ref=f36e672]: 4%
                  - generic [ref=f36e673]: Trả góp 0%
                  - paragraph [ref=f36e678]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e680] [cursor=pointer]
              - generic [ref=f36e684]:
                - link "iPhone 18 Pro Max 1TB - Đã kích hoạt iPhone 18 Pro Max 1TB - Đã kích hoạt 58.490.000đ 61.490.000đ S-Student giảm thêm 700.000đ Giảm 5% Trả góp 0% Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k" [ref=f36e685] [cursor=pointer]:
                  - /url: /iphone-18-pro-max-1tb-cu-da-kich-hoat.html
                  - img "iPhone 18 Pro Max 1TB - Đã kích hoạt" [ref=f36e690]
                  - heading "iPhone 18 Pro Max 1TB - Đã kích hoạt" [level=3] [ref=f36e691]
                  - generic [ref=f36e692]:
                    - paragraph [ref=f36e693]: 58.490.000đ
                    - paragraph [ref=f36e694]: 61.490.000đ
                  - generic [ref=f36e695]: S-Student giảm thêm 700.000đ
                  - generic [ref=f36e696]:
                    - text: Giảm
                    - generic [ref=f36e697]: 5%
                  - generic [ref=f36e698]: Trả góp 0%
                  - paragraph [ref=f36e703]: Mua kèm củ sạc Aukey/Mophie 20W trị giá 390k với giá chỉ 99k
                - button [ref=f36e705] [cursor=pointer]
            - button "Xem thêm 35 sản phẩm" [ref=f36e708] [cursor=pointer]
          - generic [ref=f36e712]:
            - generic [ref=f36e713]:
              - generic [ref=f36e714]: Thông tin liên quan
              - link [ref=f36e715] [cursor=pointer]:
                - /url: /uu-dai-doi-tac/hsbc-iphone-18
                - paragraph [ref=f36e716]: ƯU ĐÃI ĐẾN 2 TRIỆU KHI THANH TOÁN IPHONE 18 PRO IPHONE 18 PRO MAX IPHONE DUO BẰNG THẺ TÍN DỤNG HSBC
              - link [ref=f36e719] [cursor=pointer]:
                - /url: /uu-dai-doi-tac/vp-bank-mastercard-iphone-18
                - paragraph [ref=f36e720]: GIẢM 2 TRIỆU KHI THANH TOÁN IPHONE 18 PRO IPHONE 18 PRO MAX IPHONE DUO BẰNG THẺ TÍN DỤNG VPBANK MASTERCARD
              - link [ref=f36e723] [cursor=pointer]:
                - /url: /uu-dai-doi-tac/nam-a-bank-jcb-iphone-18
                - paragraph [ref=f36e724]: GIẢM 2 TRIỆU KHI MUA IPHONE 18 PRO IPHONE 18 PRO MAX IPHONE DUO THANH TOÁN BẰNG THẺ TÍN DỤNG NAM A BANK JCB
              - link [ref=f36e727] [cursor=pointer]:
                - /url: /uu-dai-doi-tac/mb-bank-iphone-18
                - paragraph [ref=f36e728]: GIẢM ĐẾN 2 TRIỆU KHI THANH TOÁN IPHONE 18 PRO IPHONE 18 PRO MAX IPHONE DUO BẰNG THẺ TÍN DỤNG MB BANK
            - generic [ref=f36e731]:
              - generic [ref=f36e732]: Bài viết liên quan
              - list [ref=f36e734]:
                - listitem [ref=f36e735]:
                  - link "Deal iPhone 18 Black Friday có tốt không? Giá và ưu đãi như nào? Deal iPhone 18 Black Friday có tốt không? Giá và ưu đãi như nào?" [ref=f36e736] [cursor=pointer]:
                    - /url: https://cellphones.com.vn/sforum/deal-iphone-18-black-friday-2026
                    - img "Deal iPhone 18 Black Friday có tốt không? Giá và ưu đãi như nào?" [ref=f36e738]
                    - generic [ref=f36e739]: Deal iPhone 18 Black Friday có tốt không? Giá và ưu đãi như nào?
                - listitem [ref=f36e740]:
                  - link "HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh" [ref=f36e741] [cursor=pointer]:
                    - /url: https://cellphones.com.vn/sforum/honor-choice-t20-ra-mat
                    - img "HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh" [ref=f36e743]
                    - generic [ref=f36e744]: HONOR ra mắt điện thoại giá chỉ hơn 3 triệu nhưng có thiết kế tựa iPhone 18 Pro Max, pin 7000 mAh
                - listitem [ref=f36e745]:
                  - link "iPhone 18 Pro Max bất ngờ đánh bại toàn bộ flagship Android trong bài test pin mới! iPhone 18 Pro Max bất ngờ đánh bại toàn bộ flagship Android trong bài test pin mới!" [ref=f36e746] [cursor=pointer]:
                    - /url: https://cellphones.com.vn/sforum/thoi-luong-pin-iphone-18-pro-max
                    - img "iPhone 18 Pro Max bất ngờ đánh bại toàn bộ flagship Android trong bài test pin mới!" [ref=f36e748]
                    - generic [ref=f36e749]: iPhone 18 Pro Max bất ngờ đánh bại toàn bộ flagship Android trong bài test pin mới!
                - listitem [ref=f36e750]:
                  - 'link "So sánh OPPO Find X10 Pro Max vs iPhone 18 Pro Max: Lựa chọn nào toàn diện hơn? So sánh OPPO Find X10 Pro Max vs iPhone 18 Pro Max: Lựa chọn nào toàn diện hơn?" [ref=f36e751] [cursor=pointer]':
                    - /url: https://cellphones.com.vn/sforum/so-sanh-oppo-find-x10-pro-max-vs-iphone-18-pro-max
                    - 'img "So sánh OPPO Find X10 Pro Max vs iPhone 18 Pro Max: Lựa chọn nào toàn diện hơn?" [ref=f36e753]'
                    - generic [ref=f36e754]: "So sánh OPPO Find X10 Pro Max vs iPhone 18 Pro Max: Lựa chọn nào toàn diện hơn?"
                - listitem [ref=f36e755]:
                  - 'link "So sánh OPPO Find X10 vs iPhone 18 Pro: OPPO lấy gì cạnh tranh Apple trong phân khúc 35 - 40 triệu? So sánh OPPO Find X10 vs iPhone 18 Pro: OPPO lấy gì cạnh tranh Apple trong phân khúc 35 - 40 triệu?" [ref=f36e756] [cursor=pointer]':
                    - /url: https://cellphones.com.vn/sforum/so-sanh-oppo-find-x10-vs-iphone-18-pro
                    - 'img "So sánh OPPO Find X10 vs iPhone 18 Pro: OPPO lấy gì cạnh tranh Apple trong phân khúc 35 - 40 triệu?" [ref=f36e758]'
                    - generic [ref=f36e759]: "So sánh OPPO Find X10 vs iPhone 18 Pro: OPPO lấy gì cạnh tranh Apple trong phân khúc 35 - 40 triệu?"
                - listitem [ref=f36e760]:
                  - 'link "5 điểm nhấn của OPPO Find X10: Đối căng của Galaxy S26 và iPhone 18 Pro 5 điểm nhấn của OPPO Find X10: Đối căng của Galaxy S26 và iPhone 18 Pro" [ref=f36e761] [cursor=pointer]':
                    - /url: https://cellphones.com.vn/sforum/5-diem-nhan-cua-oppo-find-x10
                    - 'img "5 điểm nhấn của OPPO Find X10: Đối căng của Galaxy S26 và iPhone 18 Pro" [ref=f36e763]'
                    - generic [ref=f36e764]: "5 điểm nhấn của OPPO Find X10: Đối căng của Galaxy S26 và iPhone 18 Pro"
                - listitem [ref=f36e765]:
                  - 'link "So sánh iPhone Duo vs iPhone 18 Pro: Chênh nhau hơn 26 triệu, lựa chọn nào phù hợp với bạn hơn? So sánh iPhone Duo vs iPhone 18 Pro: Chênh nhau hơn 26 triệu, lựa chọn nào phù hợp với bạn hơn?" [ref=f36e766] [cursor=pointer]':
                    - /url: https://cellphones.com.vn/sforum/so-sanh-iphone-duo-vs-iphone-18-pro
                    - 'img "So sánh iPhone Duo vs iPhone 18 Pro: Chênh nhau hơn 26 triệu, lựa chọn nào phù hợp với bạn hơn?" [ref=f36e768]'
                    - generic [ref=f36e769]: "So sánh iPhone Duo vs iPhone 18 Pro: Chênh nhau hơn 26 triệu, lựa chọn nào phù hợp với bạn hơn?"
                - listitem [ref=f36e770]:
                  - link "Huawei Pura 90 Plus có thể sở hữu camera 1 inch RYYB với khẩu độ thay đổi, sẵn sàng thách thức iPhone 18 Pro Huawei Pura 90 Plus có thể sở hữu camera 1 inch RYYB với khẩu độ thay đổi, sẵn sàng thách thức iPhone 18 Pro" [ref=f36e771] [cursor=pointer]:
                    - /url: https://cellphones.com.vn/sforum/huawei-pura-90-plus-ro-ri-camera
                    - img "Huawei Pura 90 Plus có thể sở hữu camera 1 inch RYYB với khẩu độ thay đổi, sẵn sàng thách thức iPhone 18 Pro" [ref=f36e773]
                    - generic [ref=f36e774]: Huawei Pura 90 Plus có thể sở hữu camera 1 inch RYYB với khẩu độ thay đổi, sẵn sàng thách thức iPhone 18 Pro
                - listitem [ref=f36e775]:
                  - link "Apple chính thức mở bán linh kiện tự sửa chữa cho iPhone 18 Pro và Mac Studio Apple chính thức mở bán linh kiện tự sửa chữa cho iPhone 18 Pro và Mac Studio" [ref=f36e776] [cursor=pointer]:
                    - /url: https://cellphones.com.vn/sforum/apple-mo-ban-linh-kien-tu-sua-iphone-18-pro
                    - img "Apple chính thức mở bán linh kiện tự sửa chữa cho iPhone 18 Pro và Mac Studio" [ref=f36e778]
                    - generic [ref=f36e779]: Apple chính thức mở bán linh kiện tự sửa chữa cho iPhone 18 Pro và Mac Studio
                - listitem [ref=f36e780]:
                  - link "nubia V90 Pro chơi lớn với diện mạo mới, nhìn thoáng qua dễ nhầm iPhone 18 Pro nubia V90 Pro chơi lớn với diện mạo mới, nhìn thoáng qua dễ nhầm iPhone 18 Pro" [ref=f36e781] [cursor=pointer]:
                    - /url: https://cellphones.com.vn/sforum/lo-anh-nubia-v90-pro
                    - img "nubia V90 Pro chơi lớn với diện mạo mới, nhìn thoáng qua dễ nhầm iPhone 18 Pro" [ref=f36e783]
                    - generic [ref=f36e784]: nubia V90 Pro chơi lớn với diện mạo mới, nhìn thoáng qua dễ nhầm iPhone 18 Pro
              - link "Xem tất cả bài viết" [ref=f36e785] [cursor=pointer]:
                - /url: https://cellphones.com.vn/sforum/search?tim_kiem=iphone 18
    - button "Lên đầu" [ref=f36e788] [cursor=pointer]
    - button "Liên hệ" [ref=f36e792] [cursor=pointer]
    - contentinfo [ref=f36e796]:
      - generic [ref=f36e798]:
        - generic [ref=f36e799]:
          - generic [ref=f36e800]:
            - paragraph [ref=f36e801]: Tổng đài hỗ trợ miễn phí
            - list [ref=f36e802]:
              - listitem [ref=f36e803]:
                - generic [ref=f36e804]:
                  - strong [ref=f36e805]: Mua hàng - bảo hành
                  - text: ":"
                  - link "1800.2097":
                    - /url: tel:18002097
                    - strong: "1800.2097"
                  - text: "- phím 1 (7h30 - 22h00)"
                  - strong [ref=f36e806]: Hỗ trợ kỹ thuật
                  - text: ":"
                  - link "1800.2097":
                    - /url: tel:18002097
                    - strong: "1800.2097"
                  - text: "- phím 2 (7h30 - 22h00)"
              - listitem [ref=f36e807]:
                - generic [ref=f36e808]:
                  - strong [ref=f36e809]: Khiếu nại
                  - text: ":"
                  - link "1800.2063":
                    - /url: tel:18002063
                    - strong: "1800.2063"
                  - text: (8h00 - 21h30)
          - generic [ref=f36e810]:
            - paragraph [ref=f36e811]: Phương thức thanh toán
            - list [ref=f36e812]:
              - listitem [ref=f36e813]:
                - link [ref=f36e814] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/sforum/apple-pay-viet-nam
                  - img "Apple Pay" [ref=f36e816]
              - listitem [ref=f36e817]:
                - link [ref=f36e818] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/sforum/vnpay-la-gi-cach-dang-ky-vnpay-thanh-toan-vnpay-chi-tiet
                  - img "Vnpay" [ref=f36e820]
              - listitem [ref=f36e821]:
                - link [ref=f36e822] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-vi-momo-cellphones
                  - img "MoMo" [ref=f36e824]
              - listitem [ref=f36e825]:
                - link [ref=f36e826] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/huong-dan-mua-hang-va-thanh-toan-qua-cong-onepay
                  - img "Onepay" [ref=f36e828]
              - listitem [ref=f36e829]:
                - link [ref=f36e830] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/uu-dai-doi-tac/kredivo
                  - img "Kredivo" [ref=f36e832]
              - listitem [ref=f36e833]:
                - link [ref=f36e834] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/sforum/huong-dan-toan-bang-zalopay-khi-mua-hang-tren-website-cellphones
                  - img "Zalopay" [ref=f36e836]
              - listitem [ref=f36e837]:
                - link [ref=f36e838] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/huong-dan-thanh-toan-qua-cong-fundiin-tren-website-cellphones
                  - img "Fundiin" [ref=f36e840]
          - generic [ref=f36e841]:
            - paragraph [ref=f36e842]: ĐĂNG KÝ NHẬN TIN KHUYẾN MÃI
            - generic [ref=f36e843]:
              - paragraph [ref=f36e844]: Nhận ngay voucher 10%
              - paragraph [ref=f36e845]: Voucher sẽ được gửi sau 24h, chỉ áp dụng cho khách hàng mới
            - generic [ref=f36e846]:
              - generic [ref=f36e847]: Email
              - textbox "Nhập email của bạn" [ref=f36e850]
            - generic [ref=f36e851]:
              - generic [ref=f36e852]: Số điện thoại
              - textbox "Nhập số điện thoại của bạn" [ref=f36e855]
            - paragraph [ref=f36e856]:
              - text: Bằng việc đăng ký nhận tin, bạn đã đọc và đồng ý với
              - link "Chính sách bảo mật của CellphoneS." [ref=f36e857] [cursor=pointer]:
                - /url: https://cellphones.com.vn/tos?part=privacy-policy
            - button "ĐĂNG KÝ NGAY" [ref=f36e859] [cursor=pointer]
        - generic [ref=f36e860]:
          - paragraph [ref=f36e861]: Thông tin về chính sách
          - list [ref=f36e862]:
            - listitem [ref=f36e863]:
              - link "Mua hàng và thanh toán Online" [ref=f36e864] [cursor=pointer]:
                - /url: /chinh-sach-giao-hang
            - listitem [ref=f36e865]:
              - link "Mua hàng trả góp" [ref=f36e866] [cursor=pointer]:
                - /url: /tra-gop
            - listitem [ref=f36e867]:
              - link "Mua hàng trả góp bằng thẻ tín dụng" [ref=f36e868] [cursor=pointer]:
                - /url: /huong-dan-mua-hang-tra-gop-bang-the-tin-dung-tai-cellphones
            - listitem [ref=f36e869]:
              - link "Chính sách giao hàng" [ref=f36e870] [cursor=pointer]:
                - /url: /chinh-sach-giao-hang
            - listitem [ref=f36e871]:
              - link "Chính sách đổi trả" [ref=f36e872] [cursor=pointer]:
                - /url: /tos?part=refund-policy
            - listitem [ref=f36e873]:
              - link "Tra điểm Smember" [ref=f36e874] [cursor=pointer]:
                - /url: https://smember.com.vn?company_id=cellphones
            - listitem [ref=f36e875]:
              - link "Xem ưu đãi Smember" [ref=f36e876] [cursor=pointer]:
                - /url: /uu-dai-smember
            - listitem [ref=f36e877]:
              - link "Tra thông tin bảo hành" [ref=f36e878] [cursor=pointer]:
                - /url: https://smember.com.vn/warranty?company_id=cellphones
            - listitem [ref=f36e879]:
              - link "Tra cứu hoá đơn điện tử" [ref=f36e880] [cursor=pointer]:
                - /url: https://hddt.cellphones.com.vn
            - listitem [ref=f36e881]:
              - link "Thông tin hoá đơn mua hàng" [ref=f36e882] [cursor=pointer]:
                - /url: /quy-dinh-ve-hoa-don-khi-mua-hang-cellphones
            - listitem [ref=f36e883]:
              - link "Trung tâm bảo hành chính hãng" [ref=f36e884] [cursor=pointer]:
                - /url: /bao-hanh/apple
            - listitem [ref=f36e885]:
              - link "Quy định về việc sao lưu dữ liệu" [ref=f36e886] [cursor=pointer]:
                - /url: /quy-dinh-ve-viec-sao-luu-du-lieu
            - listitem [ref=f36e887]:
              - link "Chính sách khui hộp sản phẩm Apple" [ref=f36e888] [cursor=pointer]:
                - /url: /chinh-sach-khui-hop-apple
            - listitem [ref=f36e889]:
              - link "VAT Refund" [ref=f36e890] [cursor=pointer]:
                - /url: /vat-refund
        - generic [ref=f36e891]:
          - paragraph [ref=f36e892]: Dịch vụ và thông tin khác
          - list [ref=f36e893]:
            - listitem [ref=f36e894]:
              - link "Khách hàng doanh nghiệp (B2B)" [ref=f36e895] [cursor=pointer]:
                - /url: /dich-vu-khach-hang-doanh-nghiep
            - listitem [ref=f36e896]:
              - link "Ưu đãi thanh toán" [ref=f36e897] [cursor=pointer]:
                - /url: /danh-sach-khuyen-mai
            - listitem [ref=f36e898]:
              - link "Quy chế hoạt động" [ref=f36e899] [cursor=pointer]:
                - /url: /tos
            - listitem [ref=f36e900]:
              - link "Chính sách bảo mật thông tin cá nhân" [ref=f36e901] [cursor=pointer]:
                - /url: /tos?part=privacy-policy
            - listitem [ref=f36e902]:
              - link "Chính sách bảo mật dữ liệu đánh giá trên Zalo mini app" [ref=f36e903] [cursor=pointer]:
                - /url: /quy-dinh-dang-tai-danh-gia-tren-zalo-mini-app
            - listitem [ref=f36e904]:
              - link "Chính sách Bảo hành" [ref=f36e905] [cursor=pointer]:
                - /url: /chinh-sach-bao-hanh
            - listitem [ref=f36e906]:
              - link "Liên hệ hợp tác kinh doanh" [ref=f36e907] [cursor=pointer]:
                - /url: /lien-he-hop-tac
            - listitem [ref=f36e908]:
              - link "Tuyển dụng" [ref=f36e909] [cursor=pointer]:
                - /url: https://tuyendung.cellphones.com.vn
            - listitem [ref=f36e910]:
              - link "Dịch vụ bảo hành mở rộng" [ref=f36e911] [cursor=pointer]:
                - /url: /bieu-phi-bao-hanh-mo-rong
            - listitem [ref=f36e912]:
              - link "YouTube Shopping Affiliate" [ref=f36e913] [cursor=pointer]:
                - /url: /youtube-shopping-affiliate
          - generic [ref=f36e914]:
            - generic [ref=f36e915]: Mua sắm dễ dàng – Ưu đãi ngập tràn cùng app CellphoneS
            - generic [ref=f36e917]:
              - img "QR tải app CellphoneS" [ref=f36e920]
              - generic [ref=f36e921]:
                - link [ref=f36e922] [cursor=pointer]:
                  - /url: https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember
                  - img "Tải app từ Google Play" [ref=f36e924]
                - link [ref=f36e925] [cursor=pointer]:
                  - /url: https://apps.apple.com/vn/app/smember/id6502395577?l=vi
                  - img "Tải app từ App Store" [ref=f36e927]
          - generic [ref=f36e932]:
            - paragraph [ref=f36e933]: Định giá máy chuyên sâu
            - generic [ref=f36e934]:
              - paragraph [ref=f36e935]: Miễn phí • Chỉ 2 phút
              - button "Định giá ngay" [ref=f36e936] [cursor=pointer]
        - generic [ref=f36e937]:
          - generic [ref=f36e938]:
            - paragraph [ref=f36e939]: Kết nối với CellphoneS
            - list [ref=f36e940]:
              - listitem [ref=f36e941]:
                - link [ref=f36e942] [cursor=pointer]:
                  - /url: https://www.youtube.com/@CellphoneSOfficial
                  - img "CellphoneS Youtube Chanel" [ref=f36e944]
              - listitem [ref=f36e945]:
                - link [ref=f36e946] [cursor=pointer]:
                  - /url: https://www.facebook.com/CellphoneSVietnam
                  - img "CellphoneS Fanpage" [ref=f36e948]
              - listitem [ref=f36e949]:
                - link [ref=f36e950] [cursor=pointer]:
                  - /url: https://www.instagram.com/cellphonesvn
                  - img "CellphoneS Instagram" [ref=f36e952]
              - listitem [ref=f36e953]:
                - link [ref=f36e954] [cursor=pointer]:
                  - /url: https://www.tiktok.com/@cellphones.official
                  - img "CellphoneS Tiktok" [ref=f36e956]
              - listitem [ref=f36e957]:
                - link [ref=f36e958] [cursor=pointer]:
                  - /url: https://oa.zalo.me/3894196696036261863
                  - img "CellphoneS Zalo" [ref=f36e960]
          - generic [ref=f36e961]:
            - paragraph [ref=f36e962]: Website thành viên
            - list [ref=f36e963]:
              - listitem [ref=f36e964]:
                - paragraph [ref=f36e965]: Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính
                - link [ref=f36e966] [cursor=pointer]:
                  - /url: https://dienthoaivui.com.vn
                  - img "Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính" [ref=f36e967]
              - listitem [ref=f36e968]:
                - paragraph [ref=f36e969]: Trung tâm bảo hành uỷ quyền Apple
                - link [ref=f36e970] [cursor=pointer]:
                  - /url: https://cares.vn/
                  - img "Trung tâm bảo hành uỷ quyền Apple" [ref=f36e971]
              - listitem [ref=f36e972]:
                - paragraph [ref=f36e973]: Kênh thông tin giải trí công nghệ cho giới trẻ
                - link [ref=f36e974] [cursor=pointer]:
                  - /url: https://schannel.vn/
                  - img "Kênh thông tin giải trí công nghệ cho giới trẻ" [ref=f36e975]
              - listitem [ref=f36e976]:
                - paragraph [ref=f36e977]: Trang thông tin công nghệ mới nhất
                - link [ref=f36e978] [cursor=pointer]:
                  - /url: https://cellphones.com.vn/sforum
                  - img "Trang thông tin công nghệ mới nhất" [ref=f36e979]
      - generic [ref=f36e981]:
        - generic [ref=f36e982]:
          - generic [ref=f36e983]:
            - generic [ref=f36e984]:
              - paragraph [ref=f36e985]:
                - link "iPhone 18 Pro" [ref=f36e986] [cursor=pointer]:
                  - /url: /iphone-18-pro.html
                - text: "|"
              - paragraph [ref=f36e987]:
                - link "iPhone 18 Pro Max" [ref=f36e988] [cursor=pointer]:
                  - /url: /iphone-18-pro-max.html
            - generic [ref=f36e989]:
              - paragraph [ref=f36e990]:
                - link "iPhone Duo" [ref=f36e991] [cursor=pointer]:
                  - /url: /mobile/apple/iphone-duo.html
                - text: "|"
              - paragraph [ref=f36e992]:
                - link "iPhone 17" [ref=f36e993] [cursor=pointer]:
                  - /url: /mobile/apple/iphone-17.html
                - text: "|"
              - paragraph [ref=f36e994]:
                - link "iPhone 17 Pro Max" [ref=f36e995] [cursor=pointer]:
                  - /url: /iphone-17-pro-max.html
            - generic [ref=f36e996]:
              - paragraph [ref=f36e997]:
                - link "iPhone 16" [ref=f36e998] [cursor=pointer]:
                  - /url: /mobile/apple/iphone-16.html
                - text: "|"
              - paragraph [ref=f36e999]:
                - link "iPhone cũ" [ref=f36e1000] [cursor=pointer]:
                  - /url: /hang-cu/iphone.html
                - text: "|"
              - paragraph [ref=f36e1001]:
                - link "Macbook Neo" [ref=f36e1002] [cursor=pointer]:
                  - /url: /laptop/mac/macbook-neo.html
          - generic [ref=f36e1003]:
            - generic [ref=f36e1004]:
              - paragraph [ref=f36e1005]:
                - link "Điện thoại" [ref=f36e1006] [cursor=pointer]:
                  - /url: /mobile.html
                - text: "|"
              - paragraph [ref=f36e1007]:
                - link "Điện thoại iPhone" [ref=f36e1008] [cursor=pointer]:
                  - /url: /mobile/apple.html
                - text: "|"
              - paragraph [ref=f36e1009]:
                - link "Xiaomi" [ref=f36e1010] [cursor=pointer]:
                  - /url: /mobile/xiaomi.html
            - generic [ref=f36e1011]:
              - paragraph [ref=f36e1012]:
                - link "Điện thoại Samsung Galaxy" [ref=f36e1013] [cursor=pointer]:
                  - /url: /mobile/samsung.html
                - text: "|"
              - paragraph [ref=f36e1014]:
                - link "Điện thoại OPPO" [ref=f36e1015] [cursor=pointer]:
                  - /url: /mobile/oppo.html
            - paragraph [ref=f36e1017]:
              - link "Camera giám sát an ninh" [ref=f36e1018] [cursor=pointer]:
                - /url: /phu-kien/camera/an-ninh.html
          - generic [ref=f36e1019]:
            - generic [ref=f36e1020]:
              - paragraph [ref=f36e1021]:
                - link "Laptop" [ref=f36e1022] [cursor=pointer]:
                  - /url: /laptop.html
                - text: "|"
              - paragraph [ref=f36e1023]:
                - link "Laptop Acer" [ref=f36e1024] [cursor=pointer]:
                  - /url: /laptop/acer.html
                - text: "|"
              - paragraph [ref=f36e1025]:
                - link "Laptop Dell" [ref=f36e1026] [cursor=pointer]:
                  - /url: /laptop/dell.html
                - text: "|"
              - paragraph [ref=f36e1027]:
                - link "Laptop HP" [ref=f36e1028] [cursor=pointer]:
                  - /url: /laptop/hp.html
            - generic [ref=f36e1029]:
              - paragraph [ref=f36e1030]:
                - link "Tivi" [ref=f36e1031] [cursor=pointer]:
                  - /url: /tivi.html
                - text: "|"
              - paragraph [ref=f36e1032]:
                - link "Tivi Samsung" [ref=f36e1033] [cursor=pointer]:
                  - /url: /tivi/samsung.html
                - text: "|"
              - paragraph [ref=f36e1034]:
                - link "Tivi Xiaomi" [ref=f36e1035] [cursor=pointer]:
                  - /url: /tivi/xiaomi.html
                - text: "|"
              - paragraph [ref=f36e1036]:
                - link "Tivi LG" [ref=f36e1037] [cursor=pointer]:
                  - /url: /tivi/lg.html
            - generic [ref=f36e1038]:
              - paragraph [ref=f36e1039]:
                - link "Z Flip 8" [ref=f36e1040] [cursor=pointer]:
                  - /url: /dien-thoai-samsung-galaxy-z-flip-8.html
                - text: "|"
              - paragraph [ref=f36e1041]:
                - link "Z Fold 8" [ref=f36e1042] [cursor=pointer]:
                  - /url: /dien-thoai-samsung-galaxy-z-fold-8.html
                - text: "|"
              - paragraph [ref=f36e1043]:
                - link "Z Fold 8 Ultra" [ref=f36e1044] [cursor=pointer]:
                  - /url: /dien-thoai-samsung-galaxy-z-fold-8-ultra.html
                - text: "|"
              - paragraph [ref=f36e1045]:
                - link "Build PC" [ref=f36e1046] [cursor=pointer]:
                  - /url: /may-tinh-de-ban/build-pc.html
          - generic [ref=f36e1047]:
            - generic [ref=f36e1048]:
              - paragraph [ref=f36e1049]:
                - link "Máy hút bụi" [ref=f36e1050] [cursor=pointer]:
                  - /url: /nha-thong-minh/may-hut-bui.html
                - text: "|"
              - paragraph [ref=f36e1051]:
                - link "Máy lọc không khí" [ref=f36e1052] [cursor=pointer]:
                  - /url: /nha-thong-minh/may-loc-khong-khi.html
            - generic [ref=f36e1053]:
              - paragraph [ref=f36e1054]:
                - link "Airpods 5" [ref=f36e1055] [cursor=pointer]:
                  - /url: /apple-airpods-5.html
                - text: "|"
              - paragraph [ref=f36e1056]:
                - link "Redmi Note 17" [ref=f36e1057] [cursor=pointer]:
                  - /url: /mobile/xiaomi/redmi/note-17-series.html
                - text: "|"
              - paragraph [ref=f36e1058]:
                - link "Xiaomi 17T" [ref=f36e1059] [cursor=pointer]:
                  - /url: /dien-thoai-xiaomi-17t.html
            - generic [ref=f36e1060]:
              - paragraph [ref=f36e1061]:
                - link "Apple Watch Series 12" [ref=f36e1062] [cursor=pointer]:
                  - /url: /do-choi-cong-nghe/apple-watch/series-12.html
                - text: "|"
              - paragraph [ref=f36e1063]:
                - link "Apple Watch Ultra 4" [ref=f36e1064] [cursor=pointer]:
                  - /url: /do-choi-cong-nghe/apple-watch/ultra-4.html
        - generic [ref=f36e1065]:
          - paragraph [ref=f36e1066]: "Công ty Cổ phần Thương Mại và Dịch Vụ Kỹ Thuật DIỆU PHÚC - GPĐKKD: 0316172372 cấp tại Sở KH & ĐT TP. HCM. Địa chỉ văn phòng: 350-352 Võ Văn Kiệt, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh, Việt Nam. Điện thoại: 028.7108.9666."
          - generic [ref=f36e1067]:
            - link [ref=f36e1068] [cursor=pointer]:
              - /url: https://online.gov.vn/nen-tang/eda5eb96-7aa4-4fb7-b5e6-3aefd3dd52c8
              - img "Đã thông báo bộ công thương" [ref=f36e1070]
            - link [ref=f36e1071] [cursor=pointer]:
              - /url: https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022
              - img "DMCA.com Protection Status" [ref=f36e1073]
  - region "Notifications alt+T"
  - alert [ref=f36e1074]: "Kết quả tìm kiếm cho: \"iphone 18\""
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | function resolveValue(value) {
  4  |   if (typeof value !== 'string') return value;
  5  |   return value
  6  |     .replaceAll('{{TEST_PHONE}}', process.env.TEST_PHONE || '')
  7  |     .replaceAll('{{TEST_PASSWORD}}', process.env.TEST_PASSWORD || '');
  8  | }
  9  | 
  10 | function selectorCandidates(target) {
  11 |   if (Array.isArray(target)) {
  12 |     return target.map(item => typeof item === 'string' ? item : item.selector).filter(Boolean);
  13 |   }
  14 |   if (typeof target === 'string') return [target];
  15 |   throw new Error(`Unsupported selector format: ${JSON.stringify(target)}`);
  16 | }
  17 | 
  18 | function asLocator(page, selector) {
  19 |   return selector.startsWith('//') || selector.startsWith('(//')
  20 |     ? page.locator(`xpath=${selector}`)
  21 |     : page.locator(selector);
  22 | }
  23 | 
  24 | async function findVisibleLocator(page, target, stepNumber) {
  25 |   const candidates = selectorCandidates(target);
  26 |   for (const selector of candidates) {
  27 |     const locator = asLocator(page, selector).first();
  28 |     try {
  29 |       await locator.waitFor({ state: 'visible', timeout: 3500 });
  30 |       return locator;
  31 |     } catch (_) {
  32 |       // Try the next alternative selector from the Ghost Inspector export.
  33 |     }
  34 |   }
  35 |   throw new Error(`Step ${stepNumber}: none of these selectors became visible: ${candidates.join(' || ')}`);
  36 | }
  37 | 
  38 | async function runGhostInspectorCase(page, testCase) {
  39 |   const needsPhone = testCase.steps.some(s => s.value === '{{TEST_PHONE}}');
  40 |   const needsPassword = testCase.steps.some(s => s.value === '{{TEST_PASSWORD}}');
  41 |   if (needsPhone && !process.env.TEST_PHONE) {
  42 |     throw new Error('Missing TEST_PHONE. Copy .env.example to .env and enter a test-account phone number.');
  43 |   }
  44 |   if (needsPassword && !process.env.TEST_PASSWORD) {
  45 |     throw new Error('Missing TEST_PASSWORD. Copy .env.example to .env and enter the test-account password.');
  46 |   }
  47 | 
  48 |   await page.goto(testCase.startUrl, { waitUntil: 'domcontentloaded' });
  49 |   await expect(page.locator('body')).toBeVisible();
  50 | 
  51 |   for (let index = 0; index < testCase.steps.length; index++) {
  52 |     const step = testCase.steps[index];
  53 |     const stepNumber = index + 1;
  54 |     const locator = await findVisibleLocator(page, step.target, stepNumber);
  55 | 
  56 |     try {
  57 |       if (step.command === 'click') {
  58 |         await locator.click();
  59 |       } else if (step.command === 'assign') {
  60 |         await locator.fill(resolveValue(step.value ?? ''));
  61 |       } else if (step.command === 'keypress') {
  62 |         const key = String(step.value) === '13' ? 'Enter' : String(step.value);
  63 |         await locator.press(key);
  64 |       } else {
  65 |         throw new Error(`Unsupported Ghost Inspector command: ${step.command}`);
  66 |       }
  67 |       await page.waitForTimeout(250);
  68 |     } catch (error) {
> 69 |       throw new Error(`${testCase.id}, step ${stepNumber} (${step.command}): ${error.message}`);
     |             ^ Error: TC_Search_18, step 13 (click): locator.click: Timeout 15000ms exceeded.
  70 |     }
  71 |   }
  72 | 
  73 |   // The original JSON exports contain actions/selectors but no explicit expected-result assertions.
  74 |   // These checks confirm that the website remains loaded; add business-specific assertions
  75 |   // after confirming the expected result with the assignment's test-case specification.
  76 |   await expect(page.locator('body')).toBeVisible();
  77 |   expect(page.url()).toContain('cellphones.com.vn');
  78 | }
  79 | 
  80 | module.exports = { runGhostInspectorCase };
  81 | 
```