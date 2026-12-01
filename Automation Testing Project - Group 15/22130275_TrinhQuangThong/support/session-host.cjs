// Cửa sổ kiểm thử riêng giữ phiên trong bộ nhớ; không dùng profile Chrome cá nhân.
const {chromium}=require('@playwright/test');
const net=require('node:net');
async function ensurePortFree(port){
  const probe=net.createServer();
  await new Promise((resolve,reject)=>{probe.once('error',reject);probe.listen(port,'127.0.0.1',resolve);});
  await new Promise(resolve=>probe.close(resolve));
}
(async()=>{
  await ensurePortFree(9337);
  const browser=await chromium.launch({channel:process.env.PW_CHANNEL||'chrome',headless:false,
    args:['--remote-debugging-port=9337','--remote-debugging-address=127.0.0.1']});
  const context=await browser.newContext({viewport:{width:1280,height:800},locale:'vi-VN'});
  const page=await context.newPage();
  const cdp=await context.newCDPSession(page);
  const {targetInfo}=await cdp.send('Target.getTargetInfo');
  const targetId=targetInfo.targetId;
  await cdp.detach();
  let stop;
  const stopped=new Promise(resolve=>{stop=resolve;});
  process.once('SIGINT',stop);process.once('SIGTERM',stop);browser.once('disconnected',stop);
  try{
    const response=await page.goto('https://smember.com.vn/login',{waitUntil:'domcontentloaded',timeout:30000});
    if(response?.status()===403)throw new Error('Dừng: Smember trả403; không thử vượt chặn');
    console.log('Cửa sổ kiểm thử riêng đã mở; tự đăng nhập tại đây. Không nhập mật khẩu vào terminal.');
    console.log('Sau đăng nhập, mở trang iPhone17 trong CÙNG cửa sổ và mở Viết đánh giá, không gửi.');
    console.log(`Terminal khác: GROUP15_REVIEW_CDP=http://127.0.0.1:9337/ GROUP15_REVIEW_TARGET_ID=${targetId} ALLOW_CART=1 ALLOW_REVIEW_SESSION=1 npm run test:account`);
    console.log('Giữ terminal này mở. Ctrl+C để đóng browser sau khi hoàn tất; không xuất cookie/storageState.');
    await stopped;
  }finally{
    process.removeListener('SIGINT',stop);process.removeListener('SIGTERM',stop);
    await context.close();await browser.close();
  }
})().catch(error=>{console.error(error.message);process.exitCode=1;});
