import os
import sys
import time

# Ensure immediate unbuffered output
sys.stdout.reconfigure(line_buffering=True)

from playwright.sync_api import sync_playwright

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.append(BASE_DIR)
sys.path.append(os.path.join(BASE_DIR, "AccountManagement"))
sys.path.append(os.path.join(BASE_DIR, "AddressBook"))

from test_account_management import AccountManagementTester
from test_address_book import AddressBookTester
from log_image_generator import generate_log_image
from excel_reporter import update_defect_excel

DEFECT_TITLES = {
    "DEF-01": "Họ tên vượt giới hạn 100 ký tự vẫn được chấp nhận",
    "DEF-02": "Cập nhật từ hai tab có nguy cơ ghi đè dữ liệu cá nhân",
    "DEF-03": "Phiên cũ có thể tiếp tục thao tác sau khi đổi mật khẩu",
    "DEF-04": "Mật khẩu cũ vẫn có thể được sử dụng sau khi đổi mật khẩu",
    "DEF-05": "Quy tắc độ dài mật khẩu mới có thể không nhất quán",
    "DEF-06": "Phiên hết hạn nhưng thao tác lưu có thể không được xử lý đúng",
    "DEF-07": "Đổi mật khẩu trùng mật khẩu hiện tại có thể phản hồi không nhất quán",
    "DEF-08": "Cho phép thêm địa chỉ trùng với địa chỉ đã lưu",
    "DEF-09": "Chuyển địa chỉ mặc định có thể không cập nhật đúng trạng thái",
    "DEF-10": "Nhấn Lưu liên tiếp có thể tạo nhiều bản ghi địa chỉ giống nhau"
}

def main():
    env_path = os.path.join(BASE_DIR, ".env")
    evidence_dir = os.path.join(BASE_DIR, "Evidence")
    excel_path = os.path.join(BASE_DIR, "Defects", "22130100_LeQuangHuy_Defects.xlsx")
    
    os.makedirs(evidence_dir, exist_ok=True)
    
    print("=" * 70, flush=True)
    print("STARTING CELLPHONES DEFECT AUTOMATION TEST SUITE - LE QUANG HUY", flush=True)
    print("=" * 70, flush=True)
    print(f"Evidence Dir : {evidence_dir}", flush=True)
    print(f"Excel Report : {excel_path}", flush=True)
    print("-" * 70, flush=True)
    
    acc_tester = AccountManagementTester(env_path, evidence_dir)
    addr_tester = AddressBookTester(env_path, evidence_dir)
    
    results = []
    
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        
        # 1. Run Account Management defects (DEF-01 to DEF-07)
        acc_methods = [
            ("DEF-01", acc_tester.run_def_01),
            ("DEF-02", acc_tester.run_def_02),
            ("DEF-03", acc_tester.run_def_03),
            ("DEF-04", acc_tester.run_def_04),
            ("DEF-05", acc_tester.run_def_05),
            ("DEF-06", acc_tester.run_def_06),
            ("DEF-07", acc_tester.run_def_07),
        ]
        
        for def_id, test_fn in acc_methods:
            print(f"\n>>> Running {def_id}: {DEFECT_TITLES[def_id]}...", flush=True)
            try:
                res = test_fn(browser)
                results.append(res)
                log_img_path = os.path.join(evidence_dir, f"{def_id}_log.png")
                generate_log_image(def_id, DEFECT_TITLES[def_id], res["logs"], log_img_path)
                with open(os.path.join(evidence_dir, f"{def_id}_log.txt"), "w", encoding="utf-8") as f:
                    f.write("\n".join(res["logs"]))
                print(f"    => {def_id} DONE [Status: {res['status']}]", flush=True)
            except Exception as e:
                print(f"    => {def_id} EXCEPTION: {e}", flush=True)
                
        # 2. Run Address Book defects (DEF-08 to DEF-10)
        addr_methods = [
            ("DEF-08", addr_tester.run_def_08),
            ("DEF-09", addr_tester.run_def_09),
            ("DEF-10", addr_tester.run_def_10),
        ]
        
        for def_id, test_fn in addr_methods:
            print(f"\n>>> Running {def_id}: {DEFECT_TITLES[def_id]}...", flush=True)
            try:
                res = test_fn(browser)
                results.append(res)
                log_img_path = os.path.join(evidence_dir, f"{def_id}_log.png")
                generate_log_image(def_id, DEFECT_TITLES[def_id], res["logs"], log_img_path)
                with open(os.path.join(evidence_dir, f"{def_id}_log.txt"), "w", encoding="utf-8") as f:
                    f.write("\n".join(res["logs"]))
                print(f"    => {def_id} DONE [Status: {res['status']}]", flush=True)
            except Exception as e:
                print(f"    => {def_id} EXCEPTION: {e}", flush=True)
                
        browser.close()

    # 3. Update Excel File with results and embedded images
    print("\n" + "=" * 70, flush=True)
    print("UPDATING EXCEL DEFECT WORKBOOK & EMBEDDING EVIDENCE...", flush=True)
    print("=" * 70, flush=True)
    update_defect_excel(results, excel_path, evidence_dir)
    
    print("\n" + "=" * 70, flush=True)
    print(f"ALL DEFECTS EXECUTED & REPORT UPDATED!", flush=True)
    print(f"Total verified defects: {len(results)}/10", flush=True)
    print(f"Evidence files stored in: {evidence_dir}", flush=True)
    print("=" * 70, flush=True)

if __name__ == "__main__":
    main()
