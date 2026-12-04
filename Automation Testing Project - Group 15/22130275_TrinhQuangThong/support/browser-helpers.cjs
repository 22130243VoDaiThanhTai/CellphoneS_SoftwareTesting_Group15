// Final Project — 22130275 Trịnh Quang Thông — Group15
// Hợp nhất ba chức năng từ source đã chạy ASM8 ngày 05/11/2026.
// Không gửi review/đặt hàng/thanh toán. Phiên tài khoản chỉ đăng nhập thủ công trong bộ nhớ.
const { test, expect, assertAvailable } = require('./fixtures.cjs');

const testData = require('../test-data/products.json');
const PRODUCT_256 = testData.product256;
const PRODUCT_512 = testData.product512;
const colors = testData.colors;
const allowCart = process.env.ALLOW_CART === '1';
const fs = require('fs');
const blockFile = process.env.GROUP15_BLOCK_FILE;
function markBlocked() { if (blockFile) fs.writeFileSync(blockFile, 'Website blocked'); }

function installBlockGuard() {
test.beforeEach(() => {
  test.skip(Boolean(blockFile && fs.existsSync(blockFile)), 'Dừng các case còn lại vì website đã trả 403 hoặc CAPTCHA.');
});
}

async function openProduct(page, path = PRODUCT_256) {
  await page.addLocatorHandler(page.getByRole('button', {name:'Từ chối',exact:true}), async button => { await button.click(); });
  await page.addLocatorHandler(page.locator('#subscriberEmail button.cancel-button-top'), async button => { await button.click(); });
  const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
  if (response && response.status() === 403) {
    markBlocked();
    throw new Error(`Website trả HTTP 403 khi mở ${path}; dừng test theo ràng buộc.`);
  }
  await dismissNotice(page);
  const blockedMessage = page.getByText(/Access to cellphones\.com\.vn was denied|HTTP ERROR 403|verify you are human|complete the CAPTCHA/i).first();
  if (await blockedMessage.count() && await blockedMessage.isVisible()) {
    markBlocked();
    throw new Error('Trang hiển thị thông báo chặn hoặc CAPTCHA; dừng suite theo ràng buộc.');
  }
  return response;
}

async function dismissNotice(page) {
  // Cookie chỉ do locator handler trong openProduct xử lý, tránh click trùng sau khi nút đã đóng.
  const noticeHeading = page.getByText('THÔNG BÁO', { exact: true });
  if (await noticeHeading.count()) {
    const closeButton = page.getByRole('button', { name: 'close', exact: true });
    if (await noticeHeading.first().isVisible() && await closeButton.count()) {
      await closeButton.first().click();
    }
  }
}

function colorOption(page, color) {
  return page.locator('li[data-product-id]:visible, a[href*="product_id="]:visible').filter({ hasText: color }).first();
}

function galleryThumbnail(page, imageNumber) {
  const alt = `iPhone 17 256GB | Chính hãng - ${imageNumber}`;
  return page.locator('.button__view-gallery').filter({
    has: page.getByRole('img', { name: alt, exact: true }),
  });
}

function activeProductImage(page) {
  return page.locator('.swiper-slide-active a.spotlight img');
}

// PDP dùng header mới, trang so sánh vẫn dùng header cũ (đối chiếu DOM 04/12/2026).
// Chỉ lấy nút đang hiển thị vì header mới có riêng nút desktop và mobile.
async function waitForRegionalProductData(page, { stable = true } = {}) {
  // SSR có thể hiện nút trước khi bundle tương tác tải xong; không click vào markup chưa sẵn sàng.
  await page.waitForLoadState('load');
  const region = page.locator('#header button.btn-change-province:visible, #cpsHeader button.button__change-province:visible');
  await expect(region).toHaveCount(1);
  await expect(region).toBeVisible();
  await expect(region).toHaveText(/\S/);
  if (stable) {
    await expect(region, 'Dữ liệu khu vực còn Đang tải..., chưa sẵn sàng kiểm tra ảnh/khuyến mãi')
      .not.toContainText(/Đang tải/, { timeout: 30_000 });
  }
}

async function chooseColor(page, color) {
  await waitForRegionalProductData(page);
  const option = colorOption(page, color);
  await expect(option).toBeVisible();
  await option.click();
  await expect(page).toHaveURL(/product_id=\d+/);
  if(await option.getAttribute('data-product-id')) await expect(option).toHaveClass(/(?:^|\s)border-primary-500(?:\s|$)/);
  else await expect(option.locator('xpath=ancestor::li[contains(@class,"item-variant")]')).toHaveClass(/active/);
}

