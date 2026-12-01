const base = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const {markBlocked,assertAvailable}=require('./site-guard.cjs');
const sessionPages=new WeakMap();

async function originalReviewPage(context){
  const saved=sessionPages.get(context);
  if(saved&&!saved.isClosed())return saved;
  const target=process.env.GROUP15_REVIEW_TARGET_ID;
  if(!target)return null;
  for(const page of context.pages()){
    const cdp=await context.newCDPSession(page);
    try{const {targetInfo}=await cdp.send('Target.getTargetInfo');if(targetInfo.targetId===target){sessionPages.set(context,page);return page;}}
    finally{await cdp.detach();}
  }
  return null;
}

const test = base.test.extend({
  evidenceTarget: async ({page}, use) => { await use({page}); },
  accountContext: [async ({playwright}, use) => {
    const endpoint=process.env.GROUP15_REVIEW_CDP;
    if(endpoint){
      if(!/^[A-Fa-f0-9]{32}$/.test(process.env.GROUP15_REVIEW_TARGET_ID||''))
        throw new Error('Cần GROUP15_REVIEW_TARGET_ID của đúng tab kiểm thử do session-host in ra');
      // Chỉ nối cửa sổ kiểm thử riêng đang được operator giữ mở.
      // Không nhận endpoint máy khác, không đọc/xuất cookie hoặc profile cá nhân.
      const url=new URL(endpoint);
      if(url.protocol!=='http:'||url.hostname!=='127.0.0.1'||url.username||url.password||url.search||url.pathname!=='/')
        throw new Error('GROUP15_REVIEW_CDP phải là http://127.0.0.1:<port>/ của browser kiểm thử riêng');
      const remote=await playwright.chromium.connectOverCDP(endpoint);
      const ready=[];
      for(const context of remote.contexts()){
        if(process.env.GROUP15_REVIEW_TARGET_ID){
          if(await originalReviewPage(context))ready.push(context);
          continue;
        }
        for(const page of context.pages()){
          if(new URL(page.url()).hostname==='cellphones.com.vn'&&await page.locator('form.modal-review-content').isVisible()){
            ready.push(context);break;
          }
        }
      }
      base.expect(ready.length,'Phải nhận đúng context/tab kiểm thử đã được operator xác nhận').toBe(1);
      await use(ready[0]);
      // Browser/context do operator quản lý: không đóng khi test/fixture kết thúc.
      return;
    }
    const browser=await playwright.chromium.launch({channel:process.env.PW_CHANNEL||'chrome',headless:false,slowMo:500});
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
        // Đóng popup trước khi mở modal; handler click popup nằm dưới modal gây vòng chờ.
        await base.expect(setup.locator('button.button__change-province')).not.toContainText(/Đang tải/,{timeout:30000});
        const notice=setup.locator('#subscriberEmail button.cancel-button-top');
        if(await notice.isVisible())await notice.click();
        const cookie=setup.getByRole('button',{name:'Từ chối',exact:true});
        if(await cookie.isVisible())await cookie.click();
        await setup.locator('.boxReview').getByText('Viết đánh giá',{exact:true}).click({timeout:60000});
      }
      await base.expect(setup.locator('form.modal-review-content')).toBeVisible({timeout:600000});
      sessionPages.set(context,setup);
      await use(context);
    } finally { await context.close(); await browser.close(); }
  }, {scope:'worker',timeout:1320000}],
  accountPage: async ({accountContext,evidenceTarget},use) => {
    const original=await originalReviewPage(accountContext);
    const page = original || await accountContext.newPage();
    evidenceTarget.page=page;
    try { await use(page); }
    finally {
      // Dọn dữ liệu chưa gửi bằng UI, không bấm Submit và không chọn tệp.
      if (!page.isClosed()) {
        const field=page.locator('form.modal-review-content textarea');
        if (await field.isVisible()) await field.fill('');
      }
      // afterEach đã chụp evidenceTarget trước teardown fixture.
      // Phiên chỉ có hiệu lực trên tab gốc: không mở tab thay thế hoặc sao chép dữ liệu xác thực.
      if(!original)await page.close();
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
