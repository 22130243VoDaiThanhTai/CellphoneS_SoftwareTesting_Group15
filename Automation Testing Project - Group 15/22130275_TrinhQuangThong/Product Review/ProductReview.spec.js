// Phân tách theo hướng dẫn main ngày01/12/2026; giữ nguyên nghiệp vụ và assertion đã có.
const {test,expect,assertAvailable,testData,PRODUCT_256,PRODUCT_512,colors,allowCart,openProduct,dismissNotice,colorOption,galleryThumbnail,activeProductImage,waitForRegionalProductData,chooseColor,PDP,COMPARE,IPHONE,PRO,SAMSUNG,open,title,columns,slots,searchModal,search,productResult,add,two,removeSecond,row,noResults,tray,openTray,addToTray,attachTray,clearTray,reviewBox,cards,reviews,filter,emptyMessage,emptyReviews,installBlockGuard}=require('../support/browser-helpers.cjs');
installBlockGuard();

test.describe('Đánh giá sản phẩm',()=>{
 test.setTimeout(60000);
 // DOM PDP mới: thanh phân bố dùng role progressbar, danh sách tải khi cuộn.
 const ratingLevels = page => reviewBox(page).getByRole('progressbar').locator('xpath=../../..');
 const ratingCount = async (page,n) => Number((await ratingLevels(page).nth(5-n).getByText(/^\d+ đánh giá$/).innerText()).match(/\d+/)[0]);
 test('PRODUCT_REVIEW_AUTH_Open_01 - khách chưa đăng nhập mở Viết đánh giá',async({page})=>{
   const box=await reviews(page);
   await expect(page.getByRole('banner').getByRole('button',{name:'Đăng nhập',exact:true})).toBeVisible();
   await box.getByRole('button',{name:'Viết đánh giá',exact:true}).click();
   const login=page.getByRole('dialog',{name:'Smember',exact:true});
   try {
     await expect(login).toBeVisible();
     await expect(login.getByText('Vui lòng đăng nhập tài khoản Smember để đánh giá.',{exact:true})).toBeVisible();
     const file=test.info().outputPath('guest-review-login-required.png');
     await page.screenshot({path:file});
     await test.info().attach('guest-review-login-required',{path:file,contentType:'image/png'});
     await expect(login.locator('textarea, input[type="file"]')).toHaveCount(0);
     // Workbook hiện hành yêu cầu hai liên kết có href này; UI đổi sang button không tự được coi là Pass.
     for(const name of ['Đăng ký','Đăng nhập']) await expect(login.getByRole('link',{name,exact:true})).toHaveAttribute('href','https://smember.com.vn/');
   } finally { if(await login.isVisible()) await login.locator('div[type="button"]').click(); }
   await expect(login).toBeHidden();
 });
 test('PRODUCT_REVIEW_SUMMARY_View_01 - tiêu đề khu vực',async({page})=>{
   const b=await reviews(page);await expect(b.getByRole('heading',{name:'Đánh giá '+IPHONE,exact:true})).toBeVisible();
 });
 test('PRODUCT_REVIEW_SUMMARY_View_02 - điểm trung bình',async({page})=>{
   const b=await reviews(page);const denominator=b.getByText('/5',{exact:true});
   const score=denominator.locator('xpath=preceding-sibling::span[1]');
   await expect(score).toHaveText(/^\d(?:\.\d+)?$/);
   const n=Number(await score.innerText());expect(n).toBeGreaterThanOrEqual(0);expect(n).toBeLessThanOrEqual(5);
   await expect(denominator).toBeVisible();
 });
 test('PRODUCT_REVIEW_SUMMARY_View_03 - tổng lượt hiện tại',async({page})=>{
   const b=await reviews(page);await expect(b.getByText(/^\s*\d+ lượt đánh giá\s*$/)).toBeVisible();
 });
 test('PRODUCT_REVIEW_SUMMARY_View_04 - phân bố năm sao',async({page})=>{
   await reviews(page);const levels=ratingLevels(page);await expect(levels).toHaveCount(5);
   for(const [i,n] of [5,4,3,2,1].entries()) {
     await expect(levels.nth(i).getByText(String(n),{exact:true})).toBeVisible();
     await expect(levels.nth(i).getByRole('progressbar')).toBeVisible();
     await expect(levels.nth(i).getByText(/^\d+ đánh giá$/)).toBeVisible();
   }
 });
 test('PRODUCT_REVIEW_SUMMARY_View_05 - điểm trải nghiệm',async({page})=>{
   const b=await reviews(page);
   for(const name of ['Hiệu năng','Thời lượng pin','Chất lượng camera']) {
     const item=b.getByText(name,{exact:true}).locator('..');
     await expect(item.getByText(/^\d(?:\.\d+)?\/5$/)).toBeVisible();
     await expect(item.getByText(/^\(\d+ đánh giá\)$/)).toBeVisible();
   }
 });
 test('PRODUCT_REVIEW_FILTER_Select_01 - lọc 5 sao',async({page})=>{
   await reviews(page);await filter(page,'5 sao');await expect(cards(page).first()).toBeVisible();
   for(const card of await cards(page).all()) {
     await expect(card.getByText('Tuyệt vời',{exact:true})).toBeVisible();
     const filled=card.locator('button[aria-label^="rating-"] svg[class*="fill-yellow-400"]');
     await expect(filled).toHaveCount(5);
     for(const star of await filled.all()) await expect(star).toHaveCSS('clip-path','none');
   }
 });
 for(const [n,id] of [[4,'02'],[3,'03'],[2,'04'],[1,'05']]) test(`PRODUCT_REVIEW_FILTER_Select_${id} - nhánh rỗng ${n} sao`,async({page})=>{
   await reviews(page);const count=await ratingCount(page,n);
   test.skip(count!==0,`Tiền đề workbook không còn: ${n} sao đang có ${count} đánh giá, không dùng case dữ liệu rỗng.`);
   await filter(page,`${n} sao`);await emptyReviews(page);
 });
 test('PRODUCT_REVIEW_FILTER_Clear_01 - Tất cả sau 4 sao',async({page})=>{
   await reviews(page);test.skip(await ratingCount(page,4)!==0,'Nhánh 4 sao rỗng trong workbook không còn đúng.');
   await filter(page,'4 sao');await emptyReviews(page);await filter(page,'Tất cả');
   await expect(cards(page).first()).toBeVisible();await expect(emptyMessage(page)).toBeHidden();
 });
 test('PRODUCT_REVIEW_FILTER_Select_06 - Có hình ảnh nhánh rỗng',async({page})=>{
   await reviews(page);await filter(page,'Có hình ảnh');await emptyReviews(page);
 });
 test('PRODUCT_REVIEW_FILTER_Select_07 - Đã mua hàng',async({page})=>{
   await reviews(page);await filter(page,'Đã mua hàng');await expect(cards(page).first()).toBeVisible();
   for(const card of await cards(page).all()) await expect(card.getByText(/^Đã mua(?: hàng)? tại CellphoneS$/)).toBeVisible();
 });
 test('PRODUCT_REVIEW_LIST_Open_01 - Xem tất cả đánh giá',async({page,context})=>{
   const box=await reviews(page);const popup=context.waitForEvent('page');
   await box.getByRole('link',{name:'Xem tất cả đánh giá',exact:true}).click();
   const dest=await popup;
   try {
     await dest.waitForLoadState('domcontentloaded');await assertAvailable(dest);
     await expect(dest).toHaveURL('https://cellphones.com.vn/iphone-17-256gb/review');
     await expect(dest.getByText('Xem thêm đánh giá',{exact:true})).toBeVisible();
     await expect(dest.getByText(/Đánh giá.*iPhone 17 256GB/).first()).toBeVisible();
     const file=test.info().outputPath('review-full.png');await dest.screenshot({path:file});
     await test.info().attach('review-full',{path:file,contentType:'image/png'});
   } finally {await dest.close();}
 });

 const {runReviewCheck,reviewCaseIds}=require('../support/review-form.cjs');
 const reviewSession=process.env.ALLOW_REVIEW_SESSION==='1'?test:test.skip;
 for(const id of reviewCaseIds) reviewSession(`${id} - form đã đăng nhập, không gửi`,async({accountPage})=>{
   await runReviewCheck(accountPage,id);
 });
 test.skip("PRODUCT_REVIEW_CONTENT_Validate_01 - Nội dung ngắn hơn hướng dẫn tối thiểu",{annotation:{type:"skip-reason",description:"Có đối chứng QA thủ công ASCII14 ngày 08/11/2026; suite không tự gửi đánh giá thật. Không coi nhập textarea là validation."}},async()=>{});
 test.skip("PRODUCT_REVIEW_CONTENT_Limit_01 - Nhập nội dung dài 1000 ký tự",{annotation:{type:"skip-reason",description:"Expected còn CẦN XÁC MINH trong workbook; cần đặc tả/môi trường cho phép gửi thử. Không suy từ nhập liệu sang validation."}},async()=>{});
 test.skip("PRODUCT_REVIEW_CONTENT_Validate_02 - Nội dung chỉ có 15 dấu cách",{annotation:{type:"skip-reason",description:"Có đối chứng QA thủ công U+0020×15 ngày 08/11/2026; suite không tự gửi đánh giá thật."}},async()=>{});
});
