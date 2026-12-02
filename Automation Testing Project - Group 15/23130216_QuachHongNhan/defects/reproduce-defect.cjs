// Script demo tái hiện 01 Defect an toàn khi bảo vệ (mô phỏng chuẩn reproduce-gallery.cjs của QuangThông).
// Defect G15_23130216_PC_001: Tìm kiếm đúng tên CPU đang hiển thị trong modal Build PC trả về các CPU sai dòng/khác hãng.
// An toàn: chỉ thao tác UI khách trên Build PC, không đăng nhập, không thêm giỏ, không đặt hàng.
const fs = require('node:fs/promises');
const path = require('node:path');
const { expect, chromium } = require('@playwright/test');
const { assertAvailable } = require('../support/site-guard.cjs');

async function verifyBuildPcSearchDefect(browser, attempt) {
  const dir = path.resolve(
    __dirname,
    '../../../Envidence - Group15/23130216_QuachHongNhan/Build PC/defect-demo',
    String(attempt)
  );
  await fs.mkdir(dir, { recursive: true });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    locale: 'vi-VN',
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);

  const observation = {
    defectId: 'G15_23130216_PC_001',
    attempt,
    startedAt: new Date().toISOString(),
    viewport: '1280x800',
    url: 'https://cellphones.com.vn/may-tinh-de-ban/build-pc.html',
    reproduced: false,
  };

  const gqlQueries = [];
  page.on('request', req => {
    if (req.url().includes('/v2/graphql/query') && req.method() === 'POST') {
      const q = req.postDataJSON()?.query || '';
      if (q.includes('ProductBuildPC')) gqlQueries.push(q.replace(/\s+/g, ' ').slice(0, 320));
    }
  });

  try {
    const response = await page.goto(observation.url, { waitUntil: 'domcontentloaded' });
    observation.httpStatus = response?.status() ?? null;
    await assertAvailable(page, response);
    await expect(page.getByRole('heading', { name: 'Build PC', exact: true })).toBeVisible();

    for (const sel of [
      page.locator('#subscriberEmail button.cancel-button-top').first(),
      page.getByRole('button', { name: 'Từ chối', exact: true }).first(),
      page.getByRole('button', { name: 'Bữa khác nha!', exact: true }).first(),
    ]) {
      if (await sel.isVisible().catch(() => false)) await sel.click().catch(() => {});
    }

    await page.locator('.build-component-area > .build-component').first().getByRole('button', { name: 'Chọn', exact: true }).click();
    const cards = page.locator('.product-info').filter({ has: page.locator('.button__select') });
    await expect(cards.first()).toBeVisible();

    const exactCpu = (await cards.first().getByRole('heading', { level: 3 }).innerText()).trim();
    observation.searchedExactName = exactCpu;
    observation.beforeImage = `attempt-${attempt}-before.png`;
    await page.screenshot({ path: path.join(dir, observation.beforeImage) });

    gqlQueries.length = 0;
    const searchInput = page.getByRole('textbox', { name: 'Bạn cần tìm gì?', exact: true });
    const gqlResponse = page.waitForResponse(
      r => r.url().includes('/v2/graphql/query') && (r.request().postDataJSON()?.query || '').includes('ProductBuildPC'),
      { timeout: 12000 }
    );
    await searchInput.fill(exactCpu);
    const res = await gqlResponse;
    observation.graphqlStatus = res.status();
    await res.finished();
    await page.waitForTimeout(1200);

    const returnedTop5 = (await cards.locator('h3').allInnerTexts()).slice(0, 5).map(s => s.trim());
    observation.returnedTop5 = returnedTop5;
    observation.graphqlQuery = gqlQueries[0] || '';
    observation.afterImage = `attempt-${attempt}-after-search.png`;
    await page.screenshot({ path: path.join(dir, observation.afterImage) });

    const firstMatches = returnedTop5[0]?.toLowerCase().includes(exactCpu.toLowerCase()) || false;
    observation.firstMatchesSearchedName = firstMatches;
    observation.reproduced = !firstMatches;
    observation.cleanup = 'Không chọn linh kiện, không thêm giỏ, không gửi đơn hàng.';
  } finally {
    observation.finishedAt = new Date().toISOString();
    await fs.writeFile(path.join(dir, `attempt-${attempt}.json`), JSON.stringify(observation, null, 2));
    await context.close();
  }

  return observation;
}

module.exports = { verifyBuildPcSearchDefect };

if (require.main === module) {
  (async () => {
    const runId = `buildpc-search-${Date.now()}`;
    const browser = await chromium.launch({
      ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}),
      headless: process.env.PW_HEADLESS === '1',
      slowMo: process.env.PW_HEADLESS === '1' ? 0 : 300,
    });
    try {
      const result = await verifyBuildPcSearchDefect(browser, runId);
      console.log(
        'Defect reproduction (G15_23130216_PC_001), NOT acceptance Passed:',
        result.reproduced ? 'REPRODUCED' : 'NOT REPRODUCED'
      );
      console.log('Searched:', result.searchedExactName);
      console.log('Top 3 returned:', (result.returnedTop5 || []).slice(0, 3));
    } finally {
      await browser.close();
    }
  })().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
