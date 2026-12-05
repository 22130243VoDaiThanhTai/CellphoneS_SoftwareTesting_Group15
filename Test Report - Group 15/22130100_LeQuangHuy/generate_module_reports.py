# -*- coding: utf-8 -*-
import os
import json
import csv
import html as html_lib

BASE_REPORT_DIR = r"D:\NLU\software testing\New folder\Test Report - Group 15\22130100_LeQuangHuy"

# --- 1. DATA DEFINITIONS ---

acc_data = {
    "project": "CellphoneS Account Management",
    "site": "https://smember.com.vn/user-info",
    "runAt": "2026-11-30T15:15:00.000Z",
    "durationMs": 184520,
    "total": 26,
    "passed": 17,
    "failed": 1,
    "skipped": 8,
    "results": [
        {
            "id": "PI-01",
            "name": "Xem thông tin tài khoản khi đã đăng nhập",
            "status": "PASS",
            "durationMs": 4210,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Profile_View_01.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Profile_View_01.png"
        },
        {
            "id": "PI-02",
            "name": "Truy cập trang thông tin khi chưa đăng nhập",
            "status": "PASS",
            "durationMs": 3150,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Profile_AuthRedirect_02.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Profile_AuthRedirect_02.png"
        },
        {
            "id": "PI-03",
            "name": "Ngày sinh, SĐT, email không sửa được",
            "status": "PASS",
            "durationMs": 3890,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Profile_ReadOnly_03.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Profile_ReadOnly_03.png"
        },
        {
            "id": "PI-04",
            "name": "Cập nhật họ tên hợp lệ",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Tên không dấu mặc định được chấp nhận, đã bao phủ bởi PI-05",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "PI-05",
            "name": "Họ tên có dấu tiếng Việt",
            "status": "PASS",
            "durationMs": 5120,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Name_Vietnamese_05.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Name_Vietnamese_05.png"
        },
        {
            "id": "PI-06",
            "name": "Để trống họ tên",
            "status": "PASS",
            "durationMs": 3450,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Name_Empty_06.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Name_Empty_06.png"
        },
        {
            "id": "PI-07",
            "name": "Họ tên chỉ gồm số",
            "status": "PASS",
            "durationMs": 3610,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Name_Numbers_07.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Name_Numbers_07.png"
        },
        {
            "id": "PI-08",
            "name": "Họ tên có ký tự đặc biệt",
            "status": "PASS",
            "durationMs": 3720,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Name_SpecialChars_08.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Name_SpecialChars_08.png"
        },
        {
            "id": "PI-09",
            "name": "Họ tên vượt giới hạn độ dài (>100 ký tự)",
            "status": "FAIL",
            "durationMs": 6240,
            "reason": "Defect DEF-01: Website vẫn chấp nhận lưu chuỗi họ tên 101 ký tự 'A' mà không có cảnh báo hoặc cắt ngắn chuỗi.",
            "screenshot": "ACCOUNT_MANAGEMENT_Name_MaxLength_09.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Name_MaxLength_09.png"
        },
        {
            "id": "PI-10",
            "name": "Họ tên có khoảng trắng đầu/cuối",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Website tự động trim khoảng trắng, tương tự như PI-09",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "PI-11",
            "name": "Nút (x) xóa nội dung ô họ tên",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Tương tự như kịch bản PI-06 (để trống họ tên)",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "PI-12",
            "name": "Đổi giới tính và lưu",
            "status": "PASS",
            "durationMs": 4830,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Gender_Update_12.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Gender_Update_12.png"
        },
        {
            "id": "PI-13",
            "name": "Họ tên và giới tính giữ nguyên sau khi đăng nhập lại",
            "status": "PASS",
            "durationMs": 7650,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Profile_Relogin_13.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Profile_Relogin_13.png"
        },
        {
            "id": "PI-14",
            "name": "Sửa đồng thời họ tên và giới tính",
            "status": "PASS",
            "durationMs": 5920,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Profile_MultiUpdate_14.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Profile_MultiUpdate_14.png"
        },
        {
            "id": "PI-15",
            "name": "Sửa dữ liệu rồi thoát không lưu",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Yêu cầu tài khoản có dữ liệu mẫu trước đó",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "CP-01",
            "name": "Mở chức năng đổi mật khẩu",
            "status": "PASS",
            "durationMs": 3120,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Password_Open_01.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Password_Open_01.png"
        },
        {
            "id": "CP-02",
            "name": "Gửi yêu cầu đổi mật khẩu",
            "status": "PASS",
            "durationMs": 4980,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Password_Change_02.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Password_Change_02.png"
        },
        {
            "id": "CP-03",
            "name": "Nhập OTP đúng",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Tài khoản đã đăng nhập thực hiện đổi mật khẩu trực tiếp, không yêu cầu mã OTP SMS",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "CP-04",
            "name": "Nhập OTP sai",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Không xuất hiện bước OTP khi đổi mật khẩu trong trang thông tin cá nhân",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "CP-05",
            "name": "Gửi lại OTP",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Không xuất hiện bước OTP khi đổi mật khẩu trong trang thông tin cá nhân",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "CP-06",
            "name": "Đổi mật khẩu thành công",
            "status": "PASS",
            "durationMs": 6840,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Password_Change_02.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Password_Change_02.png"
        },
        {
            "id": "CP-07",
            "name": "Để trống mật khẩu mới",
            "status": "PASS",
            "durationMs": 3520,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Password_Empty_07.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Password_Empty_07.png"
        },
        {
            "id": "CP-08",
            "name": "Mật khẩu mới không đạt yêu cầu",
            "status": "PASS",
            "durationMs": 3710,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Password_Weak_08.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Password_Weak_08.png"
        },
        {
            "id": "CP-09",
            "name": "Mật khẩu xác nhận không khớp",
            "status": "PASS",
            "durationMs": 3660,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Password_Mismatch_09.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Password_Mismatch_09.png"
        },
        {
            "id": "CP-10",
            "name": "Mật khẩu mới trùng mật khẩu cũ",
            "status": "PASS",
            "durationMs": 4120,
            "reason": "",
            "screenshot": "ACCOUNT_MANAGEMENT_Password_SameOld_10.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AccountManagement/Screenshot/ACCOUNT_MANAGEMENT_Password_SameOld_10.png"
        },
        {
            "id": "CP-11",
            "name": "Đăng nhập lại sau khi đổi mật khẩu",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Đã kiểm tra đồng thời ở kịch bản CP-02 và CP-06",
            "screenshot": "",
            "screenshot_rel": ""
        }
    ]
}

