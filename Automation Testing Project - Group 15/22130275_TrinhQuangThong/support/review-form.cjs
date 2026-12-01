// Các assertion trước gửi; không có lệnh submit/upload. Phiên đăng nhập chỉ do người dùng tạo.
const {expect}=require('@playwright/test');
const {assertAvailable}=require('./site-guard.cjs');
const guidance='Xin mời chia sẻ một số cảm nhận về sản phẩm (nhập tối thiểu 15 kí tự)';
const cases={
  PRODUCT_REVIEW_FORM_Open_01: async(form)=>{
    await expect(form.locator('textarea')).toBeVisible();
    await expect(form.locator('button[type=submit]')).toContainText('GỬI ĐÁNH GIÁ');
  },
  PRODUCT_REVIEW_FORM_View_01: async(form)=>{
    const stars=form.locator('.modal-review-star .star-all .modal__button');
    await expect(stars).toHaveCount(5);
    for(const label of ['Rất Tệ','Tệ','Bình thường','Tốt','Tuyệt vời']) await expect(stars.getByText(label,{exact:true})).toBeVisible();
  },
  PRODUCT_REVIEW_RATING_Select_01: async(form)=>{
    await form.locator('.star-all .modal__button').filter({hasText:'Rất Tệ'}).click();
    await expect(form.locator('.star-all .icon.is-active')).toHaveCount(1);
  },
  PRODUCT_REVIEW_RATING_Switch_01: async(form)=>{
    await cases.PRODUCT_REVIEW_RATING_Select_01(form);
    await form.locator('.star-all .modal__button').filter({hasText:'Tuyệt vời'}).click();
    await expect(form.locator('.star-all .icon.is-active')).toHaveCount(5);
  },
  PRODUCT_REVIEW_CONTENT_View_01: async(form)=>{
    await expect(form.locator('textarea')).toHaveAttribute('placeholder',guidance);
  },
  PRODUCT_REVIEW_CONTENT_Clear_01: async(form)=>{
    const field=form.locator('textarea');
    await field.fill('Màn hình đẹp.');await expect(field).toHaveValue('Màn hình đẹp.');
    await field.fill('');await expect(field).toHaveValue('');await expect(field).toHaveAttribute('placeholder',guidance);
  },
  PRODUCT_REVIEW_ATTACHMENT_View_01: async(form)=>{
    await expect(form.locator('label[for=image]')).toContainText('Thêm hình ảnh');
    await expect(form.locator('input[type=file]')).toHaveAttribute('accept','image/x-png,image/gif,image/jpeg');
    await expect(form.locator('input[type=file]')).toHaveAttribute('multiple','multiple');
  },
};
for(const[id,text] of [['01','abcdefghijklmno'],['02','abcdefghijklmnop'],['03',`Tốt & bền < > " ' @ #`],['04','Máy đẹp, dùng mượt 😊👍']]){
  cases[`PRODUCT_REVIEW_CONTENT_Input_${id}`]=async(form,page)=>{
    const url=page.url();await form.locator('textarea').fill(text);
    await expect(form.locator('textarea')).toHaveValue(text);await expect(page).toHaveURL(url);
  };
}
cases.PRODUCT_REVIEW_CONTENT_Security_01=async(form,page)=>{
  const dialogs=[];const onDialog=async dialog=>{dialogs.push(dialog.type());await dialog.dismiss();};
  page.on('dialog',onDialog);
  try{
    await form.locator('textarea').fill('<script>alert(1)</script>');
    await expect(form.locator('textarea')).toHaveValue('<script>alert(1)</script>');expect(dialogs).toEqual([]);
  }finally{page.off('dialog',onDialog);}
};
async function runReviewCheck(page,id){
  if(!Object.hasOwn(cases,id))throw new Error(`Unknown review case: ${id}`);
  const response=await page.goto('https://cellphones.com.vn/iphone-17-256gb.html',{waitUntil:'domcontentloaded'});
  await assertAvailable(page,response);
  await expect(page.locator('button.button__change-province')).not.toContainText(/Đang tải/,{timeout:30000});
  const accountLabel=page.getByRole('banner').locator('button.smember .navbar__item-text');
  await expect(accountLabel,'Chờ UI tài khoản trên tab gốc').toBeVisible();
  await expect(accountLabel).toHaveText(/\S+/);
  await expect(accountLabel,'Không mở form trước khi trạng thái tài khoản tải xong').not.toHaveText('Đăng nhập');
  // Không để locator handler bấm popup ở dưới form đã mở.
  const notice=page.locator('#subscriberEmail button.cancel-button-top');
  if(await notice.isVisible())await notice.click();
  const cookie=page.getByRole('button',{name:'Từ chối',exact:true});
  if(await cookie.isVisible())await cookie.click();
  await page.locator('.boxReview').getByText('Viết đánh giá',{exact:true}).click();
  const form=page.locator('form.modal-review-content');await expect(form).toBeVisible();
  await cases[id](form,page);
}
module.exports={runReviewCheck,reviewCaseIds:Object.keys(cases)};
