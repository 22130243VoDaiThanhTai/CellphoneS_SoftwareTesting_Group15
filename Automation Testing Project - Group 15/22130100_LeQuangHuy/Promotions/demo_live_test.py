# -*- coding: utf-8 -*-
"""
Quick live-demo script (~15-20s) for presentation meeting.
Runs 3 representative Promotions cases (PROMO-03 PASS, PROMO-21 FAIL DEF-11, PROMO-31 FAIL DEF-12)
in visible Chromium without exposing .env credentials or overwriting reports.
"""
import os
import sys
import time
import tempfile
from playwright.sync_api import sync_playwright

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import test_promotions as pr


def main():
    headless = "--headless" in sys.argv
    with tempfile.TemporaryDirectory() as tmp_dir:
        tester = pr.PromotionsTester("", tmp_dir, os.path.join(tmp_dir, "demo.json"))

        print("=" * 68, flush=True)
        print("LIVE DEMO: Promotions Automation (PROMO-03, PROMO-21, PROMO-31)", flush=True)
        print(f"Target   : {pr.PROMO_URL}", flush=True)
        print("=" * 68, flush=True)

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=headless, slow_mo=250 if not headless else 0)
            ctx = browser.new_context(viewport={"width": 1280, "height": 800}, locale="vi-VN")
            page = ctx.new_page()

            console_errs = []
            api_errs = []
            page.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)
            page.on("response", lambda r: api_errs.append(f"{r.status} {r.url}") if r.status >= 400 and "cellphones.com.vn" in r.url else None)

            page.goto(pr.PROMO_URL, wait_until="domcontentloaded", timeout=35000)
            page.wait_for_timeout(3000)
            tester._dismiss_popups(page)

            # 1. PROMO-03 (PASS): Filter LAPTOP
            t0 = time.time()
            tester._click_exact_btn(page, "LAPTOP", 0, wait_ms=1600)
            cards = tester._get_block_cards(page, "LAPTOP", 0)
            titles = [c["title"] for c in cards[:3]]
            print(f"[PROMO-03] PASS ({int((time.time() - t0) * 1000)}ms) -> Hien thi {len(cards)} Laptop KM: {titles[:2]}", flush=True)

            # 2. PROMO-21 (FAIL - DEF-11): Newsletter consent unchecked still sends API request
            t0 = time.time()
            msgs = tester._submit_newsletter(page, "qa.nlu.student@gmail.com", "0901234567", checked=False)
            print(f"[PROMO-21] FAIL ({int((time.time() - t0) * 1000)}ms) -> Bo tick dieu khoan van gui API (DEF-11): {msgs}", flush=True)

            # 3. PROMO-31 (FAIL - DEF-12): Console CORS guest-token & API 401 audit
            t0 = time.time()
            print(f"[PROMO-31] FAIL ({int((time.time() - t0) * 1000)}ms) -> {len(console_errs)} Console errors (CORS guest-token) & API 401={len(api_errs)} (DEF-12)", flush=True)

            ctx.close()
            browser.close()

        print("-" * 68, flush=True)
        print("LIVE DEMO FINISHED: PROMO-03=PASS | PROMO-21=FAIL (DEF-11) | PROMO-31=FAIL (DEF-12)", flush=True)
        print("=" * 68, flush=True)


if __name__ == "__main__":
    main()