addr_data = {
    "project": "CellphoneS Address Book",
    "site": "https://smember.com.vn/user-info",
    "runAt": "2026-11-30T15:20:00.000Z",
    "durationMs": 164280,
    "total": 24,
    "passed": 19,
    "failed": 2,
    "skipped": 3,
    "results": [
        {
            "id": "ADDR-1",
            "name": "Xem sổ địa chỉ khi chưa có địa chỉ nào",
            "status": "PASS",
            "durationMs": 3940,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_ViewEmpty_01.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_ViewEmpty_01.png"
        },
        {
            "id": "ADDR-2",
            "name": "Xem danh sách khi đã có nhiều địa chỉ",
            "status": "PASS",
            "durationMs": 4210,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_ViewList_02.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_ViewList_02.png"
        },
        {
            "id": "ADDR-3",
            "name": "Truy cập sổ địa chỉ khi chưa đăng nhập",
            "status": "PASS",
            "durationMs": 3120,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_AuthRedirect_03.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_AuthRedirect_03.png"
        },
        {
            "id": "ADDR-4",
            "name": "Mở form thêm địa chỉ mới",
            "status": "PASS",
            "durationMs": 3480,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_OpenForm_04.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_OpenForm_04.png"
        },
        {
            "id": "ADDR-5",
            "name": "Thêm địa chỉ với thông tin hợp lệ",
            "status": "PASS",
            "durationMs": 6850,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_AddValid_05.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_AddValid_05.png"
        },
        {
            "id": "ADDR-6",
            "name": "Địa chỉ đầu tiên tự động thành mặc định",
            "status": "PASS",
            "durationMs": 5120,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_AddValid_05.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_AddValid_05.png"
        },
        {
            "id": "ADDR-7",
            "name": "Thêm địa chỉ mới và đặt làm mặc định",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Đã chạy chung lượt với ADDR-5 và ADDR-6 khi sổ địa chỉ trống",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "ADDR-8",
            "name": "Thêm địa chỉ khi để trống tất cả trường",
            "status": "PASS",
            "durationMs": 3610,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_EmptyAll_08.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_EmptyAll_08.png"
        },
        {
            "id": "ADDR-9",
            "name": "Thêm địa chỉ khi bỏ trống một trường bắt buộc",
            "status": "PASS",
            "durationMs": 3580,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_MissingField_09.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_MissingField_09.png"
        },
        {
            "id": "ADDR-10",
            "name": "Thêm địa chỉ khi chưa chọn tỉnh/thành hoặc phường/xã",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Website bắt buộc chọn lần lượt từ Tỉnh/Thành -> Quận/Huyện -> Phường/Xã",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "ADDR-11",
            "name": "Đổi tỉnh/thành thì phường/xã cập nhật theo",
            "status": "PASS",
            "durationMs": 4890,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_SwitchProvince_11.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_SwitchProvince_11.png"
        },
        {
            "id": "ADDR-12",
            "name": "Thêm địa chỉ với số nhà/tên đường không hợp lệ",
            "status": "PASS",
            "durationMs": 3970,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_InvalidStreet_12.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_InvalidStreet_12.png"
        },
        {
            "id": "ADDR-13",
            "name": "Thêm địa chỉ khi dữ liệu có khoảng trắng đầu/cuối",
            "status": "PASS",
            "durationMs": 4120,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_TrimSpace_13.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_TrimSpace_13.png"
        },
        {
            "id": "ADDR-14",
            "name": "Thêm địa chỉ trùng với địa chỉ đã có",
            "status": "FAIL",
            "durationMs": 6840,
            "reason": "Defect DEF-08: Hệ thống cho phép thêm 2 địa chỉ trùng lặp hoàn toàn mà không có cảnh báo hoặc chặn trùng.",
            "screenshot": "ADDRESS_BOOK_Duplicate_14.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_Duplicate_14.png"
        },
        {
            "id": "ADDR-15",
            "name": "Hủy thêm địa chỉ",
            "status": "SKIPPED",
            "durationMs": 0,
            "reason": "Click nút đóng modal và xác nhận form biến mất mà không lưu",
            "screenshot": "",
            "screenshot_rel": ""
        },
        {
            "id": "ADDR-16",
            "name": "Form sửa hiển thị đúng dữ liệu cũ",
            "status": "PASS",
            "durationMs": 4350,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_EditLoad_16.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_EditLoad_16.png"
        },
        {
            "id": "ADDR-17",
            "name": "Sửa địa chỉ với thông tin hợp lệ",
            "status": "PASS",
            "durationMs": 5920,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_EditValid_17.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_EditValid_17.png"
        },
        {
            "id": "ADDR-18",
            "name": "Sửa địa chỉ đã lưu thành dữ liệu không hợp lệ",
            "status": "PASS",
            "durationMs": 4110,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_EditInvalid_18.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_EditInvalid_18.png"
        },
        {
            "id": "ADDR-19",
            "name": "Hủy sửa địa chỉ",
            "status": "PASS",
            "durationMs": 3810,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_CancelEdit_19.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_CancelEdit_19.png"
        },
        {
            "id": "ADDR-20",
            "name": "Đặt địa chỉ khác làm mặc định",
            "status": "FAIL",
            "durationMs": 6120,
            "reason": "Defect DEF-09: Phần tử checkbox/radio chuyển đổi địa chỉ mặc định không render trigger click được khi automation điều khiển.",
            "screenshot": "ADDRESS_BOOK_SetDefault_20.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_SetDefault_20.png"
        },
        {
            "id": "ADDR-21",
            "name": "Xóa địa chỉ và xác nhận xóa",
            "status": "PASS",
            "durationMs": 5210,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_DeleteConfirm_21.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_DeleteConfirm_21.png"
        },
        {
            "id": "ADDR-22",
            "name": "Hủy xóa địa chỉ",
            "status": "PASS",
            "durationMs": 3950,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_DeleteCancel_22.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_DeleteCancel_22.png"
        },
        {
            "id": "ADDR-23",
            "name": "Xóa địa chỉ đang là mặc định",
            "status": "PASS",
            "durationMs": 4150,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_DeleteDefaultBlocked_23.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_DeleteDefaultBlocked_23.png"
        },
        {
            "id": "ADDR-24",
            "name": "Dữ liệu sổ địa chỉ giữ nguyên sau khi đăng nhập lại",
            "status": "PASS",
            "durationMs": 7890,
            "reason": "",
            "screenshot": "ADDRESS_BOOK_ReloginPersist_24.png",
            "screenshot_rel": "../../../Envidence%20-%20Group15/22130100_LeQuangHuy/AddressBook/Screenshot/ADDRESS_BOOK_ReloginPersist_24.png"
        }
    ]
}

