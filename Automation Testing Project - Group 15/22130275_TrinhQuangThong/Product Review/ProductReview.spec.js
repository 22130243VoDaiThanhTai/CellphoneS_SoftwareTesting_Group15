// Phân tách theo hướng dẫn main ngày01/12/2026; giữ nguyên nghiệp vụ và assertion đã có.
const {test,expect,assertAvailable,testData,PRODUCT_256,PRODUCT_512,colors,allowCart,openProduct,dismissNotice,colorOption,galleryThumbnail,activeProductImage,waitForRegionalProductData,chooseColor,PDP,COMPARE,IPHONE,PRO,SAMSUNG,open,title,columns,slots,searchModal,search,productResult,add,two,removeSecond,row,noResults,tray,openTray,addToTray,attachTray,clearTray,reviewBox,cards,reviews,filter,emptyMessage,emptyReviews,installBlockGuard}=require('../support/browser-helpers.cjs');
installBlockGuard();

test.describe('Đánh giá sản phẩm',()=>{
 test.setTimeout(60000);
 test('PRODUCT_REVIEW_AUTH_Open_01 - khách chưa đăng nhập mở Viết đánh giá',async({page})=>{
   // Context khách riêng của project rv; không dùng accountPage hoặc phiên người dùng.
   const response=await page.goto(PDP,{waitUntil:'domcontentloaded'});
   await assertAvailable(page,response);
   await waitForRegionalProductData(page);
   const notice=page.locator('#subscriberEmail button.cancel-button-top');
   if(await notice.isVisible())await notice.click();
   const cookie=page.getByRole('button',{name:'Từ chối',exact:true});
   if(await cookie.isVisible())await cookie.click();
   await expect(page.getByRole('banner').getByRole('button',{name:'Đăng nhập',exact:true})).toBeVisible();
   await reviewBox(page).getByText('Viết đánh giá',{exact:true}).click();
   const login=page.locator('#modalLogin.is-active');
   try{
     await expect(login).toBeVisible();
     await expect(login.getByText('Vui lòng đăng nhập tài khoản Smember để đánh giá.',{exact:true})).toBeVisible();
     for(const name of ['Đăng ký','Đăng nhập'])
       await expect(login.getByRole('link',{name,exact:true})).toHaveAttribute('href','https://smember.com.vn/');
     await expect(page.locator('form.modal-review-content')).toBeHidden();
     const file=test.info().outputPath('guest-review-login-required.png');
     await page.screenshot({path:file});
     await test.info().attach('guest-review-login-required',{path:file,contentType:'image/png'});
   }finally{
     if(await login.isVisible())await login.getByRole('button',{name:'close',exact:true}).click();
   }
   await expect(login).toBeHidden();
 });
 test('PRODUCT_REVIEW_SUMMARY_View_01 - tiêu đề khu vực',async({page})=>{const b=await reviews(page);await expect(b.getByRole('heading',{name:'Đánh giá '+IPHONE,exact:true})).toBeVisible();});
 test('PRODUCT_REVIEW_SUMMARY_View_02 - điểm trung bình',async({page})=>{const b=await reviews(page);const score=b.locator('.average-rating');await expect(score).toHaveText(/^\d(?:\.\d+)?$/);const n=Number(await score.innerText());expect(n).toBeGreaterThanOrEqual(0);expect(n).toBeLessThanOrEqual(5);await expect(b.locator('.boxReview-score .rating')).toContainText('/5');});
 test('PRODUCT_REVIEW_SUMMARY_View_03 - tổng lượt hiện tại',async({page})=>{const b=await reviews(page);await expect(b.locator('.boxReview-score__count')).toHaveText(/^\s*\d+ lượt đánh giá\s*$/);});
 test('PRODUCT_REVIEW_SUMMARY_View_04 - phân bố năm sao',async({page})=>{const b=await reviews(page);const levels=b.locator('.rating-level');await expect(levels).toHaveCount(5);for(const [i,n]of[5,4,3,2,1].entries()){await expect(levels.nth(i).locator('.star-count')).toHaveText(String(n));await expect(levels.nth(i).locator('progress')).toBeVisible();await expect(levels.nth(i).locator('span')).toHaveText(/^\d+ đánh giá$/);}});
 test('PRODUCT_REVIEW_SUMMARY_View_05 - điểm trải nghiệm',async({page})=>{const b=await reviews(page);for(const n of ['Hiệu năng','Thời lượng pin','Chất lượng camera']){const item=b.locator('.experience-review__item').filter({has:page.getByText(n,{exact:true})});await expect(item.locator('.item-point')).toHaveText(/^\d(?:\.\d+)?\/5$/);await expect(item.locator('.item-review-count')).toContainText(/\d+ đánh giá/);}});
 test('PRODUCT_REVIEW_FILTER_Select_01 - lọc 5 sao',async({page})=>{await reviews(page);await filter(page,'5 sao');await expect(cards(page).first()).toBeVisible();await expect.poll(async()=>cards(page).locator('.rating-label').allTextContents()).toEqual(expect.arrayContaining(['Tuyệt vời']));for(const card of await cards(page).all()){await expect(card.locator('.rating-label')).toHaveText('Tuyệt vời');await expect(card.locator('.item-review-rating__star > .icon.is-active')).toHaveCount(5);}});
 for(const[n,id]of[[4,'02'],[3,'03'],[2,'04'],[1,'05']])test(`PRODUCT_REVIEW_FILTER_Select_${id} - nhánh rỗng ${n} sao`,async({page})=>{const b=await reviews(page);const level=b.locator('.rating-level').filter({has:page.locator('.star-count',{hasText:new RegExp('^\\s*'+n+'\\s*$')})});await expect(level.locator('progress')).toHaveAttribute('value',/^\d+$/);const count=Number(await level.locator('progress').getAttribute('value'));test.skip(count!==0,`Tiền đề workbook không còn: ${n} sao đang có ${count} đánh giá, không dùng case dữ liệu rỗng.`);await filter(page,`${n} sao`);await emptyReviews(page);});
 test('PRODUCT_REVIEW_FILTER_Clear_01 - Tất cả sau 4 sao',async({page})=>{await reviews(page);const count=Number(await reviewBox(page).locator('.rating-level').nth(1).locator('progress').getAttribute('value'));test.skip(count!==0,'Nhánh 4 sao rỗng trong workbook không còn đúng.');await filter(page,'4 sao');await emptyReviews(page);await filter(page,'Tất cả');await expect(cards(page).first()).toBeVisible();await expect(emptyMessage(page)).toBeHidden();});
 test('PRODUCT_REVIEW_FILTER_Select_06 - Có hình ảnh nhánh rỗng',async({page})=>{await reviews(page);await filter(page,'Có hình ảnh');await emptyReviews(page);});
 test('PRODUCT_REVIEW_FILTER_Select_07 - Đã mua hàng',async({page})=>{await reviews(page);await filter(page,'Đã mua hàng');await expect(cards(page).first().locator('.bought-cps')).toBeVisible();await expect.poll(async()=>cards(page).count()).toBeGreaterThan(0);await expect.poll(async()=>await cards(page).count()-await cards(page).locator('.bought-cps').count()).toBe(0);for(const card of await cards(page).all())await expect(card.locator('.bought-cps')).toContainText('Đã mua tại CellphoneS');});
 test('PRODUCT_REVIEW_LIST_Open_01 - Xem tất cả đánh giá',async({page,context})=>{await reviews(page);const popup=context.waitForEvent('page');await reviewBox(page).getByText('Xem tất cả đánh giá',{exact:true}).click();const dest=await popup;await dest.waitForLoadState('domcontentloaded');await assertAvailable(dest);await expect(dest).toHaveURL('https://cellphones.com.vn/iphone-17-256gb/review');await expect(dest.getByText('Xem thêm đánh giá',{exact:true})).toBeVisible();await expect(dest.getByText(/Đánh giá.*iPhone 17 256GB/).first()).toBeVisible();await dest.screenshot({path:test.info().outputPath('review-full.png')});await test.info().attach('review-full',{path:test.info().outputPath('review-full.png'),contentType:'image/png'});await dest.close();});

 const {runReviewCheck,reviewCaseIds}=require('../support/review-form.cjs');
 const reviewSession=process.env.ALLOW_REVIEW_SESSION==='1'?test:test.skip;
 for(const id of reviewCaseIds) reviewSession(`${id} - form đã đăng nhập, không gửi`,async({accountPage})=>{
   await runReviewCheck(accountPage,id);
 });
 test.skip("PRODUCT_REVIEW_CONTENT_Validate_01 - Nội dung ngắn hơn hướng dẫn tối thiểu",{annotation:{type:"skip-reason",description:"Có đối chứng QA thủ công ASCII14 ngày 08/11/2026; suite không tự gửi đánh giá thật. Không coi nhập textarea là validation."}},async()=>{});
 test.skip("PRODUCT_REVIEW_CONTENT_Limit_01 - Nhập nội dung dài 1000 ký tự",{annotation:{type:"skip-reason",description:"Expected còn CẦN XÁC MINH trong workbook; cần đặc tả/môi trường cho phép gửi thử. Không suy từ nhập liệu sang validation."}},async()=>{});
 test.skip("PRODUCT_REVIEW_CONTENT_Validate_02 - Nội dung chỉ có 15 dấu cách",{annotation:{type:"skip-reason",description:"Có đối chứng QA thủ công U+0020×15 ngày 08/11/2026; suite không tự gửi đánh giá thật."}},async()=>{});
});
