const base = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const {markBlocked,assertAvailable}=require('./site-guard.cjs');

const test = base.test.extend({
  evidenceTarget: async ({page}, use) => { await use({page}); },
  accountContext: [async ({browser}, use) => {
    const context = await browser.newContext({baseURL:'https://cellphones.com.vn', viewport:{width:1280,height:800}, locale:'vi-VN'});
    const setup = await context.newPage();
    setup.setDefaultTimeout(15000);
    setup.setDefaultNavigationTimeout(30000);
    try {
      // URL lấy từ href thật của link Đăng nhập, tránh menu bị cookie đóng giữa chừng.
      const response = await setup.goto('https://smember.com.vn/', {waitUntil:'domcontentloaded'});
      await assertAvailable(setup,response);
      const loginPage=context.pages().at(-1);
      await loginPage.bringToFront();
      const readyFile=process.env.GROUP15_LOGIN_READY_FILE;
      console.log('ĐÃ MỞ TRANG SMEMBER: người dùng tự nhập tài khoản; không đọc nội dung các ô, không lưu cookie/mật khẩu.');
      console.log(readyFile?'Sau đăng nhập, báo operator để tiếp tục. Không gửi form.':'Sau đăng nhập, mở https://cellphones.com.vn/iphone-17-256gb.html trong CÙNG tab, bấm Viết đánh giá. Không gửi form. Chờ tối đa 10 phút.');
      if(readyFile){
        // Cờ điều phối chỉ chứa trạng thái ready, không chứa dữ liệu đăng nhập.
        await base.expect.poll(()=>fs.existsSync(readyFile),{timeout:600000,intervals:[1000]}).toBe(true);
        const response=await setup.goto('/iphone-17-256gb.html',{waitUntil:'domcontentloaded'});
        await assertAvailable(setup,response);
        await setup.addLocatorHandler(setup.getByRole('button',{name:'Từ chối',exact:true}),async b=>{await b.click();});
        await setup.addLocatorHandler(setup.locator('#subscriberEmail button.cancel-button-top'),async b=>{await b.click();});
        await setup.locator('.boxReview').getByText('Viết đánh giá',{exact:true}).click({timeout:60000});
      }
      await base.expect(setup.locator('form.modal-review-content')).toBeVisible({timeout:600000});
      await setup.close();
      await use(context);
    } finally { await context.close(); }
  }, {scope:'worker',timeout:1320000}],
  accountPage: async ({accountContext,evidenceTarget},use) => {
    const page = await accountContext.newPage();
    evidenceTarget.page=page;
    await page.addLocatorHandler(page.locator('#subscriberEmail button.cancel-button-top'),async button=>{await button.click();});
    await page.addLocatorHandler(page.getByRole('button',{name:'Từ chối',exact:true}),async button=>{await button.click();});
    try { await use(page); }
    finally {
      // Dọn dữ liệu chưa gửi bằng UI, không bấm Submit và không chọn tệp.
      if (!page.isClosed()) {
        const field=page.locator('form.modal-review-content textarea');
        if (await field.isVisible()) await field.fill('');
      }
      // afterEach đã chụp evidenceTarget trước teardown fixture.
      await page.close();
    }
  },
  group15Guard: [async ({ page, context }, use, testInfo) => {
    const flag = process.env.GROUP15_BLOCK_FILE;
    test.skip(Boolean(flag && fs.existsSync(flag)), 'Lượt chạy đã gặp HTTP 403/CAPTCHA; không thử vượt chặn.');
    // Reviewed PD source skips cart/buy/payload. Keep real HTTP/cache behavior;
    // broad routing would disable the HTTP cache and alter navigation timing.
    const onResponse = response => {
      const request = response.request();
      if (request.isNavigationRequest() && request.resourceType() === 'document' && request.frame() === page.mainFrame() && new URL(response.url()).hostname === 'cellphones.com.vn' && response.status() === 403) {
        markBlocked({ reason: 'HTTP 403 navigation', url: response.url(), test: testInfo.title });
      }
    };
    page.on('response', onResponse);
    await use();
    page.off('response', onResponse);
  }, { auto: true }],
});

test.afterEach(async ({ evidenceTarget }, testInfo) => {
  const page = evidenceTarget.page;
  if (page.isClosed() || testInfo.status === 'skipped') return;
  const root = process.env.GROUP15_EVIDENCE_DIR;
  const prefix = testInfo.title.match(/PRODUCT_(?:DETAIL|COMPARE|REVIEW)_[A-Z]+_[A-Za-z]+_\d+|PC-\d+/)?.[0] || 'supplement';
  const hash = crypto.createHash('sha256').update(testInfo.titlePath.join('/')).digest('hex').slice(0, 8);
  const file = path.join(root, 'screenshots', `${testInfo.project.name}_${prefix}_${hash}_${testInfo.status}.png`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file, animations: 'disabled' });
  await testInfo.attach('execution-screenshot', { path: file, contentType: 'image/png' });
});

module.exports = { test, expect: base.expect, assertAvailable };
