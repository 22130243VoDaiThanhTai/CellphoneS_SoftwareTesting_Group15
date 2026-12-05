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
    observation.httpStatus=response?.status();await assertAvailable(page,response);
    await expect(page.getByRole('heading',{name:'iPhone 17 256GB | Chính hãng',exact:true})).toBeVisible();
    await page.waitForLoadState('load');
    const region=page.locator('#header button.btn-change-province:visible, #cpsHeader button.button__change-province:visible');
    await expect(region).toHaveCount(1);
    await expect(region).toBeVisible();
    await expect(region).not.toContainText(/Đang tải/,{timeout:20000});
    const reject=page.getByRole('button',{name:'Từ chối',exact:true});
    await reject.waitFor({state:'visible',timeout:5000}).catch(error=>{if(error.name!=='TimeoutError')throw error;});
    if(await reject.isVisible()){await reject.click();await expect(reject).toBeHidden();}
    await page.addLocatorHandler(reject,async()=>{await reject.click();});
    const notice=page.locator('#subscriberEmail button.cancel-button-top');
    await page.addLocatorHandler(notice,async()=>{await notice.click();});
    const modern=await page.locator('.swiper-product-gallery').count()>0;
    observation.galleryLayout=modern?'current':'legacy';
    const thumbnail=modern
      ?page.locator('img[width="58"][alt="iPhone 17 256GB | Chính hãng - 2"]')
      :page.locator('.button__view-gallery').filter({has:page.getByRole('img',{name:'iPhone 17 256GB | Chính hãng - 2',exact:true})});
    await thumbnail.click();
    const image=page.locator('.swiper-product-gallery .swiper-slide-active img:visible, .gallery-top .swiper-slide-active a.spotlight img:visible');
    await expect(image).toHaveAttribute('alt','iPhone 17 256GB | Chính hãng - 2');
    observation.photoHref=modern?await image.getAttribute('src'):await image.locator('..').getAttribute('href');
    expect(observation.photoHref).toMatch(/\.(?:jpg|jpeg|png|webp)(?:\?|$)/i);
    const video=page.locator('.teleport-modal-boxProductTvc:visible, [role="dialog"]:visible').filter({has:page.locator('iframe[src*="youtube"], iframe[src*="youtu.be"], video')}).first();
    observation.videoBefore=await video.isVisible();expect(observation.videoBefore).toBe(false);
    observation.beforeImage=`attempt-${attempt}-before.png`;
    await page.screenshot({path:path.join(dir,observation.beforeImage)});
    console.log('Đã chọn ảnh tĩnh. Expected: Esc đóng ảnh, không tự mở video.');
    await image.click();await expect(page.locator('#spotlight.show')).toBeVisible();
    observation.photoOpenImage=`attempt-${attempt}-photo.png`;
    await page.screenshot({path:path.join(dir,observation.photoOpenImage)});
    await page.keyboard.press('Escape');await expect(page.locator('#spotlight.show')).toBeHidden();
    // Quan sát có giới hạn; video không xuất hiện là NOT_REPRODUCED, không phải lỗi setup.
    await video.waitFor({state:'visible',timeout:8000}).catch(error=>{if(error.name!=='TimeoutError')throw error;});
    observation.videoAfterEscape=await video.isVisible();
    observation.reproduced=observation.videoAfterEscape;
    observation.status=observation.reproduced?'REPRODUCED':'NOT_REPRODUCED';
    observation.videoIframe=observation.reproduced?await video.locator('iframe').first().getAttribute('src'):null;
    observation.afterEscapeImage=`attempt-${attempt}-after-escape.png`;
    await page.screenshot({path:path.join(dir,observation.afterEscapeImage)});
    if(observation.reproduced){
      const close=video.getByRole('button',{name:/close|đóng/i}).first();
      if(await close.isVisible())await close.click();else await page.keyboard.press('Escape');
      await expect(video).toBeHidden();
    }
    observation.cleanup='Đóng hộp video nếu xuất hiện; không gửi form, không thao tác giỏ.';
    console.log('Bằng chứng:',dir);
  }catch(error){
    observation.status='ERROR';observation.error=error.message;
    await page.screenshot({path:path.join(dir,'setup-error.png')}).catch(()=>{});
    throw error;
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
