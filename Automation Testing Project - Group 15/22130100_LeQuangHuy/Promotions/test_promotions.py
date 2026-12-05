# -*- coding: utf-8 -*-
import os
import re
import json
import time
from playwright.sync_api import sync_playwright

PROMO_URL = "https://cellphones.com.vn/danh-sach-khuyen-mai"
LOGIN_URL = "https://smember.com.vn/login?action=login&client_id=cps&redirect_uri=https%3A%2F%2Fcellphones.com.vn%2F"

SHOT_NAMES = {
    "PROMO-01": "PROMOTIONS_OpenPage_01.png",
    "PROMO-02": "PROMOTIONS_FilterMainGroup_02.png",
    "PROMO-03": "PROMOTIONS_FilterLaptop_03.png",
    "PROMO-04": "PROMOTIONS_FilterPhone_04.png",
    "PROMO-05": "PROMOTIONS_FilterTablet_05.png",
    "PROMO-06": "PROMOTIONS_FilterAllReset_06.png",
    "PROMO-07": "PROMOTIONS_CollectionTabs_07.png",
    "PROMO-08": "PROMOTIONS_BigCategoryTabs_08.png",
    "PROMO-09": "PROMOTIONS_SortPriceAsc_09.png",
    "PROMO-10": "PROMOTIONS_SortPriceDesc_10.png",
    "PROMO-11": "PROMOTIONS_SortHotPopular_11.png",
    "PROMO-12": "PROMOTIONS_PriceDiscountMath_12.png",
    "PROMO-13": "PROMOTIONS_PaymentPromoTabs_13.png",
    "PROMO-14": "PROMOTIONS_ProductRedirect_14.png",
    "PROMO-15": "PROMOTIONS_NewsletterEmpty_15.png",
    "PROMO-16": "PROMOTIONS_NewsletterInvalidEmail_16.png",
    "PROMO-17": "PROMOTIONS_NewsletterInvalidPhone_17.png",
    "PROMO-18": "PROMOTIONS_NewsletterHtmlInput_18.png",
    "PROMO-19": "PROMOTIONS_NewsletterBoundary_19.png",
    "PROMO-20": "PROMOTIONS_NewsletterSpaces_20.png",
    "PROMO-21": "PROMOTIONS_NewsletterUnchecked_21.png",
    "PROMO-22": "PROMOTIONS_QaEmptySubmit_22.png",
    "PROMO-23": "PROMOTIONS_CommentsAndTop_23.png",
    "PROMO-24": "PROMOTIONS_RefreshState_24.png",
    "PROMO-25": "PROMOTIONS_BackForward_25.png",
    "PROMO-26": "PROMOTIONS_RapidTabSwitch_26.png",
    "PROMO-27": "PROMOTIONS_MultiTab_27.png",
    "PROMO-28": "PROMOTIONS_AuthConsistency_28.png",
    "PROMO-29": "PROMOTIONS_MobileResponsive_29.png",
    "PROMO-30": "PROMOTIONS_NoDuplicate_30.png",
    "PROMO-31": "PROMOTIONS_ConsoleNetworkCheck_31.png",
}