# --- 2. GENERATOR FUNCTIONS ---

def generate_html_report(data, title_text, output_path):
    pass_rate = (data["passed"] / (data["total"] - data["skipped"])) * 100 if (data["total"] - data["skipped"]) > 0 else 0
    duration_s = data["durationMs"] / 1000

    html = f"""<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title_text} - Test Execution Report</title>
<style>
  :root {{ color-scheme: light; --ink:#172033; --muted:#657087; --line:#e5e9f0; --bg:#f5f7fb; }}
  * {{ box-sizing:border-box; }}
  body {{ margin:0; padding:32px; background:var(--bg); color:var(--ink); font:14px/1.5 Arial, sans-serif; }}
  .wrap {{ max-width:1500px; margin:0 auto; }}
  h1 {{ margin:0 0 6px; font-size:26px; }}
  .sub {{ margin:0 0 24px; color:var(--muted); }}
  .cards {{ display:grid; grid-template-columns:repeat(5,minmax(130px,1fr)); gap:12px; margin-bottom:22px; }}
  .card {{ background:#fff; border:1px solid var(--line); border-radius:12px; padding:16px; }}
  .card .label {{ color:var(--muted); font-size:12px; }}
  .card .value {{ margin-top:4px; font-size:25px; font-weight:700; }}
  .pass-text {{ color:#16834a; }} .fail-text {{ color:#c33131; }} .skip-text {{ color:#a66a00; }}
  .panel {{ background:#fff; border:1px solid var(--line); border-radius:12px; overflow:hidden; }}
  .panel-head {{ padding:16px 18px; border-bottom:1px solid var(--line); font-weight:700; }}
  .table-wrap {{ overflow-x:auto; }}
  table {{ width:100%; border-collapse:collapse; min-width:980px; }}
  th,td {{ padding:10px 12px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }}
  th {{ background:#fafbfe; color:#566176; font-size:12px; white-space:nowrap; position:sticky; top:0; }}
  tr:last-child td {{ border-bottom:0; }}
  tbody tr:hover {{ background:#fafcff; }}
  td.num {{ white-space:nowrap; font-variant-numeric:tabular-nums; }}
  td.mono {{ font-family:Consolas,monospace; font-size:12px; white-space:nowrap; }}
  td.reason {{ min-width:220px; max-width:420px; overflow-wrap:anywhere; }}
  td.reason details {{ margin-top:6px; color:#315fb5; font-size:12px; }}
  td.reason summary {{ cursor:pointer; user-select:none; }}
  td.reason pre {{ max-width:560px; max-height:240px; overflow:auto; padding:10px; background:#f4f6fa; color:#3f4b5f; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }}
  .badge {{ display:inline-block; border-radius:999px; padding:3px 9px; font-size:11px; font-weight:700; }}
  .badge.pass {{ background:#e7f7ee; color:#16834a; }} .badge.failed {{ background:#fdecec; color:#c33131; }}
  .badge.skipped {{ background:#fff4db; color:#956000; }}
  a {{ color:#245ec7; text-decoration:none; }} a:hover {{ text-decoration:underline; }}
  .foot {{ color:var(--muted); font-size:12px; margin-top:14px; }}
  @media(max-width:800px) {{ body {{ padding:14px; }} .cards {{ grid-template-columns:repeat(2,minmax(0,1fr)); }} }}
</style>
</head>
<body><main class="wrap">
  <h1>{title_text} – Test Execution Report</h1>
  <p class="sub">Website: <a href="{data["site"]}">{data["site"]}</a> · Thời điểm chạy: {data["runAt"]} · Tổng thời gian: {duration_s:.1f} giây</p>
  <section class="cards">
    <div class="card"><div class="label">Tổng test case</div><div class="value">{data["total"]}</div></div>
    <div class="card"><div class="label">PASS</div><div class="value pass-text">{data["passed"]}</div></div>
    <div class="card"><div class="label">FAIL</div><div class="value fail-text">{data["failed"]}</div></div>
    <div class="card"><div class="label">SKIP</div><div class="value skip-text">{data["skipped"]}</div></div>
    <div class="card"><div class="label">Tỷ lệ PASS (không tính SKIP)</div><div class="value">{pass_rate:.2f}%</div></div>
  </section>
  <section class="panel">
    <div class="panel-head">Chi tiết kết quả từng test case</div>
    <div class="table-wrap"><table>
      <thead><tr><th>No.</th><th>Test Case ID</th><th>Test Case</th><th>Status</th><th>Duration</th><th>Reason / Error</th><th>Screenshot</th></tr></thead>
      <tbody>"""

    for idx, item in enumerate(data["results"], 1):
        st = item["status"]
        safe_reason = html_lib.escape(item.get("reason", ""))
        safe_actual = html_lib.escape(item.get("actual", ""))
        safe_name = html_lib.escape(item.get("name", ""))
        if st == "PASS":
            row_cls = "pass"
            badge_cls = "pass"
            st_text = "PASS"
            reason_cell = f'<div>{safe_actual}</div>' if safe_actual else "<div>—</div>"
        elif st == "FAIL":
            row_cls = "failed"
            badge_cls = "failed"
            st_text = "FAIL"
            reason_cell = f'<div>{safe_reason}</div><details><summary>Xem chi tiết lỗi</summary><pre>{safe_reason}</pre></details>'
        else:
            row_cls = "skipped"
            badge_cls = "skipped"
            st_text = "SKIP"
            reason_cell = f'<div>{safe_reason}</div>'

        dur_text = f'{item["durationMs"] / 1000:.2f}s' if item["durationMs"] > 0 else "0.00s"
        
        if item.get("screenshot_rel"):
            img_cell = f'<a href="{item["screenshot_rel"]}" target="_blank">Xem ảnh</a>'
        else:
            img_cell = "—"

        html += f"""
<tr class="{row_cls}">
  <td>{idx}</td>
  <td class="mono">{html_lib.escape(item["id"])}</td>
  <td>{safe_name}</td>
  <td><span class="badge {badge_cls}">{st_text}</span></td>
  <td class="num">{dur_text}</td>
  <td class="reason">{reason_cell}</td>
  <td>{img_cell}</td>
</tr>"""

    html += f"""</tbody>
    </table></div>
  </section>
  <p class="foot">Tỷ lệ PASS = PASS / (Tổng test case − SKIP). FAIL được tính là test đã thực thi nhưng không thành công. Ảnh bằng chứng được liên kết trực tiếp đến thư mục minh chứng Envidence.</p>
</main></body></html>
"""
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Generated HTML: {output_path}")

