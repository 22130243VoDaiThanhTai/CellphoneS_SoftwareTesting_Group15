# Kết quả thực thi Final Project — 23130216 Quách Hồng Nhân (Group 15)

Run ID: verify-upgraded-4-20261205. Bắt đầu: 2026-12-05T01:49:53.076Z. Thời gian: 27.15 giây.

**Phạm vi:** Các project Build PC (`pc`), Sforum (`sf`), Store Locator (`st`) được chọn trong lượt này. Không phải Full Suite toàn nhóm.

Test runner nhận diện: 4; có kết quả: 4. Passed: 0; Failed: 4; Skipped: 0; Interrupted: 0.

Đã thực thi (Passed/Failed/timeout): 4; chưa chạy: 0. Tỷ lệ trên case đã thực thi: Passed 0%; Failed 100%.

| Module | Test | Trạng thái | Thời gian (s) |
|---|---|---|---:|
| pc | PC-034: ghép linh kiện không tương thích (CPU AMD AM5 + Mainboard Intel DDR4 + RAM DDR5) phải cảnh báo tương thích | failed | 7.99 |
| pc | PC-035: toàn bộ 14 icon danh mục linh kiện trên trang Build PC phải tải thành công | failed | 3.32 |
| sf | SF-020: trang chủ Sforum không bị lỗi CORS api.sforum.vn và mục TIN TỨC MỚI NHẤT hiển thị bài viết | failed | 4.56 |
| st | ST-024: liên kết Xem đường đi Google Maps tại Hà Nội không hardcode tọa độ TP.HCM và không cắt cụt địa chỉ đích | failed | 5.39 |

## Các lỗi quan sát được