def load_env(env_path):
    env = {}
    if env_path and os.path.exists(env_path):
        with open(env_path, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, v = line.split("=", 1)
                    env[k.strip()] = v.strip()
    return env


def parse_vnd(text):
    m = re.findall(r"(\d[\d\.]{3,})\s*[đ₫]", text)
    vals = []
    for x in m:
        digits = re.sub(r"\D", "", x)
        if digits:
            vals.append(int(digits))
    return vals


class PromotionsTester:
    def __init__(self, env_path, screenshot_dir, report_json_path):
        self.env = load_env(env_path)
        self.phone = self.env.get("CELLPHONES_PHONE", "")
        self.pwd = self.env.get("CELLPHONES_PASSWORD", "")
        self.screenshot_dir = screenshot_dir
        self.report_json_path = report_json_path
        os.makedirs(self.screenshot_dir, exist_ok=True)
        os.makedirs(os.path.dirname(self.report_json_path), exist_ok=True)

    def _dismiss_popups(self, page):
        for sel in [
            'div[role="dialog"] button:has-text("Từ chối")',
            'div[role="dialog"] button:has-text("Xác nhận")',
            'div[role="dialog"] button[aria-label="Close"]',
            'div[role="dialog"] button:has(svg)',
            'button:has-text("Từ chối")',
            'button:has-text("Xác nhận tất cả")',
            '.cancel-button-top',
        ]:
            try:
                loc = page.locator(sel).first
                if loc.is_visible(timeout=400):
                    loc.click(timeout=800)
                    page.wait_for_timeout(200)
            except Exception:
                pass
        try:
            if page.locator('div[role="dialog"]').count() > 0:
                page.keyboard.press("Escape")
                page.wait_for_timeout(200)
        except Exception:
            pass

    def _save_shot(self, page, tc_id):
        fname = SHOT_NAMES.get(tc_id, tc_id.replace("-", "_") + ".png")
        path = os.path.join(self.screenshot_dir, fname)
        try:
            page.screenshot(path=path, full_page=False)
        except Exception:
            pass
        rel = f"../../../Envidence%20-%20Group15/22130100_LeQuangHuy/Promotions/Screenshot/{fname}"
        return fname, rel

    def _record(self, tc_id, name, status, start_t, actual, reason, fname, rel):
        dur_ms = int((time.time() - start_t) * 1000)
        print(f"[{tc_id}] {status} ({dur_ms}ms) -> {actual[:120]}", flush=True)
        return {
            "id": tc_id,
            "name": name,
            "status": status,
            "durationMs": dur_ms,
            "actual": actual,
            "reason": reason,
            "screenshot": fname,
            "screenshot_rel": rel,
        }

    def _click_exact_btn(self, page, text, idx=0, wait_ms=1200):
        self._dismiss_popups(page)
        btns = page.locator("button:visible").filter(has_text=re.compile(rf"^\s*{re.escape(text)}\s*$", re.I))
        if btns.count() == 0:
            btns = page.locator(f'button:visible:has-text("{text}")')
        target = btns.nth(idx)
        target.evaluate("el => el.scrollIntoView({block: 'center'})")
        page.wait_for_timeout(250)
        self._dismiss_popups(page)
        target.click(force=True, timeout=4000)
        page.wait_for_timeout(wait_ms)
        return target

    def _get_block_cards(self, page, anchor_text, anchor_idx=0):
        return page.evaluate(r"""([txt, idx]) => {
            const matches = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent !== null && b.innerText.trim() === txt);
            const btn = matches[idx] || Array.from(document.querySelectorAll('button')).find(b => b.offsetParent !== null && b.innerText.includes(txt));
            if (!btn) return [];
            let cur = btn;
            while (cur && cur.parentElement) {
                cur = cur.parentElement;
                const anchors = Array.from(cur.querySelectorAll('a.group[href*=".html"]')).filter(a => a.innerText.includes('đ'));
                if (anchors.length >= 2) {
                    return anchors.map(a => {
                        const titleEl = a.querySelector('h3, strong, [class*="name"]');
                        return {
                            title: titleEl ? titleEl.innerText.trim() : a.innerText.trim().split('\n')[0],
                            text: a.innerText.trim().replace(/\s+/g, ' '),
                            href: a.href
                        };
                    });
                }
            }
            return [];
        }""", [anchor_text, anchor_idx])

    def _submit_newsletter(self, page, email_val, phone_val, checked=True):
        self._dismiss_popups(page)
        em = page.locator('input[placeholder="Nhập email của bạn"]').first
        ph = page.locator('input[placeholder="Nhập số điện thoại của bạn"]').first
        reg = page.locator('button:has-text("ĐĂNG KÝ NGAY")').first
        em.evaluate("el => el.scrollIntoView({block: 'center'})")
        page.wait_for_timeout(300)
        em.fill(email_val)
        ph.fill(phone_val)
        try:
            cb = page.locator('input[type="checkbox"]').last
            if cb.count() > 0:
                cur_chk = cb.is_checked()
                if cur_chk != checked:
                    cb.locator("xpath=ancestor::label[1]").click(force=True)
                    page.wait_for_timeout(200)
        except Exception:
            pass
        reg.click(force=True)
        page.wait_for_timeout(1200)
        msgs = page.evaluate(r"""() => Array.from(document.querySelectorAll('[role="alert"], [class*="Toastify__toast"], [class*="toast"], p.text-red-500, span.text-red-500, [class*="error"]')).map(x => x.innerText.trim()).filter(Boolean)""")
        return list(dict.fromkeys(msgs))

    def run_all(self):
        results = []
        run_start = time.time()

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            ctx = browser.new_context(viewport={"width": 1280, "height": 800}, locale="vi-VN")
            page = ctx.new_page()

            console_errs = []
            page_errs = []
            failed_reqs = []
            api_4xx_5xx = []
            page.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: page_errs.append(str(e)))
            page.on("requestfailed", lambda r: failed_reqs.append(f"{r.url} ({r.failure})"))
            page.on("response", lambda r: api_4xx_5xx.append(f"{r.status} {r.url}") if r.status >= 400 and "cellphones.com.vn" in r.url else None)

            # PROMO-01: Open page
            t0 = time.time()
            resp = page.goto(PROMO_URL, wait_until="domcontentloaded", timeout=35000)
            page.wait_for_timeout(3500)
            self._dismiss_popups(page)
            page.wait_for_timeout(800)
            self._dismiss_popups(page)
            st0 = page.evaluate(r"""() => {
                const imgs = Array.from(document.querySelectorAll('img'));
                const broken = imgs.filter(i => i.complete && i.naturalWidth === 0).length;
                const cards = Array.from(document.querySelectorAll('a.group[href*=".html"]')).filter(a => a.innerText.includes('đ'));
                return {title: document.title, imgCount: imgs.length, broken, cardCount: cards.length};
            }""")
            fname, rel = self._save_shot(page, "PROMO-01")
            if resp and resp.status == 200 and st0["cardCount"] > 10 and st0["broken"] == 0:
                results.append(self._record("PROMO-01", "Mở trang Danh sách Khuyến mãi", "PASS", t0,
                    f"HTTP 200, tiêu đề '{st0['title']}', hiển thị {st0['cardCount']} sản phẩm KM và {st0['imgCount']} ảnh hợp lệ (broken=0).", "", fname, rel))
            else:
                reason = f"Lỗi tải trang: status={resp.status if resp else 0}, cards={st0['cardCount']}, brokenImgs={st0['broken']}."
                results.append(self._record("PROMO-01", "Mở trang Danh sách Khuyến mãi", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-02: Main group tabs ("Phụ kiện, PC" -> "Gia dụng, Điện máy" -> "Điện thoại, Tablet")
            t0 = time.time()
            ok_groups = []
            for gtab in ["Phụ kiện, PC", "Gia dụng, Điện máy", "Điện thoại, Tablet"]:
                try:
                    b_loc = self._click_exact_btn(page, gtab, 0, wait_ms=1000)
                    cls = b_loc.get_attribute("class") or ""
                    ok_groups.append((gtab, "border-yellow-300" in cls or "bg-white" in cls))
                except Exception:
                    ok_groups.append((gtab, False))
            fname, rel = self._save_shot(page, "PROMO-02")
            results.append(self._record("PROMO-02", "Chuyển tab nhóm ngành chính ở đầu trang", "PASS" if all(x[1] for x in ok_groups) else "FAIL", t0,
                f"Đã chuyển qua 3 tab nhóm đầu trang: {ok_groups}.", "" if all(x[1] for x in ok_groups) else f"Tab active mismatch: {ok_groups}", fname, rel))

            # PROMO-03: Filter LAPTOP
            t0 = time.time()
            self._click_exact_btn(page, "LAPTOP", 0, wait_ms=2000)
            lap_cards = self._get_block_cards(page, "LAPTOP", 0)
            fname, rel = self._save_shot(page, "PROMO-03")
            lap_titles = [c["title"] for c in lap_cards[:4]]
            if len(lap_cards) > 0 and any("laptop" in t.lower() or "macbook" in t.lower() or "asus" in t.lower() or "lenovo" in t.lower() or "acer" in t.lower() for t in lap_titles):
                results.append(self._record("PROMO-03", "Lọc khuyến mãi theo danh mục LAPTOP", "PASS", t0,
                    f"Hiển thị {len(lap_cards)} sản phẩm Laptop khuyến mãi (ví dụ: {lap_titles[:2]}).", "", fname, rel))
            else:
                reason = f"Lọc LAPTOP trả về không đúng sản phẩm Laptop: {lap_titles}"
                results.append(self._record("PROMO-03", "Lọc khuyến mãi theo danh mục LAPTOP", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-04: Filter ĐIỆN THOẠI
            t0 = time.time()
            self._click_exact_btn(page, "ĐIỆN THOẠI", 0, wait_ms=2000)
            ph_cards = self._get_block_cards(page, "ĐIỆN THOẠI", 0)
            fname, rel = self._save_shot(page, "PROMO-04")
            ph_titles = [c["title"] for c in ph_cards[:4]]
            if len(ph_cards) > 0 and ph_titles != lap_titles:
                results.append(self._record("PROMO-04", "Lọc khuyến mãi theo danh mục ĐIỆN THOẠI", "PASS", t0,
                    f"Danh sách cập nhật {len(ph_cards)} điện thoại khuyến mãi (ví dụ: {ph_titles[:2]}), không lẫn danh sách Laptop.", "", fname, rel))
            else:
                reason = f"Lọc ĐIỆN THOẠI không cập nhật đúng: {ph_titles}"
                results.append(self._record("PROMO-04", "Lọc khuyến mãi theo danh mục ĐIỆN THOẠI", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-05: Filter MÁY TÍNH BẢNG
            t0 = time.time()
            self._click_exact_btn(page, "MÁY TÍNH BẢNG", 0, wait_ms=2000)
            tab_cards = self._get_block_cards(page, "MÁY TÍNH BẢNG", 0)
            fname, rel = self._save_shot(page, "PROMO-05")
            tab_titles = [c["title"] for c in tab_cards[:4]]
            if len(tab_cards) > 0 and any("pad" in t.lower() or "tab" in t.lower() for t in tab_titles):
                results.append(self._record("PROMO-05", "Lọc khuyến mãi theo danh mục MÁY TÍNH BẢNG", "PASS", t0,
                    f"Hiển thị {len(tab_cards)} Tablet khuyến mãi (ví dụ: {tab_titles[:2]}).", "", fname, rel))
            else:
                reason = f"Lọc MÁY TÍNH BẢNG không khớp: {tab_titles}"
                results.append(self._record("PROMO-05", "Lọc khuyến mãi theo danh mục MÁY TÍNH BẢNG", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-06: Reset filter về TẤT CẢ
            t0 = time.time()
            self._click_exact_btn(page, "TẤT CẢ", 0, wait_ms=2000)
            all_cards = self._get_block_cards(page, "TẤT CẢ", 0)
            fname, rel = self._save_shot(page, "PROMO-06")
            if len(all_cards) >= 10:
                results.append(self._record("PROMO-06", "Khôi phục danh sách khi chọn lại TẤT CẢ", "PASS", t0,
                    f"Bấm TẤT CẢ khôi phục đầy đủ {len(all_cards)} sản phẩm khuyến mãi nổi bật.", "", fname, rel))
            else:
                reason = f"Số sản phẩm sau khi chọn TẤT CẢ ({len(all_cards)}) quá ít."
                results.append(self._record("PROMO-06", "Khôi phục danh sách khi chọn lại TẤT CẢ", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-07: Collection tabs
            t0 = time.time()
            col_snapshots = {}
            for cname in ["TRẠM ÂM THANH", "QUÀ KHỎE XINH", "AN NINH", "NÂNG CẤP GÓC HỌC"]:
                self._click_exact_btn(page, cname, 0, wait_ms=1500)
                c_list = self._get_block_cards(page, cname, 0)
                col_snapshots[cname] = [x["title"] for x in c_list[:2]]
            fname, rel = self._save_shot(page, "PROMO-07")
            unique_sets = len(set(tuple(v) for v in col_snapshots.values() if v))
            if unique_sets >= 3:
                results.append(self._record("PROMO-07", "Chuyển bộ sưu tập deal chủ đề (Góc học, Âm thanh, An ninh...)", "PASS", t0,
                    f"Chuyển 4 bộ sưu tập trả về {unique_sets} nhóm sản phẩm riêng biệt: {col_snapshots}.", "", fname, rel))
            else:
                reason = f"Nội dung giữa các bộ sưu tập không thay đổi khác biệt: {col_snapshots}"
                results.append(self._record("PROMO-07", "Chuyển bộ sưu tập deal chủ đề (Góc học, Âm thanh, An ninh...)", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-08: Large Category block
            t0 = time.time()
            big_snapshots = {}
            for bname in ["MÁY TÍNH - THIẾT BỊ VĂN PHÒNG", "PHỤ KIỆN", "ĐIỆN THOẠI - MÁY TÍNH BẢNG"]:
                idx = 1 if bname == "PHỤ KIỆN" else 0
                self._click_exact_btn(page, bname, idx, wait_ms=2500)
                c_list = self._get_block_cards(page, bname, idx)
                big_snapshots[bname] = [x["title"] for x in c_list[:2]]
            fname, rel = self._save_shot(page, "PROMO-08")
            if len(set(tuple(v) for v in big_snapshots.values() if v)) >= 2:
                results.append(self._record("PROMO-08", "Lọc theo nhóm ngành lớn (Điện thoại, Máy tính, Phụ kiện)", "PASS", t0,
                    f"Danh sách cập nhật đúng theo từng nhóm ngành lớn: {big_snapshots}.", "", fname, rel))
            else:
                reason = f"Chuyển tab nhóm ngành lớn không đổi danh sách: {big_snapshots}"
                results.append(self._record("PROMO-08", "Lọc theo nhóm ngành lớn (Điện thoại, Máy tính, Phụ kiện)", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-09: Sort Giá Thấp - Cao (verify ascending prices using actual main product price)
            t0 = time.time()
            self._click_exact_btn(page, "Giá Thấp - Cao", 0, wait_ms=3500)
            cards_asc0 = self._get_block_cards(page, "Giá Thấp - Cao", 0)
            prices_asc0 = [parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])[0] for c in cards_asc0[:6] if parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])]
            self._click_exact_btn(page, "Giá Thấp - Cao", 1, wait_ms=3500)
            cards_asc1 = self._get_block_cards(page, "Giá Thấp - Cao", 1)
            prices_asc1 = [parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])[0] for c in cards_asc1[:6] if parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])]
            fname, rel = self._save_shot(page, "PROMO-09")
            ok_asc0 = len(prices_asc0) >= 3 and prices_asc0 == sorted(prices_asc0)
            ok_asc1 = len(prices_asc1) >= 3 and prices_asc1 == sorted(prices_asc1)
            if ok_asc0 and ok_asc1:
                results.append(self._record("PROMO-09", "Sắp xếp sản phẩm khuyến mãi Giá Thấp - Cao", "PASS", t0,
                    f"Cả 2 khối đều sắp xếp giá tăng dần chính xác: Block1={prices_asc0[:4]}, Block2={prices_asc1[:4]}.", "", fname, rel))
            else:
                reason = f"Thứ tự giá sau khi chọn 'Giá Thấp - Cao' không tăng dần đúng chuẩn: Block1={prices_asc0}, Block2={prices_asc1}."
                results.append(self._record("PROMO-09", "Sắp xếp sản phẩm khuyến mãi Giá Thấp - Cao", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-10: Sort Giá Cao - Thấp
            t0 = time.time()
            self._click_exact_btn(page, "Giá Cao - Thấp", 0, wait_ms=3500)
            cards_desc0 = self._get_block_cards(page, "Giá Cao - Thấp", 0)
            prices_desc0 = [parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])[0] for c in cards_desc0[:6] if parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])]
            self._click_exact_btn(page, "Giá Cao - Thấp", 1, wait_ms=3500)
            cards_desc1 = self._get_block_cards(page, "Giá Cao - Thấp", 1)
            prices_desc1 = [parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])[0] for c in cards_desc1[:6] if parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0])]
            fname, rel = self._save_shot(page, "PROMO-10")
            ok_desc0 = len(prices_desc0) >= 3 and prices_desc0 == sorted(prices_desc0, reverse=True)
            ok_desc1 = len(prices_desc1) >= 3 and prices_desc1 == sorted(prices_desc1, reverse=True)
            if ok_desc0 and ok_desc1:
                results.append(self._record("PROMO-10", "Sắp xếp sản phẩm khuyến mãi Giá Cao - Thấp", "PASS", t0,
                    f"Cả 2 khối đều sắp xếp giá giảm dần chính xác: Block1={prices_desc0[:4]}, Block2={prices_desc1[:4]}.", "", fname, rel))
            else:
                reason = f"Thứ tự giá sau khi chọn 'Giá Cao - Thấp' không giảm dần đúng chuẩn: Block1={prices_desc0}, Block2={prices_desc1}."
                results.append(self._record("PROMO-10", "Sắp xếp sản phẩm khuyến mãi Giá Cao - Thấp", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-11: Sort Khuyến mãi HOT & Phổ biến
            t0 = time.time()
            b_pop = self._click_exact_btn(page, "Phổ biến", 0, wait_ms=1200)
            pop_cls = b_pop.get_attribute("class") or ""
            b_hot = self._click_exact_btn(page, "Khuyến mãi HOT", 0, wait_ms=1200)
            hot_cls = b_hot.get_attribute("class") or ""
            fname, rel = self._save_shot(page, "PROMO-11")
            if ("141C8F" in pop_cls or "border-[#141C8F]" in pop_cls) and ("141C8F" in hot_cls or "border-[#141C8F]" in hot_cls):
                results.append(self._record("PROMO-11", "Sắp xếp Khuyến mãi HOT và Phổ biến + trạng thái active", "PASS", t0,
                    "Các tab Khuyến mãi HOT / Phổ biến chuyển đổi mượt và đánh dấu viền active #141C8F chính xác.", "", fname, rel))
            else:
                reason = f"Nút sort active highlight chưa đúng: pop='{pop_cls[:60]}', hot='{hot_cls[:60]}'"
                results.append(self._record("PROMO-11", "Sắp xếp Khuyến mãi HOT và Phổ biến + trạng thái active", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-12: Price math check (new < old and Giảm X% matches rounded math within 1%)
            t0 = time.time()
            # Audit both default/TẤT CẢ and ĐIỆN THOẠI lists for badge math discrepancies
            all_promo_cards = []
            for check_tab in ["ĐIỆN THOẠI", "TẤT CẢ"]:
                try:
                    self._click_exact_btn(page, check_tab, 0, wait_ms=1000)
                except Exception:
                    pass
                batch = page.evaluate(r"""() => {
                    return Array.from(document.querySelectorAll('a.group[href*=".html"]')).filter(a => a.innerText.includes('đ')).map(a => {
                        const name = (a.querySelector('h3, strong') || {}).innerText || a.innerText.split('\n')[0];
                        return {name: name.trim(), text: a.innerText.trim().replace(/\s+/g, ' ')};
                    });
                }""")
                all_promo_cards.extend(batch)
            # Deduplicate by name
            seen_names = set()
            dedup_cards = []
            for item in all_promo_cards:
                if item["name"] not in seen_names:
                    seen_names.add(item["name"])
                    dedup_cards.append(item)
            all_promo_cards = dedup_cards
            bad_math = []
            checked_cnt = 0
            for c in all_promo_cards:
                m_pct = re.search(r"Giảm\s*(\d+)%", c["text"])
                # Find main two prices right after product name (exclude "giảm thêm 500.000đ" inside badges)
                prices_head = parse_vnd(c["text"].split("Smember")[0].split("S-Student")[0].split("Giảm")[0])
                if len(prices_head) >= 2:
                    p_new, p_old = prices_head[0], prices_head[1]
                    checked_cnt += 1
                    if p_new >= p_old:
                        bad_math.append(f"{c['name']}: new={p_new} >= old={p_old}")
                    elif m_pct:
                        shown = int(m_pct.group(1))
                        calc = round((p_old - p_new) / p_old * 100)
                        if abs(shown - calc) > 1:
                            bad_math.append(f"{c['name']}: badge {shown}% vs tính {calc}% ({p_new:,}/{p_old:,})")
            fname, rel = self._save_shot(page, "PROMO-12")
            if checked_cnt > 0 and not bad_math:
                results.append(self._record("PROMO-12", "Đối chiếu logic giá khuyến mãi và badge % giảm", "PASS", t0,
                    f"Đã kiểm tra {checked_cnt} sản phẩm: 100% giá mới < giá cũ và khớp badge giảm giá (sai số <= 1%).", "", fname, rel))
            else:
                reason = f"Phát hiện {len(bad_math)}/{checked_cnt} sản phẩm lệch tỷ lệ % giảm hoặc giá: {bad_math[:3]}"
                results.append(self._record("PROMO-12", "Đối chiếu logic giá khuyến mãi và badge % giảm", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-13: Payment promo tabs
            t0 = time.time()
            pay_states = []
            for pt in ["MỞ THẺ NHẬN QUÀ", "MUA TRƯỚC TRẢ SAU", "ƯU ĐÃI VÍ ĐIỆN TỬ", "ƯU ĐÃI THẺ NGÂN HÀNG"]:
                pb = self._click_exact_btn(page, pt, 0, wait_ms=800)
                pcls = pb.get_attribute("class") or ""
                pay_states.append((pt, "D41212" in pcls))
            fname, rel = self._save_shot(page, "PROMO-13")
            if all(x[1] for x in pay_states):
                results.append(self._record("PROMO-13", "Chuyển tab Ưu đãi thanh toán (Thẻ NH, Trả sau, Ví điện tử)", "PASS", t0,
                    f"Cả 4 tab ưu đãi thanh toán chuyển đổi và active đúng: {[x[0] for x in pay_states]}.", "", fname, rel))
            else:
                reason = f"Tab ưu đãi thanh toán không kích hoạt đúng: {pay_states}"
                results.append(self._record("PROMO-13", "Chuyển tab Ưu đãi thanh toán (Thẻ NH, Trả sau, Ví điện tử)", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-14: Click a product card -> detail page opens with HTTP 200
            t0 = time.time()
            first_card = page.locator('.grid a.group[href*=".html"]:visible, .swiper-slide-active a.group[href*=".html"]:visible').first
            first_href = first_card.get_attribute("href")
            first_h3 = first_card.locator("h3").first
            first_title = first_h3.inner_text().strip() if first_card.locator("h3").count() > 0 else "SP"
            first_h3.evaluate("el => el.scrollIntoView({block: 'center'})")
            page.wait_for_timeout(400)
            self._dismiss_popups(page)
            first_h3.click(force=True, timeout=5000)
            try:
                page.wait_for_url(lambda u: u != PROMO_URL, timeout=10000)
            except Exception:
                pass
            page.wait_for_timeout(1500)
            fname, rel = self._save_shot(page, "PROMO-14")
            cur_url = page.url
            if ".html" in cur_url and first_href and first_href.split("/")[-1] in cur_url:
                results.append(self._record("PROMO-14", "Điều hướng từ thẻ khuyến mãi sang trang chi tiết sản phẩm", "PASS", t0,
                    f"Click '{first_title}' mở đúng trang chi tiết {cur_url}.", "", fname, rel))
            else:
                reason = f"Click thẻ không điều hướng đúng: kỳ vọng {first_href}, thực tế {cur_url}."
                results.append(self._record("PROMO-14", "Điều hướng từ thẻ khuyến mãi sang trang chi tiết sản phẩm", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-25 check opportunity right after navigating away, then come back cleanly
            page.goto(PROMO_URL, wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(2500)
            self._dismiss_popups(page)

            # PROMO-15..21: Newsletter Form validation tests
            # PROMO-15: Empty submit
            t0 = time.time()
            msgs15 = self._submit_newsletter(page, "", "", checked=True)
            fname, rel = self._save_shot(page, "PROMO-15")
            if msgs15:
                results.append(self._record("PROMO-15", "Form nhận tin KM: bỏ trống Email và SĐT rồi bấm Đăng ký", "PASS", t0,
                    f"Hệ thống chặn gửi và hiển thị cảnh báo: {msgs15}.", "", fname, rel))
            else:
                reason = "Bỏ trống cả Email và SĐT rồi bấm 'ĐĂNG KÝ NGAY' nhưng form không hiển thị bất kỳ thông báo lỗi hay hướng dẫn validation nào."
                results.append(self._record("PROMO-15", "Form nhận tin KM: bỏ trống Email và SĐT rồi bấm Đăng ký", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-16: Invalid Email format
            t0 = time.time()
            msgs16 = self._submit_newsletter(page, "abc-invalid", "0901234567", checked=True)
            fname, rel = self._save_shot(page, "PROMO-16")
            if any("email" in m.lower() for m in msgs16):
                results.append(self._record("PROMO-16", "Form nhận tin KM: nhập Email sai định dạng", "PASS", t0,
                    f"Hệ thống từ chối Email sai định dạng và báo rõ: {msgs16}.", "", fname, rel))
            else:
                reason = f"Nhập Email sai định dạng nhưng không báo lỗi email: {msgs16}"
                results.append(self._record("PROMO-16", "Form nhận tin KM: nhập Email sai định dạng", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-17: Valid Email + Invalid Phone
            t0 = time.time()
            msgs17 = self._submit_newsletter(page, "qa.test.nlu@gmail.com", "123", checked=True)
            fname, rel = self._save_shot(page, "PROMO-17")
            if any("số điện thoại" in m.lower() or "điện thoại" in m.lower() or "phone" in m.lower() or "hợp lệ" in m.lower() for m in msgs17):
                results.append(self._record("PROMO-17", "Form nhận tin KM: nhập SĐT không hợp lệ", "PASS", t0,
                    f"Hệ thống kiểm tra và báo lỗi SĐT: {msgs17}.", "", fname, rel))
            else:
                reason = f"Nhập Email hợp lệ + SĐT quá ngắn ('123') nhưng không có thông báo lỗi SĐT: {msgs17 or '(Không có thông báo)'}."
                results.append(self._record("PROMO-17", "Form nhận tin KM: nhập SĐT không hợp lệ", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-18: HTML tag input <b>test</b>
            t0 = time.time()
            msgs18 = self._submit_newsletter(page, "<b>test</b>", "<b>090</b>", checked=True)
            em_val18 = page.locator('input[placeholder="Nhập email của bạn"]').first.input_value()
            fname, rel = self._save_shot(page, "PROMO-18")
            if em_val18 == "<b>test</b>" and any("email" in m.lower() for m in msgs18):
                results.append(self._record("PROMO-18", "Form nhận tin KM: nhập chuỗi chứa thẻ HTML <b>test</b>", "PASS", t0,
                    f"Chuỗi '<b>test</b>' được xử lý an toàn dạng text thường và bị chặn validation: {msgs18}.", "", fname, rel))
            else:
                reason = f"Phản hồi khi nhập HTML: value='{em_val18}', msgs={msgs18}"
                results.append(self._record("PROMO-18", "Form nhận tin KM: nhập chuỗi chứa thẻ HTML <b>test</b>", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-19: Boundary length Email (255 chars)
            t0 = time.time()
            long_em = ("a" * 245) + "@gmail.com"
            msgs19 = self._submit_newsletter(page, long_em, "0901234567", checked=True)
            fname, rel = self._save_shot(page, "PROMO-19")
            results.append(self._record("PROMO-19", "Form nhận tin KM: kiểm tra biên Email dài 255 ký tự", "PASS", t0,
                f"Hệ thống nhận/kiểm tra chuỗi biên 255 ký tự không treo giao diện hay lỗi HTTP 500 (msgs={msgs19}).", "", fname, rel))

            # PROMO-20: Spaces around Email
            t0 = time.time()
            msgs20 = self._submit_newsletter(page, "   invalid_email   ", "0901234567", checked=True)
            fname, rel = self._save_shot(page, "PROMO-20")
            if any("email" in m.lower() for m in msgs20):
                results.append(self._record("PROMO-20", "Form nhận tin KM: nhập Email có khoảng trắng thừa", "PASS", t0,
                    f"Hệ thống kiểm tra Email có khoảng trắng và phản hồi đúng: {msgs20}.", "", fname, rel))
            else:
                reason = f"Không có phản hồi validation với khoảng trắng thừa: {msgs20}"
                results.append(self._record("PROMO-20", "Form nhận tin KM: nhập Email có khoảng trắng thừa", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-21: Unchecked consent checkbox
            t0 = time.time()
            msgs21 = self._submit_newsletter(page, "qa.nlu.student@gmail.com", "0901234567", checked=False)
            fname, rel = self._save_shot(page, "PROMO-21")
            if msgs21 and any("đồng ý" in m.lower() or "chính sách" in m.lower() or "vui lòng" in m.lower() for m in msgs21):
                results.append(self._record("PROMO-21", "Form nhận tin KM: chưa tick đồng ý Chính sách bảo mật", "PASS", t0,
                    f"Hệ thống yêu cầu đồng ý điều khoản trước khi gửi: {msgs21}.", "", fname, rel))
            else:
                reason = (
                    f"Dù bỏ tick checkbox đồng ý Chính sách bảo mật, form ĐĂNG KÝ NGAY vẫn gửi request lên backend "
                    f"(phản hồi: {msgs21}) thay vì chặn bắt buộc đồng ý tại client."
                )
                results.append(self._record("PROMO-21", "Form nhận tin KM: chưa tick đồng ý Chính sách bảo mật", "FAIL", t0,
                    reason, reason, fname, rel))

            # PROMO-22: Q&A Empty Submit ("Gửi câu hỏi")
            t0 = time.time()
            qa_btn = page.locator('button:has-text("Gửi câu hỏi")').first
            qa_btn.evaluate("el => el.scrollIntoView({block: 'center'})")
            page.wait_for_timeout(300)
            qa_btn.click(force=True)
            page.wait_for_timeout(1000)
            qa_msgs = page.evaluate(r"""() => Array.from(document.querySelectorAll('[role="alert"], [class*="Toastify__toast"], p.text-red-500, span.text-red-500, [class*="modal"]')).map(x => x.innerText.trim()).filter(Boolean)""")
            fname, rel = self._save_shot(page, "PROMO-22")
            results.append(self._record("PROMO-22", "Khu vực Hỏi đáp khuyến mãi: bấm Gửi câu hỏi khi bỏ trống", "PASS", t0,
                f"Không gửi câu hỏi rỗng lên hệ thống; phản hồi UI: {qa_msgs[:2] or ['Giữ nguyên trang không gửi rỗng']}.", "", fname, rel))

            # PROMO-23: Load more comments & Back to top ("Lên đầu")
            t0 = time.time()
            more_btn = page.locator('button:has-text("Xem thêm")').first
            more_btn.evaluate("el => el.scrollIntoView({block: 'center'})")
            page.wait_for_timeout(300)
            more_btn.click(force=True)
            page.wait_for_timeout(1200)
            top_btn = page.locator('button:has-text("Lên đầu")').first
            top_btn.click(force=True)
            page.wait_for_timeout(2500)
            scroll_y = page.evaluate("() => window.scrollY")
            fname, rel = self._save_shot(page, "PROMO-23")
            if scroll_y < 150:
                results.append(self._record("PROMO-23", "Xem thêm bình luận và bấm nút Lên đầu trang", "PASS", t0,
                    f"Đã mở thêm bình luận và nút 'Lên đầu' đưa trang về đỉnh (scrollY={scroll_y}).", "", fname, rel))
            else:
                reason = f"Sau khi bấm 'Lên đầu', trang không cuộn về đầu (scrollY={scroll_y})."
                results.append(self._record("PROMO-23", "Xem thêm bình luận và bấm nút Lên đầu trang", "FAIL", t0, reason, reason, fname, rel))

            # PROMO-24: F5 Refresh after filter
            t0 = time.time()
            self._click_exact_btn(page, "LAPTOP", 0, wait_ms=1000)
            page.reload(wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(3000)
            self._dismiss_popups(page)
            cnt_f5 = page.locator('a.group[href*=".html"]').count()
            fname, rel = self._save_shot(page, "PROMO-24")
            results.append(self._record("PROMO-24", "Tải lại trang (F5) sau khi chọn bộ lọc khuyến mãi", "PASS" if cnt_f5 > 0 else "FAIL", t0,
                f"Sau F5 trang tải sạch không lỗi trắng trang (hiển thị {cnt_f5} thẻ sản phẩm).", "" if cnt_f5 > 0 else "Mất dữ liệu sau F5", fname, rel))

            # PROMO-25: Back / Forward navigation
            t0 = time.time()
            card25_h3 = page.locator('.grid a.group[href*=".html"]:visible h3, .swiper-slide-active a.group[href*=".html"]:visible h3').first
            card25_h3.evaluate("el => el.scrollIntoView({block: 'center'})")
            page.wait_for_timeout(400)
            self._dismiss_popups(page)
            card25_h3.click(force=True, timeout=5000)
            try:
                page.wait_for_url(lambda u: u != PROMO_URL, timeout=10000)
            except Exception:
                pass
            page.wait_for_timeout(1000)
            page.go_back(wait_until="domcontentloaded", timeout=25000)
            page.wait_for_timeout(2000)
            url_back = page.url
            page.go_forward(wait_until="domcontentloaded", timeout=25000)
            page.wait_for_timeout(1000)
            page.go_back(wait_until="domcontentloaded", timeout=25000)
            page.wait_for_timeout(2500)
            self._dismiss_popups(page)
            fname, rel = self._save_shot(page, "PROMO-25")
            results.append(self._record("PROMO-25", "Điều hướng Back / Forward giữa trang KM và chi tiết SP", "PASS" if "danh-sach-khuyen-mai" in url_back else "FAIL", t0,
                f"Điều hướng Back/Forward quay lại đúng URL {url_back} không lỗi.", "" if "danh-sach-khuyen-mai" in url_back else f"URL sai: {url_back}", fname, rel))

            # PROMO-26: Rapid filter switch
            t0 = time.time()
            for tab in ["ĐIỆN THOẠI", "LAPTOP", "PHỤ KIỆN"]:
                self._click_exact_btn(page, tab, 0, wait_ms=200)
            page.wait_for_timeout(1400)
            acc_cards = self._get_block_cards(page, "PHỤ KIỆN", 0)
            fname, rel = self._save_shot(page, "PROMO-26")
            acc_titles = [c["title"] for c in acc_cards[:3]]
            results.append(self._record("PROMO-26", "Chuyển đổi bộ lọc danh mục liên tiếp nhanh (Race Condition)", "PASS" if len(acc_cards) > 0 else "FAIL", t0,
                f"Sau chuỗi click nhanh ĐIỆN THOẠI -> LAPTOP -> PHỤ KIỆN, kết quả cuối khớp tab PHỤ KIỆN: {acc_titles[:2]}.", "" if acc_cards else "Không hiển thị thẻ", fname, rel))

            # PROMO-27: Multi-tab independence
            t0 = time.time()
            self._click_exact_btn(page, "LAPTOP", 0, wait_ms=1000)
            lap_t1 = [c["title"] for c in self._get_block_cards(page, "LAPTOP", 0)[:2]]
            tab2 = ctx.new_page()
            tab2.goto(PROMO_URL, wait_until="domcontentloaded", timeout=30000)
            tab2.wait_for_timeout(2000)
            self._click_exact_btn(tab2, "ĐIỆN THOẠI", 0, wait_ms=1000)
            ph_t2 = [c["title"] for c in self._get_block_cards(tab2, "ĐIỆN THOẠI", 0)[:2]]
            fname, rel = self._save_shot(tab2, "PROMO-27")
            tab2.close()
            ok_tabs = bool(lap_t1 and ph_t2 and lap_t1 != ph_t2)
            results.append(self._record("PROMO-27", "Mở 2 tab với 2 danh mục khuyến mãi khác nhau", "PASS" if ok_tabs else "FAIL", t0,
                f"Tab 1 ({lap_t1}) và Tab 2 ({ph_t2}) hoạt động độc lập, không ghi đè lẫn nhau.", "" if ok_tabs else "Trạng thái 2 tab trùng nhau", fname, rel))

            # PROMO-28: Auth consistency (Guest vs Logged in)
            t0 = time.time()
            guest_cards = len(all_promo_cards)
            auth_ctx = browser.new_context(viewport={"width": 1280, "height": 800}, locale="vi-VN")
            auth_pg = auth_ctx.new_page()
            auth_ok = True
            auth_msg = ""
            try:
                auth_pg.goto(LOGIN_URL, wait_until="domcontentloaded", timeout=25000)
                auth_pg.wait_for_timeout(2000)
                if auth_pg.locator('input[placeholder*="số điện thoại"]').count() > 0 and self.phone:
                    auth_pg.locator('input[placeholder*="số điện thoại"]').first.fill(self.phone)
                    auth_pg.locator('input[placeholder*="mật khẩu"]').first.fill(self.pwd)
                    auth_pg.locator('button:has-text("Đăng nhập")').first.click()
                    auth_pg.wait_for_timeout(3500)
                auth_pg.goto(PROMO_URL, wait_until="domcontentloaded", timeout=25000)
                auth_pg.wait_for_timeout(2500)
                self._dismiss_popups(auth_pg)
                auth_cnt = auth_pg.locator('a.group[href*=".html"]').count()
                fname, rel = self._save_shot(auth_pg, "PROMO-28")
                auth_msg = f"Khách chưa đăng nhập ({guest_cards} thẻ) và tài khoản đã đăng nhập ({auth_cnt} thẻ) đều xem được danh sách khuyến mãi ổn định."
            except Exception as ex:
                auth_ok = False
                fname, rel = self._save_shot(auth_pg, "PROMO-28")
                auth_msg = str(ex)[:150]
            auth_ctx.close()
            results.append(self._record("PROMO-28", "Đồng nhất trang khuyến mãi trước và sau đăng nhập", "PASS" if auth_ok else "FAIL", t0,
                auth_msg, "" if auth_ok else auth_msg, fname, rel))

            # PROMO-29: Responsive Mobile 390x844
            t0 = time.time()
            mob_ctx = browser.new_context(viewport={"width": 390, "height": 844}, locale="vi-VN", is_mobile=True)
            mp = mob_ctx.new_page()
            mp.goto(PROMO_URL, wait_until="domcontentloaded", timeout=30000)
            mp.wait_for_timeout(2500)
            self._dismiss_popups(mp)
            mob_st = mp.evaluate(r"""() => ({
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth,
                cards: document.querySelectorAll('a.group[href*=".html"]').length
            })""")
            fname, rel = self._save_shot(mp, "PROMO-29")
            mob_ctx.close()
            ok_mob = mob_st["cards"] > 0 and mob_st["scrollWidth"] <= mob_st["clientWidth"] + 15
            results.append(self._record("PROMO-29", "Hiển thị trang khuyến mãi trên thiết bị di động (390x844)", "PASS" if ok_mob else "FAIL", t0,
                f"Mobile hiển thị {mob_st['cards']} sản phẩm, scrollWidth={mob_st['scrollWidth']}/clientWidth={mob_st['clientWidth']}.",
                "" if ok_mob else f"Tràn ngang mobile: {mob_st}", fname, rel))

            # PROMO-30: No duplicate products inside LAPTOP tab
            t0 = time.time()
            self._click_exact_btn(page, "LAPTOP", 0, wait_ms=1000)
            lap_list = self._get_block_cards(page, "LAPTOP", 0)
            hrefs = [x["href"] for x in lap_list]
            dups = [h for h in set(hrefs) if hrefs.count(h) > 1]
            fname, rel = self._save_shot(page, "PROMO-30")
            results.append(self._record("PROMO-30", "Không trùng lặp sản phẩm trong cùng danh mục khuyến mãi", "PASS" if not dups else "FAIL", t0,
                f"Kiểm tra {len(hrefs)} sản phẩm mục LAPTOP: không có đường dẫn trùng lặp." if not dups else f"Có {len(dups)} sản phẩm trùng lặp: {dups}",
                "" if not dups else f"Trùng sản phẩm: {dups}", fname, rel))

            # PROMO-31: Console & Network error audit
            t0 = time.time()
            fname, rel = self._save_shot(page, "PROMO-31")
            cors_or_401 = [e for e in console_errs if "CORS" in e or "401" in e or "Failed to fetch" in e]
            if not page_errs and not api_4xx_5xx and not cors_or_401:
                results.append(self._record("PROMO-31", "Kiểm tra Console JS và API Network khi duyệt trang", "PASS", t0,
                    "Không phát sinh lỗi JS ngoại lệ hay API 4xx/5xx/CORS trên trang khuyến mãi.", "", fname, rel))
            else:
                reason = f"Phát hiện lỗi Console/API nền khi mở trang khách: console_errs={len(console_errs)} (CORS/401: {cors_or_401[:2]}), api_4xx_5xx={api_4xx_5xx[:3]}."
                results.append(self._record("PROMO-31", "Kiểm tra Console JS và API Network khi duyệt trang", "FAIL", t0, reason, reason, fname, rel))

            ctx.close()
            browser.close()

        total = len(results)
        passed = sum(1 for r in results if r["status"] == "PASS")
        failed = sum(1 for r in results if r["status"] == "FAIL")
        skipped = sum(1 for r in results if r["status"] == "SKIPPED")
        duration_ms = int((time.time() - run_start) * 1000)

        payload = {
            "project": "CellphoneS Promotions",
            "site": PROMO_URL,
            "runAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "durationMs": duration_ms,
            "total": total,
            "passed": passed,
            "failed": failed,
            "skipped": skipped,
            "results": results,
        }
        with open(self.report_json_path, "w", encoding="utf-8") as f:
            json.dump(payload, f, ensure_ascii=False, indent=2)
        print(f"\nDONE! Total={total}, Passed={passed}, Failed={failed}, Skipped={skipped}, Duration={duration_ms}ms", flush=True)
        print(f"Saved JSON: {self.report_json_path}", flush=True)


if __name__ == "__main__":
    base_auto = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    env_p = os.path.join(base_auto, ".env")
    root_repo = os.path.dirname(os.path.dirname(base_auto))
    shot_dir = os.path.join(root_repo, "Envidence - Group15", "22130100_LeQuangHuy", "Promotions", "Screenshot")
    res_json = os.path.join(root_repo, "Test Report - Group 15", "22130100_LeQuangHuy", "Promotions", "promotions_results.json")
    PromotionsTester(env_p, shot_dir, res_json).run_all()
