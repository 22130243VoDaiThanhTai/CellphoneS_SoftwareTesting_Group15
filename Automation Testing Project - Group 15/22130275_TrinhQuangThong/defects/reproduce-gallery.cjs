// Defect reproduction: chỉ mở ảnh/đóng popup bằng UI, không gửi form hoặc thao tác giỏ.
const fs=require('node:fs/promises');
const path=require('node:path');
const {expect,chromium}=require('@playwright/test');
const {assertAvailable}=require('../support/site-guard.cjs');
async function verifyGallery(browser,attempt){
  const dir=path.resolve(__dirname,'../../../Envidence - Group15/22130275_TrinhQuangThong/Product Detail/defect-demo',String(attempt));
  await fs.mkdir(dir,{recursive:true});
  const context=await browser.newContext({viewport:{width:1280,height:800},locale:'vi-VN'});
  const page=await context.newPage();page.setDefaultTimeout(10000);
  const observation={attempt,startedAt:new Date().toISOString(),viewport:'1280x800',url:'https://cellphones.com.vn/iphone-17-256gb.html'};
  try{
    const response=await page.goto(observation.url,{waitUntil:'domcontentloaded'});
    observation.httpStatus=response.status();await assertAvailable(page,response);
    await expect(page.getByRole('heading',{name:'iPhone 17 256GB | Chính hãng',exact:true})).toBeVisible();
    await expect(page.locator('button.button__change-province')).not.toContainText(/Đang tải/,{timeout:20000});
    if(await page.getByRole('button',{name:'Từ chối',exact:true}).isVisible())await page.getByRole('button',{name:'Từ chối',exact:true}).click();
    if(await page.locator('#subscriberEmail button.cancel-button-top').isVisible())await page.locator('#subscriberEmail button.cancel-button-top').click();
    const thumbnail=page.locator('.button__view-gallery').filter({has:page.getByRole('img',{name:'iPhone 17 256GB | Chính hãng - 2',exact:true})});
    await thumbnail.click();
    const image=page.locator('.gallery-top .swiper-slide-active a.spotlight img');
    await expect(image).toHaveAttribute('alt','iPhone 17 256GB | Chính hãng - 2');
    observation.photoHref=await image.locator('..').getAttribute('href');
    const video=page.locator('.teleport-modal-boxProductTvc');
    observation.videoBefore=await video.isVisible();expect(observation.videoBefore).toBe(false);
    observation.beforeImage=`attempt-${attempt}-before.png`;
    await page.locator('.gallery-top').screenshot({path:path.join(dir,observation.beforeImage)});
    await image.click();await expect(page.locator('#spotlight.show')).toBeVisible();
    observation.photoOpenImage=`attempt-${attempt}-photo.png`;
    await page.screenshot({path:path.join(dir,observation.photoOpenImage)});
    await page.keyboard.press('Escape');await expect(page.locator('#spotlight.show')).toBeHidden();
    if(await page.getByRole('button',{name:'Từ chối',exact:true}).isVisible())await page.getByRole('button',{name:'Từ chối',exact:true}).click();
    await expect(video).toBeVisible();
    observation.videoAfterEscape=await video.isVisible();
    observation.videoIframe=await video.locator('iframe').getAttribute('src');
    observation.afterEscapeImage=`attempt-${attempt}-after-escape.png`;
    await page.screenshot({path:path.join(dir,observation.afterEscapeImage)});
    observation.reproduced=true;
    await video.getByRole('button',{name:'close',exact:true}).click();await expect(video).toBeHidden();
    observation.cleanup='Đóng popup video bằng X; không gửi form, không thao tác giỏ.';
  }finally{
    observation.finishedAt=new Date().toISOString();
    await fs.writeFile(path.join(dir,`attempt-${attempt}.json`),JSON.stringify(observation,null,2));
    await context.close();
  }
  return observation;
}
module.exports={verifyGallery};

if(require.main===module){
 (async()=>{
  const runId=`gallery-${Date.now()}`;
  const dir=path.resolve(__dirname,'../../../Envidence - Group15/22130275_TrinhQuangThong/Product Detail/defect-demo',runId);
  await fs.mkdir(dir,{recursive:true});
  process.env.GROUP15_BLOCK_FILE=path.join(dir,'website-blocked.json');
  const browser=await chromium.launch({channel:process.env.PW_CHANNEL||'chrome',headless:false,slowMo:500});
  try{const result=await verifyGallery(browser,runId);console.log('Defect reproduction, NOT acceptance Passed:',result.reproduced?'REPRODUCED':'NOT REPRODUCED');}
  finally{await browser.close();}
 })().catch(error=>{console.error(error.message);process.exitCode=1;});
}