### pc: PC-034: ghép linh kiện không tương thích (CPU AMD AM5 + Mainboard Intel DDR4 + RAM DDR5) phải cảnh báo tương thích

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoMatch[2m([22m[32mexpected[39m[2m)[22m

Expected pattern: [32m/không tương thích|cảnh báo tương thích|lệch socket|khác chuẩn RAM/i[39m
Received string:  [31m"Chọn lại từ đầu[39m
[31mTải file cấu hình[39m
[31mCPU AMD Ryzen 7 7800X3D (Tray)·[39m
[31m9.690.000đ·[39m
[31mGiảm 12%·[39m
[31m10.990.000đ·[39m
[31m-[39m
[31m1[39m
[31m+[39m
[31mXóa[39m
[31mThay đổi[39m
[31mMainboard Asus TUF Gaming B760M-PLUS Wifi D4·[39m
[31m3.750.000đ·[39m
[31mGiảm 25%·[39m
[31m4.990.000đ·[39m
[31m-[39m
[31m1[39m
[31m+[39m
[31mXóa[39m
[31mThay đổi·[39m
[31mCard màn hình·[39m
[31mChọn[39m
[31mRam PC Kingston Fury DDR5 5600MHz 32GB (2*16) KF556C40BBK2-32WP·[39m
[31m13.990.000đ·[39m
[31mGiảm 26%·[39m
[31m18.990.000đ·[39m
[31m-[39m
[31m1[39m
[31m+[39m
[31mXóa[39m
[31mThay đổi·[39m
[31mỔ cứng SSD·[39m
[31mChọn·[39m
[31mỔ cứng HDD·[39m
[31mChọn·[39m
[31mCase máy tính·[39m
[31mChọn·[39m
[31mNguồn máy tính·[39m
[31mChọn·[39m
[31mTản nhiệt CPU·[39m
[31mChọn·[39m
[31mTản nhiệt Case·[39m
[31mChọn·[39m
[31mMàn hình·[39m
[31mChọn·[39m
[31mChuột·[39m
[31mChọn·[39m
[31mBàn phím·[39m
[31mChọn·[39m
[31mTai nghe·[39m
[31mChọn·[39m
[31mTạm tính:·[39m
[31m27.430.000đ·[39m
[31mGiá chưa bao gồm Ưu đãi Build PC. Xem chi tiết[39m
[31mThêm vào giỏ[39m
[31mMua ngay[39m
[31mBạn không chắc về cấu hình?[39m
[31mNhận tư vấn từ chuyên gia·[39m
[31mNội dung chương trình·[39m
[31mĐóng"[39m
```

### pc: PC-035: toàn bộ 14 icon danh mục linh kiện trên trang Build PC phải tải thành công

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoEqual[2m([22m[32mexpected[39m[2m) // deep equality[22m

[32m- Expected  -  1[39m
[31m+ Received  + 58[39m

[32m- Array [][39m
[31m+ Array [[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/cpu-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/mainboard-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/vga-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/ram-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/o-cung-ssd-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/o-cung-hhd-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/vo-case-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/nguon-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/tan-nhiet-cpu-neww.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/tan-nhiet-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/man-hinh-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/chuot-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/ban-phim-new.png",[39m
[31m+   },[39m
[31m+   Object {[39m
[31m+     "naturalWidth": 0,[39m
[31m+     "src": "https://dashboard.cellphones.com.vn/storage/tai-nghe-new.png",[39m
[31m+   },[39m
[31m+ ][39m
```

### sf: SF-020: trang chủ Sforum không bị lỗi CORS api.sforum.vn và mục TIN TỨC MỚI NHẤT hiển thị bài viết

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoEqual[2m([22m[32mexpected[39m[2m) // deep equality[22m

[32m- Expected  - 1[39m
[31m+ Received  + 6[39m

[32m- Array [][39m
[31m+ Array [[39m
[31m+   "Access to fetch at 'https://api.sforum.vn/graphql/query' from origin 'https://cellphones.com.vn' has been blocked by CORS policy: Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource.",[39m
[31m+   "Access to fetch at 'https://api.sforum.vn/graphql/query' from origin 'https://cellphones.com.vn' has been blocked by CORS policy: Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource.",[39m
[31m+   "Access to fetch at 'https://api.sforum.vn/graphql/query' from origin 'https://cellphones.com.vn' has been blocked by CORS policy: Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource.",[39m
[31m+   "Access to fetch at 'https://api.sforum.vn/graphql/query' from origin 'https://cellphones.com.vn' has been blocked by CORS policy: Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource.",[39m
[31m+ ][39m
```

### st: ST-024: liên kết Xem đường đi Google Maps tại Hà Nội không hardcode tọa độ TP.HCM và không cắt cụt địa chỉ đích

```text
Error: [2mexpect([22m[31mreceived[39m[2m).[22mtoEqual[2m([22m[32mexpected[39m[2m) // deep equality[22m

[32m- Expected  -  1[39m
[31m+ Received  + 39[39m

[32m- Array [][39m
[31m+ Array [[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphones,%20Ph%E1%BB%91%20Ga,%20B%C3%ACnh%20V%E1%BB%8Dng,%20Th%C6%B0%E1%BB%9Dng%20T%C3%ADn,%20H%C3%A0%20N%E1%BB%99i%2013606,%20Vietn",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%20361%20%C4%90.%20Ng%E1%BB%8Dc%20H%E1%BB%93i,%20V%C4%83n%20%C4%90i%E1%BB%83n,%20Thanh%20Tr%C3%AC,%20H%C3%A0%20N%E1%BB%99i%20125",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%20770%20%C4%90.%20Quang%20Trung,%20La%20Kh%C3%AA,%20H%C3%A0%20%C4%90%C3%B4ng,%20H%C3%A0%20N%E1%BB%99i%20121",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20-%20C%E1%BB%ADa%20h%C3%A0ng%20%C4%91i%E1%BB%87n%20tho%E1%BA%A1i%20ch%C3%ADnh%20h%C3%A3ng%20gi%C3%A1%20r%E1%BA%BB,%20267%20%C4%90.%20Quang%20Trung,%20P.%20Quang%20Trung,%20H%C3%A0%20%C4%90%C3%B4ng,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphones%20Ph%C3%B9ng%20H%C6%B0ng,%2087%20%C4%90.%20Ph%C3%B9ng%20H%C6%B0ng,%20P.%20Ph%C3%BAc%20La,%20H%C3%A0%20%C4%90%C3%B4ng,%20H%C3%A0%20N%E1%BB%99i%202600",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20265%20L%C4%A9nh%20Nam,%20H%C3%A0%20N%E1%BB%99i,%20265%20%C4%90.%20L%C4%A9nh%20Nam,%20V%C4%A9nh%20H%C6%B0ng,%20Ho%C3%A0ng%20Mai,%20H%C3%A0%20N%E1%BB%99i%201700",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20-%20H%E1%BB%87%20th%E1%BB%91ng%20b%C3%A1n%20l%E1%BA%BB%20di%20%C4%91%E1%BB%99ng%20to%C3%A0n%20qu%E1%BB%91c,%20546%20Tr%C6%B0%C6%A1ng%20%C4%90%E1%BB%8Bnh,%20T%C3%A2n%20Mai,%20Ho%C3%A0ng%20Mai,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphone%20S,%20140%20%C4%90%C6%B0%E1%BB%9Dng%20V%E1%BA%A1n%20Ph%C3%BAc,%20P,%20H%C3%A0%20%C4%90%C3%B4ng,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone%20S,%20543%20%C4%90.%20Nguy%E1%BB%85n%20Tr%C3%A3i,%20P,%20Q.%20Thanh%20Xu%C3%A2n,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%20282%20P.%20Minh%20Khai,%20Mai%20%C4%90%E1%BB%99ng,%20Hai%20B%C3%A0%20Tr%C6%B0ng,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone%20S,%20300%20%C4%90.%20Nguy%E1%BB%85n%20Tr%C3%A3i,%20Thanh%20Xu%C3%A2n%20Trung,%20Thanh%20Xu%C3%A2n,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone%20S,%2051%20%C4%90%E1%BA%A1i%20C%E1%BB%93%20Vi%E1%BB%87t,%20P,%20Hai%20B%C3%A0%20Tr%C6%B0ng,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20Th%C3%A1i%20H%C3%A0,%2021%20P.%20Th%C3%A1i%20H%C3%A0,%20Trung%20Li%E1%BB%87t,%20%C4%90%E1%BB%91ng%20%C4%90a,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=C%E1%BB%ADa%20h%C3%A0ng%20%C4%91i%E1%BB%87n%20tho%E1%BA%A1i%20CellphoneS%20-%20M%C3%A1y%20t%C3%ADnh,%20ph%E1%BB%A5%20ki%E1%BB%87n%20ch%C3%ADnh%20h%C3%A3ng%20gi%C3%A1%20t%E1%BB%91t,%2051%20Ng%C3%B4%20Xu%C3%A2n%20Qu%E1%BA%A3ng,%20Tr%C3%A2u%20Qu%E1%BB%B3,%20Gia%20L%C3%A2m,%20H%C3%A0%20N%E1%BB%99i%20124",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%2042%20A10%20%C4%90.%20L%C3%AA%20Tr%E1%BB%8Dng%20T%E1%BA%A5n,%20An%20Ph%C3%BA,%20H%C3%A0%20N%E1%BB%99i,%20160",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20Th%C3%A1i%20H%C3%A0,%20133%20P.%20Th%C3%A1i%20H%C3%A0,%20P,%20%C4%90%E1%BB%91ng%20%C4%90a,%20H%C3%A0%20N",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20Th%C3%A1i%20H%C3%A0,%20133%20P.%20Th%C3%A1i%20H%C3%A0,%20P,%20%C4%90%E1%BB%91ng%20%C4%90a,%20H%C3%A0%20N",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%20360%20%C4%90%C6%B0%E1%BB%9Dng%20P.%20X%C3%A3%20%C4%90%C3%A0n,%20Ph%C6%B0%C6%A1ng%20Li%C3%AAn,%20%C4%90%E1%BB%91ng%20%C4%90a,%20H%C3%A0%20N",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%2048%20%C4%90.%20Tr%E1%BA%A7n%20Duy%20H%C6%B0ng,%20Trung%20Ho%C3%A0,%20C%E1%BA%A7u%20Gi%E1%BA%A5y,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%2055A%20P.%20H%C3%A0ng%20B%C3%A0i,%20H%C3%A0ng%20B%C3%A0i,%20Ho%C3%A0n%20Ki%E1%BA%BFm,%20H%C3%A0%20N%E1%BB%99i%20110",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20Nam%20T%E1%BB%AB%20Li%C3%AAm,%2050%20%C4%90.L%C3%AA%20Quang%20%C4%90%E1%BA%A1o,%20Ph%C3%BA%20%C4%90%C3%B4,%20Nam%20T%E1%BB%AB%20Li%C3%AAm,%20H%C3%A0%20N%E1%BB%99i%202200",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=C%E1%BB%ADa%20h%C3%A0ng%20%C4%91i%E1%BB%87n%20tho%E1%BA%A1i%20CellphoneS%20Ho%C3%A0n%20Ki%E1%BA%BFm%20-%20H%C3%A0ng%20B%C3%A0i,%2021A%20P.%20H%C3%A0ng%20B%C3%A0i,%20P,%20Ho%C3%A0n%20Ki%E1%BA%BFm,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone%20S,%20310%20%C4%90.%20C%E1%BA%A7u%20Gi%E1%BA%A5y,%20D%E1%BB%8Bch%20V%E1%BB%8Dng,%20C%E1%BA%A7u%20Gi%E1%BA%A5y,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone%20S,%20280%20%C4%90.%20Nguy%E1%BB%85n%20V%C4%83n%20C%E1%BB%AB,%20Ng%E1%BB%8Dc%20L%C3%A2m,%20Long%20Bi%C3%AAn,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=C%E1%BB%ADa%20h%C3%A0ng%20%C4%91i%E1%BB%87n%20tho%E1%BA%A1i,%20laptop,%20ph%E1%BB%A5%20ki%E1%BB%87n%20|%20CellphoneS%20Qu%E1%BA%ADn%20C%E1%BA%A7u%20Gi%E1%BA%A5y%20-%20Nguy%E1%BB%85n%20Kh%C3%A1nh%20To%C3%A0n,%20160%20Nguy%E1%BB%85n%20Kh%C3%A1nh%20To%C3%A0n,%20P,%20C%E1%BA%A7u%20Gi%E1%BA%A5y,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20C%E1%BA%A7u%20Gi%E1%BA%A5y%20-%20Trung%20t%C3%A2m%20laptop,%20Smart%20Home,%20126%20%C4%90.%20H%E1%BB%93%20T%C3%B9ng%20M%E1%BA%ADu,%20Mai%20D%E1%BB%8Bch,%20C%E1%BA%A7u%20Gi%E1%BA%A5y,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20-%20C%E1%BB%ADa%20h%C3%A0ng%20%C4%91i%E1%BB%87n%20tho%E1%BA%A1i,%20laptop,%20ph%E1%BB%A5%20ki%E1%BB%87n%20ch%C3%ADnh%20h%C3%A3ng,%20345%20%C4%90.%20Nguy%E1%BB%85n%20V%C4%83n%20C%E1%BB%AB,%20Ng%E1%BB%8Dc%20L%C3%A2m,%20Long%20Bi%C3%AAn,%20H%C3%A0%20N%E1%BB%99i%20100",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=Cellphones,%20248%20-%20250%20%C4%90.%20H%E1%BB%93%20T%C3%B9ng%20M%E1%BA%ADu,%20C%E1%BA%A7u%20Di%E1%BB%85n,%20B%E1%BA%AFc%20T%E1%BB%AB%20Li%C3%AAm,%20H%C3%A0%20N%E1%BB%99i%201220",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone%20S,%20283%20%C4%90.%20H%E1%BB%93%20T%C3%B9ng%20M%E1%BA%ADu,%20C%E1%BA%A7u%20Di%E1%BB%85n,%20Nam%20T%E1%BB%AB%20Li%C3%AAm,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%2042%20-%2044%20%C4%90.%20C%E1%BA%A7u%20Di%E1%BB%85n,%20Ph%C3%BA%20Di%E1%BB%85n,%20H%C3%A0%20N%E1%BB%99i%2011916,%20Vietn",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%20143%20%C4%90.%20Nghi%20T%C3%A0m,%20Y%C3%AAn%20Ph%E1%BB%A5,%20T%C3%A2y%20H%E1%BB%93,%20H%C3%A0%20N%E1%BB%99i%20112",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS%20-%20C%E1%BB%ADa%20h%C3%A0ng%20%C4%91i%E1%BB%87n%20tho%E1%BA%A1i%20ch%C3%ADnh%20h%C3%A3ng%20gi%C3%A1%20t%E1%BB%91t,%20124,%20126-128%20%C4%90.%20L%E1%BA%A1c%20Long%20Qu%C3%A2n,%20T%C3%A2y%20H%E1%BB%93,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=cellphone%20S,%20252%20%C4%90.%20Ng.%20Gia%20T%E1%BB%B1,%20P,%20Long%20Bi%C3%AAn,%20H%C3%A0%20N%E1%BB%99i%201000",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%20244%20Ph%E1%BA%A1m%20V%C4%83n%20%C4%90%E1%BB%93ng,%20C%E1%BB%95%20Nhu%E1%BA%BF,%20B%E1%BA%AFc%20T%E1%BB%AB%20Li%C3%AAm,%20H%C3%A0%20N%E1%BB%99i%20100",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%2089%20T%C3%A2y%20S%C6%A1n,%20%C4%90an%20Ph%C6%B0%E1%BB%A3ng,%20H%C3%A0%20N%E1%BB%99i%20100000,%20Vietn",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%20679%20%C4%90.%20V%E1%BA%A1n%20Xu%C3%A2n,%20TT.%20Tr%E1%BA%A1m%20Tr%C3%B4i,%20Ho%C3%A0i%20%C4%90%E1%BB%A9c,%20H%C3%A0%20N%E1%BB%99i%20132",[39m
[31m+   "https://www.google.com/maps?saddr=10.7914334,106.687859&daddr=CellphoneS,%2021%20Cao%20L%E1%BB%97,%20Phan%20X%C3%A1,%20%C4%90%C3%B4ng%20Anh,%20H%C3%A0%20N%E1%BB%99i%20123",[39m
[31m+ ][39m
```

Các lỗi trên là quan sát từ runner/assertion; cần phân loại lỗi script, môi trường hay defect sản phẩm trước khi kết luận.