const PDP = testData.product256;
const COMPARE = testData.compare;
const IPHONE = testData.productName;
const PRO = testData.compareProductName;
const SAMSUNG = testData.otherBrandName;
const searchIntents = new WeakMap();
async function open(page, url = COMPARE) {
  await page.addLocatorHandler(page.getByText('THÔNG BÁO', { exact: true }), async () => {
    await page.locator('.modal-card').filter({has:page.getByText('THÔNG BÁO',{exact:true})}).getByRole('button', {name:'close', exact:true}).click();
  });
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  await assertAvailable(page, response);
  // Widget khu vực trên trang so sánh có thể giữ trạng thái tải độc lập với bảng so sánh.
  await waitForRegionalProductData(page, { stable: false });
  // Hộp cookie được tải trễ; xử lý lần đầu tường minh trước khi thêm handler cho các thao tác sau.
  const cookieReject = page.getByRole('button', { name: 'Từ chối', exact: true });
  await cookieReject.waitFor({ state: 'visible', timeout: 5_000 }).catch(() => {});
  if (await cookieReject.isVisible().catch(() => false)) {
    await cookieReject.click();
    await expect(cookieReject).toBeHidden();
  }
  await page.addLocatorHandler(cookieReject, async () => {
    const modal = searchModal(page);
    const visible = await modal.isVisible();
    const pending = searchIntents.get(page);
    const restoreSearch = visible || (pending?.kind === 'table' && pending.awaiting);
    const restoreTray = pending?.kind === 'tray' && pending.awaiting;
    const query = visible ? await modal.getByPlaceholder('Nhập tên sản phẩm muốn so sánh').inputValue() : pending?.query || '';
    if (visible) await modal.getByRole('button', { name: 'close', exact: true }).click();
    await cookieReject.click();
    if (restoreSearch) {
      await page.getByText('Thêm sản phẩm để so sánh', { exact: true }).first().click();
      await expect(modal).toBeVisible();
      if (query) await modal.getByPlaceholder('Nhập tên sản phẩm muốn so sánh').fill(query);
    } else if (restoreTray) {
      await tray(page).getByRole('button', { name: 'Chọn sản phẩm so sánh' }).first().click();
      await expect(traySearchModal(page)).toBeVisible();
    }
  });
}
const title = page => page.locator('h1.box-compare__title');
const columns = page => page.locator('.product-info--items > .product-info--item').filter({ has: page.locator('.product-name') });
const slots = page => page.locator('.product-info--items .box-none-product');
const searchModal = page => page.locator('.modal.is-active').filter({ has: page.getByPlaceholder('Nhập tên sản phẩm muốn so sánh') });
async function search(page, query = '') {
  const intent={kind:'table',query,awaiting:false};searchIntents.set(page,intent);
  try {
    await page.getByText('Thêm sản phẩm để so sánh', { exact: true }).first().click();
    intent.awaiting=true;
    const modal = searchModal(page);
    await expect(modal).toBeVisible();
    await expect(modal.getByText('Tìm sản phẩm để so sánh', { exact: true })).toBeVisible();
    if (query) await modal.getByPlaceholder('Nhập tên sản phẩm muốn so sánh').fill(query);
    return modal;
  } finally {searchIntents.delete(page);}
}
function productResult(page, name) {
  return searchModal(page).locator('.product-item').filter({ has: page.locator('.product-name', { hasText: new RegExp('^' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }) });
}
async function add(page, name) {
  await search(page, name.replace(' | Chính hãng', ''));
  const result = productResult(page, name);
  await expect(result).toHaveCount(1);
  await result.getByText('+ Chọn để so sánh', { exact: true }).click();
  await expect(searchModal(page)).toBeHidden();
  await expect(title(page)).toContainText(name);
}
async function two(page) { await open(page); await add(page, PRO); await expect(columns(page)).toHaveCount(2); }
async function removeSecond(page) { await columns(page).nth(1).locator('.box-remove-icon a').click(); await expect(columns(page)).toHaveCount(1); }
function row(page, label) { return page.getByRole('row').filter({ has: page.locator('th', { hasText: new RegExp('^'+label+'$') }) }).first(); }

async function noResults(page,value){ await open(page); const m=await search(page,value); await expect(m.getByPlaceholder('Nhập tên sản phẩm muốn so sánh')).toHaveValue(value); await expect(m.getByText('Không tìm được sản phẩm phù hợp',{exact:true})).toBeVisible(); await expect(m.locator('.product-item')).toHaveCount(0); await expect(columns(page)).toHaveCount(1); await expect(page).toHaveURL(/\/so-sanh\/iphone-17-256gb\/?$/); }
// Khay PDP hiện hành là thanh cố định với data-slot=popover-anchor.
function tray(page){return page.locator('[data-slot="popover-anchor"]').filter({hasText:/Đã chọn \d+ sản phẩm/});}
async function openTray(page){
  await open(page,PDP);
  await showTray(page);
  await expect(tray(page)).toContainText(/Đã chọn 1 sản phẩm/);
}
async function showTray(page){
  await page.getByRole('button',{name:'So sánh',exact:true}).click();
  await expect(tray(page)).toBeVisible();
  return tray(page);
}
const traySearchModal = page => page.getByRole('dialog').filter({has:page.getByPlaceholder('Tìm sản phẩm muốn so sánh')});
async function addToTray(page, name) {
  const popup = traySearchModal(page);
  const intent={kind:'tray',query:'',awaiting:false};searchIntents.set(page,intent);
  try {
    await tray(page).getByRole('button',{name:'Chọn sản phẩm so sánh',exact:true}).first().click();
    intent.awaiting=true;
    await expect(popup).toBeVisible();
  } finally {searchIntents.delete(page);}
  await popup.getByPlaceholder('Tìm sản phẩm muốn so sánh', { exact: true }).fill(name.replace(' | Chính hãng', ''));
  const result = popup.getByText(name,{exact:true}).locator('xpath=../../..');
  await expect(result).toBeVisible();
  await result.getByText('Chọn',{exact:true}).click();
  await expect(popup).toBeHidden();
  await expect(tray(page)).toContainText(name);
}

async function attachTray(page) {
  const file = test.info().outputPath('compare-tray-before-cleanup.png');
  await tray(page).screenshot({path:file});
  await test.info().attach('compare-tray-before-cleanup', {path:file,contentType:'image/png'});
}

async function clearTray(page){const items=page.getByRole('button',{name:/^Bỏ so sánh /});while(await items.count()){await items.first().click();}await expect(items).toHaveCount(0);}

const reviewBox = page => page.locator('#box-reviews-pdp, .boxReview');
const cards = page => reviewBox(page).locator('#review .boxReview-comment-item, .animate-fade-in-fast');
async function reviews(page) {
  await open(page,PDP);
  // Header mới lazy-load đánh giá khi placeholder đi vào vùng nhìn thấy.
  const host=page.locator('#box-reviews-pdp');
  if(await host.count()) await host.scrollIntoViewIfNeeded();
  const box=reviewBox(page);
  await box.getByRole('heading',{name:'Đánh giá '+IPHONE,exact:true}).scrollIntoViewIfNeeded();
  await expect(box.getByText(/^\s*\d+ lượt đánh giá\s*$/)).toBeVisible();
  await expect(box.locator('.animate-pulse')).toHaveCount(0);
  return box;
}
async function filter(page,label) {
  const box=reviewBox(page);
  const button=box.getByRole('button',{name:label,exact:true});
  const item=await button.count()?button:box.locator('.filter-item').filter({hasText:new RegExp('^\\s*'+label+'\\s*$')});
  await item.click();
  await expect(item).toHaveClass(/(?:^|\s)(?:active|cpsui:border-info-500)(?:\s|$)/);
  await expect(box.locator('.animate-pulse')).toHaveCount(0);
  return item;
}
const emptyMessage = page => reviewBox(page).getByText(/^Hiện chưa có đánh giá nào(?:\.| thoả mãn)/);
async function emptyReviews(page) {
  await expect(cards(page)).toHaveCount(0);
  await expect(emptyMessage(page)).toHaveText(/^(?:Hiện chưa có đánh giá nào\. Bạn sẽ là người đầu tiên đánh giá sản phẩm này chứ\?|Hiện chưa có đánh giá nào thoả mãn)$/);
}


module.exports={test,expect,assertAvailable,testData,PRODUCT_256,PRODUCT_512,colors,allowCart,openProduct,dismissNotice,colorOption,galleryThumbnail,activeProductImage,waitForRegionalProductData,chooseColor,PDP,COMPARE,IPHONE,PRO,SAMSUNG,open,title,columns,slots,searchModal,search,productResult,add,two,removeSecond,row,noResults,tray,openTray,showTray,addToTray,attachTray,clearTray,reviewBox,cards,reviews,filter,emptyMessage,emptyReviews,installBlockGuard};
