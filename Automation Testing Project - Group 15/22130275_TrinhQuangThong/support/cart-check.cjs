// Chỉ thêm/bấm mua tới giỏ; hoàn tác đúng biến thể kiểm thử, giữ sản phẩm cá nhân.
const {expect}=require('@playwright/test');
const {assertAvailable}=require('./site-guard.cjs');
const rows=page=>page.locator('.block__product-item');
const targetRow=(page,id)=>rows(page).filter({has:page.locator(`.product-name a[href*="product_id=${id}"]`)});
async function cartSnapshot(page){
  const response=await page.goto('https://cellphones.com.vn/cart/',{waitUntil:'domcontentloaded'});
  await assertAvailable(page,response);
  await expect(page.getByText('Giỏ hàng của bạn',{exact:true})).toBeVisible();
  await expect.poll(async()=>await rows(page).count() || await page.getByText(/^Giỏ hàng của bạn đang trống\.(?:\s*Hãy chọn thêm sản phẩm để mua sắm nhé)?$/).isVisible()).toBeTruthy();
  return rows(page).evaluateAll(xs=>xs.map(e=>({href:e.querySelector('.product-name a').getAttribute('href'),qty:Number(e.querySelector('.action > span:nth-child(2)').textContent.trim()),selected:e.querySelector('input[type=checkbox]').checked})));
}
const ordered=items=>[...items].sort((a,b)=>a.href.localeCompare(b.href));
async function restoreCart(page,before,id){
  const current=await cartSnapshot(page);
  const original=before.find(x=>new URL(x.href).searchParams.get('product_id')===id);
  const added=current.find(x=>new URL(x.href).searchParams.get('product_id')===id);
  const originalQty=original?.qty||0;
  const nowQty=added?.qty||0;
  expect([originalQty,originalQty+1], 'Không xóa ngoài đúng một đơn vị kiểm thử').toContain(nowQty);
  if(nowQty===originalQty+1){
    const row=targetRow(page,id);
    // DOM16/11: remove-item nằm trong .action .minus là nút giảm1, không phải xóa cả dòng.
    await row.locator('.action .minus button.remove-item').click();
    if(originalQty===0)await expect(row).toHaveCount(0);
    else await expect(row.locator('.action > span').nth(1)).toHaveText(String(originalQty));
  }
  for(const item of before){
    const row=rows(page).filter({has:page.locator(`.product-name a[href="${item.href}"]`)});
    await expect(row).toHaveCount(1);
    const checkbox=row.locator('input[type=checkbox]');
    if(await checkbox.isChecked()!==item.selected)await row.locator('label.custom-control-label').click();
    await expect(checkbox).toBeChecked({checked:item.selected});
  }
  expect(ordered(await cartSnapshot(page)),'Giỏ phải khớp số lượng và trạng thái chọn ban đầu').toEqual(ordered(before));
}
async function runCartCheck(page,action,onEvidence=async()=>{}){
  if(!['Add','Buy'].includes(action))throw new Error('Unknown cart action');
  await page.addLocatorHandler(page.locator('#subscriberEmail button.cancel-button-top'),async b=>{await b.click();});
  await page.addLocatorHandler(page.getByRole('button',{name:'Từ chối',exact:true}),async b=>{await b.click();});
  const id=action==='Add'?'112601':'112595';
  const before=await cartSnapshot(page);
  const response=await page.goto(`https://cellphones.com.vn/iphone-17-256gb.html?product_id=${id}`,{waitUntil:'domcontentloaded'});
  await assertAvailable(page,response);
  await expect(page.locator('button.button__change-province')).not.toContainText(/Đang tải/,{timeout:30000});
  const color=action==='Add'?'Tím Oải Hương':'Đen';
  await expect(page.locator('a[href*="product_id="]').filter({hasText:color}).first().locator('xpath=ancestor::li[contains(@class,"item-variant")]')).toHaveClass(/active/);
  const counter=page.locator('.items-in-cart');
  await expect(counter).toHaveText(String(before.reduce((n,x)=>n+x.qty,0)));
  const beforeCount=Number(await counter.innerText());
  let buttonLabel;
  try{
    if(action==='Add'){
      buttonLabel=(await page.locator('button.add-to-cart-button').innerText()).trim();
      await page.locator('button.add-to-cart-button').click();
      await expect(page.getByText('Thêm vào giỏ hàng thành công',{exact:true})).toBeVisible();
      await expect(counter).toHaveText(String(beforeCount+1));
      await onEvidence(page,'added');
      const after=await cartSnapshot(page);
      const old=before.find(x=>new URL(x.href).searchParams.get('product_id')===id)?.qty||0;
      expect(after.find(x=>new URL(x.href).searchParams.get('product_id')===id)?.qty).toBe(old+1);
    }else{
      const button=page.locator('button.order-button');
      await expect(button).toContainText('MUA NGAY');buttonLabel=(await button.locator('strong').innerText()).trim();
      await button.click();
      await expect(page).toHaveURL(/^https:\/\/cellphones\.com\.vn\/cart\/?$/);
      await expect(page.getByText('Giỏ hàng của bạn',{exact:true})).toBeVisible();
      await expect(page.locator('.cart-type-tabs .tab-button.active')).toHaveText('Mua ngay');
      await expect(targetRow(page,id)).toContainText('iPhone 17 256GB | Chính hãng-Đen');
      await onEvidence(page,'destination');
    }
  }finally{
    try{await restoreCart(page,before,id);}
    finally{
      // Tab gốc được dùng tiếp cho review; không để handler bấm quảng cáo dưới form.
      await page.removeLocatorHandler(page.locator('#subscriberEmail button.cancel-button-top'));
      await page.removeLocatorHandler(page.getByRole('button',{name:'Từ chối',exact:true}));
    }
  }
  return {action,buttonLabel,cleanup:'Đã khôi phục giỏ trước kiểm thử; không đặt hàng/checkout/thanh toán'};
}
module.exports={runCartCheck};