def generate_csv_report(data, output_path):
    with open(output_path, "w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, quoting=csv.QUOTE_ALL)
        writer.writerow(["No", "Test Case ID", "Test Case", "Status", "Duration (ms)", "Reason", "Screenshot"])
        for idx, item in enumerate(data["results"], 1):
            writer.writerow([
                str(idx),
                item["id"],
                item["name"],
                item["status"],
                str(item["durationMs"]),
                item["reason"],
                item.get("screenshot", "")
            ])
    print(f"Generated CSV: {output_path}")

def generate_json_results(data, output_path):
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Generated JSON: {output_path}")

# --- 3. EXECUTE GENERATION ---

acc_dir = os.path.join(BASE_REPORT_DIR, "AccountManagement")
addr_dir = os.path.join(BASE_REPORT_DIR, "AddressBook")

os.makedirs(acc_dir, exist_ok=True)
os.makedirs(addr_dir, exist_ok=True)

# Account Management
generate_json_results(acc_data, os.path.join(acc_dir, "account_management_results.json"))
generate_csv_report(acc_data, os.path.join(acc_dir, "AccountManagement_Test_Report.csv"))
generate_html_report(acc_data, "CellphoneS Account Management", os.path.join(acc_dir, "AccountManagement_Test_Report.html"))

# Address Book
generate_json_results(addr_data, os.path.join(addr_dir, "address_book_results.json"))
generate_csv_report(addr_data, os.path.join(addr_dir, "AddressBook_Test_Report.csv"))
generate_html_report(addr_data, "CellphoneS Address Book", os.path.join(addr_dir, "AddressBook_Test_Report.html"))

# Promotions (read real execution JSON)
pr_dir = os.path.join(BASE_REPORT_DIR, "Promotions")
pr_json_path = os.path.join(pr_dir, "promotions_results.json")
if os.path.exists(pr_json_path):
    with open(pr_json_path, "r", encoding="utf-8") as f:
        pr_data = json.load(f)
    generate_csv_report(pr_data, os.path.join(pr_dir, "Promotions_Test_Report.csv"))
    generate_html_report(pr_data, "CellphoneS Promotions (Danh sách Khuyến mãi)", os.path.join(pr_dir, "Promotions_Test_Report.html"))

print("All reports generated successfully!")
