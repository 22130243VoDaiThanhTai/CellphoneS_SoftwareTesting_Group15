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
  const rejectCookies = page.getByRole('button', { name: 'Từ chối', exact: true });
  if (await rejectCookies.isVisible()) await rejectCookies.click();
  const noticeHeading = page.getByText('THÔNG BÁO', { exact: true });
  if (await noticeHeading.count()) {
    const closeButton = page.getByRole('button', { name: 'close', exact: true });
    if (await noticeHeading.first().isVisible() && await closeButton.count()) {
      await closeButton.first().click();
    }
  }
}

function colorOption(page, color) {
  return page.locator('a[href*="product_id="]').filter({ hasText: color }).first();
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

// Hai case phụ thuộc dữ liệu vùng giá/ảnh/khuyến mãi tải sau DOMContentLoaded.
// Selector và trạng thái Đang tải... đã đo trên DOM thật ngày 31/10/2026.
// Chờ có giới hạn, không retry, không đổi Expected khi dữ liệu chưa sẵn sàng.
async function waitForRegionalProductData(page) {
  const region = page.locator('button.button__change-province');
  await expect(region).toBeVisible();
  await expect(region, 'Dữ liệu khu vực còn Đang tải..., chưa sẵn sàng kiểm tra ảnh/khuyến mãi')
    .not.toContainText(/Đang tải/, { timeout: 30_000 });
}

async function chooseColor(page, color) {
  const option = colorOption(page, color);
  await expect(option).toBeVisible();
  await option.click();
  await expect(page).toHaveURL(/product_id=\d+/);
  await expect(option.locator('xpath=ancestor::li[contains(@class,"item-variant")]')).toHaveClass(/active/);
}

const PDP = testData.product256;
const COMPARE = testData.compare;
const IPHONE = testData.productName;
const PRO = testData.compareProductName;
const SAMSUNG = testData.otherBrandName;
const searchIntents = new WeakMap();
async function open(page, url = COMPARE) {
  await page.addLocatorHandler(page.getByRole('button', { name: 'Từ chối', exact: true }), async () => {
    // Cookie có thể nằm dưới modal so sánh. Đóng/mở modal bằng UI, giữ truy vấn.
    const modal = searchModal(page);
    const visible = await modal.isVisible();
    const pending = searchIntents.get(page);
    const restoreSearch = visible || (pending?.kind === 'table' && pending.awaiting);
    const restoreTray = pending?.kind === 'tray' && pending.awaiting;
    const query = visible ? await modal.getByPlaceholder('Nhập tên sản phẩm muốn so sánh').inputValue() : pending?.query || '';
    if (visible) await modal.getByRole('button', { name: 'close', exact: true }).click();
    await page.getByRole('button', { name: 'Từ chối', exact: true }).click();
    if (restoreSearch) {
      await page.getByText('Thêm sản phẩm để so sánh', { exact: true }).first().click();
      await expect(modal).toBeVisible();
      if (query) await modal.getByPlaceholder('Nhập tên sản phẩm muốn so sánh').fill(query);
    } else if (restoreTray) {
      // Cookie handler có thể chạy ngay sau click, trước khi popup khay hiện.
      await tray(page).getByText('Chọn sản phẩm so sánh', {exact:true}).first().click();
      await expect(page.locator('.popup-select-product.show #select-product-to-compare')).toBeVisible();
    }
  });
  await page.addLocatorHandler(page.getByText('THÔNG BÁO', { exact: true }), async () => {
    await page.locator('.modal-card').filter({has:page.getByText('THÔNG BÁO',{exact:true})}).getByRole('button', {name:'close', exact:true}).click();
  });
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  await assertAvailable(page, response);
  const region = page.locator('button.button__change-province');
  await expect(region).toBeVisible();
  await expect(region).not.toContainText(/Đang tải/, { timeout: 30000 });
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
// Khay selectors: điền từ DOM đã quan sát, không dựng trạng thái qua JS.
function tray(page){return page.locator('.compare-products');}
async function openTray(page){await open(page,PDP);await page.locator('.pdp-compare-button-box .label').click();await expect(tray(page)).toBeVisible();}
async function addToTray(page, name) {
  const popup = page.locator('.popup-select-product.show #select-product-to-compare');
  const intent={kind:'tray',query:'',awaiting:false};searchIntents.set(page,intent);
  try {
    await tray(page).getByText('Chọn sản phẩm so sánh', { exact: true }).first().click();
    intent.awaiting=true;
    await expect(popup).toBeVisible();
  } finally {searchIntents.delete(page);}
  await popup.getByPlaceholder('Tìm sản phẩm muốn so sánh', { exact: true }).fill(name.replace(' | Chính hãng', ''));
  const result = popup.locator('.product-item').filter({ has: page.locator('.product-name', { hasText: name }) });
  await expect(result).toHaveCount(1);
  await result.getByText('Chọn', { exact: true }).click();
  await expect(popup).toBeHidden();
  await expect(tray(page)).toContainText(name);
}

async function attachTray(page) {
  const file = test.info().outputPath('compare-tray-before-cleanup.png');
  await tray(page).screenshot({path:file});
  await test.info().attach('compare-tray-before-cleanup', {path:file,contentType:'image/png'});
}

async function clearTray(page){const items=tray(page).locator('.compare-product.has-product');while(await items.count()){await items.first().locator('.remove-compare-product').click();}await expect(items).toHaveCount(0);}

const reviewBox = page => page.locator('.boxReview');
const cards = page => reviewBox(page).locator('#review .boxReview-comment-item');
async function reviews(page){await open(page,PDP);const box=reviewBox(page);await box.getByRole('heading',{name:'Đánh giá '+IPHONE,exact:true}).scrollIntoViewIfNeeded();await expect(box.locator('.boxReview-score__count')).toContainText(/\d+ lượt đánh giá/);return box;}
async function filter(page,label){const item=reviewBox(page).locator('.filter-item').filter({hasText:new RegExp('^\\s*'+label+'\\s*$')});await item.click();await expect(item).toHaveClass(/active/);return item;}
const emptyMessage = page => reviewBox(page).locator('p').filter({hasText:/^Hiện chưa có đánh giá nào\./});
async function emptyReviews(page){await expect(cards(page)).toHaveCount(0);await expect(emptyMessage(page)).toHaveText('Hiện chưa có đánh giá nào. Bạn sẽ là người đầu tiên đánh giá sản phẩm này chứ?');}


module.exports={test,expect,assertAvailable,testData,PRODUCT_256,PRODUCT_512,colors,allowCart,openProduct,dismissNotice,colorOption,galleryThumbnail,activeProductImage,waitForRegionalProductData,chooseColor,PDP,COMPARE,IPHONE,PRO,SAMSUNG,open,title,columns,slots,searchModal,search,productResult,add,two,removeSecond,row,noResults,tray,openTray,addToTray,attachTray,clearTray,reviewBox,cards,reviews,filter,emptyMessage,emptyReviews,installBlockGuard};
