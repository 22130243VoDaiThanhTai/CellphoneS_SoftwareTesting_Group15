// Phân tách theo hướng dẫn main ngày01/12/2026; giữ nguyên nghiệp vụ và assertion đã có.
const {test,expect,assertAvailable,testData,PRODUCT_256,PRODUCT_512,colors,allowCart,openProduct,dismissNotice,colorOption,galleryThumbnail,activeProductImage,waitForRegionalProductData,chooseColor,PDP,COMPARE,IPHONE,PRO,SAMSUNG,open,title,columns,slots,searchModal,search,productResult,add,two,removeSecond,row,noResults,tray,openTray,addToTray,attachTray,clearTray,reviewBox,cards,reviews,filter,emptyMessage,emptyReviews,installBlockGuard}=require('../support/browser-helpers.cjs');
installBlockGuard();

test.describe('Trang chi tiết sản phẩm', () => {
  test('PRODUCT_DETAIL_INFO_Open_01 - mở URL sản phẩm cố định', async ({ page }) => {
    await openProduct(page);
    await expect(page.getByRole('heading', { name: 'iPhone 17 256GB | Chính hãng', exact: true })).toBeVisible();
  });

  test('PRODUCT_DETAIL_INFO_View_01 - hiển thị tên, giá, ảnh và thông số', async ({ page }) => {
    await openProduct(page);
    await expect(page.getByRole('heading', { name: 'iPhone 17 256GB | Chính hãng', exact: true })).toBeVisible();
    await expect(page.locator('.sale-price').first()).toContainText(/\d[\d.]*đ/);
    await expect(page.locator('.swiper-slide-active img').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Thông số kỹ thuật' }).first()).toBeVisible();
  });

  test('PRODUCT_DETAIL_INFO_View_02 - giá bán và giá gốc đang hiển thị', async ({ page }) => {
    await openProduct(page);
    const region = page.locator('.box-product-price-wrapper .smember-price-label');
    const price = region.locator('.sale-price');
    await expect(price).toBeVisible();
    await expect(price).toHaveText(/^\s*\d[\d.]*\s*[đ₫]\s*$/);
    const toVnd = text => {
      const value = text.trim();
      expect(value).toMatch(/^\d[\d.]*\s*[đ₫]$/);
      return Number(value.replace(/[^0-9]/g, ''));
    };
    const saleValue = toVnd(await price.innerText());
    expect(saleValue).toBeGreaterThan(0);
    // Theo yêu cầu 30/10/2026: giá gốc là tùy chọn, không bắt buộc xuất hiện.
    // Chỉ đọc phần tử thực sự gạch ngang trong vùng giá chính, không dùng giá trả góp.
    const originals = await region.evaluate(el => Array.from(el.querySelectorAll('*'))
      .filter(e => getComputedStyle(e).textDecorationLine.includes('line-through') && /[0-9]/.test(e.textContent))
      .map(e => e.textContent.trim()));
    for (const original of originals) expect(toVnd(original)).toBeGreaterThan(saleValue);
    test.info().annotations.push({ type: 'price-observation', description: originals.length ? `Đã so sánh ${originals.length} phần tử giá gốc > giá bán` : 'Không có phần tử giá gốc gạch ngang; nhánh so sánh không áp dụng' });
  });

  test('PRODUCT_DETAIL_INFO_View_03 - không có nhãn phần trăm giảm cạnh giá', async ({ page }) => {
    await openProduct(page);
    const region = page.locator('.box-product-price-wrapper .smember-price-label');
    await expect(region).toBeVisible();
    await expect(region.locator('.sale-price')).toContainText(/\d[\d.]*đ/);
    // Chỉ kiểm tra vùng giá bán, không nhầm lãi suất trả góp 0% là nhãn giảm giá.
    await expect(region).not.toContainText(/\d+(?:[.,]\d+)?\s*%/);
  });

  test('PRODUCT_DETAIL_VARIANT_Select_01 - chọn 256GB', async ({ page }) => {
    await openProduct(page);
    const option = page.getByRole('link', { name: /^256GB/ });
    await option.click();
    await expect(option).toHaveClass(/active/);
    await expect(page.getByRole('row').filter({ hasText: 'Bộ nhớ trong' })).toContainText('256 GB');
  });

  test('PRODUCT_DETAIL_VARIANT_Select_02 - chọn 512GB', async ({ page }) => {
    await openProduct(page);
    await page.getByRole('link', { name: /^512GB/ }).click();
    await expect(page).toHaveURL(/\/iphone-17-512gb\.html/);
    await expect(page.getByRole('heading', { name: 'iPhone 17 512GB | Chính hãng', exact: true })).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: 'Bộ nhớ trong' })).toContainText('512 GB');
  });

  test('PRODUCT_DETAIL_VARIANT_Switch_01 - chuyển 512GB rồi về 256GB', async ({ page }) => {
    await openProduct(page);
    await page.getByRole('link', { name: /^512GB/ }).click();
    await expect(page).toHaveURL(/\/iphone-17-512gb\.html/);
    await expect(page.getByRole('heading', { name: 'iPhone 17 512GB | Chính hãng', exact: true })).toBeVisible();
    await page.getByRole('link', { name: /^256GB/ }).click();
    await expect(page).toHaveURL(/\/iphone-17-256gb\.html/);
    await expect(page.getByRole('heading', { name: 'iPhone 17 256GB | Chính hãng', exact: true })).toBeVisible();
  });

  test('PRODUCT_DETAIL_VARIANT_Open_01 - mở trực tiếp URL 512GB', async ({ page }) => {
    await openProduct(page, PRODUCT_512);
    await expect(page.getByRole('heading', { name: 'iPhone 17 512GB | Chính hãng', exact: true })).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: 'Bộ nhớ trong' })).toContainText('512 GB');
  });

  test('PRODUCT_DETAIL_COLOR_Select_01 - chọn lần lượt các màu đang hiển thị', async ({ page }) => {
    await openProduct(page);
    for (const color of colors) await chooseColor(page, color);
  });

  test('PRODUCT_DETAIL_COLOR_Select_02 - chọn Xanh Lá Xô Thơm và kiểm tra ảnh', async ({ page }) => {
    test.setTimeout(60_000);
    await openProduct(page);
    await waitForRegionalProductData(page);
    await chooseColor(page, 'Xanh Lá Xô Thơm');
    await expect(page).toHaveURL(/product_id=112602/);
    const image = page.locator('.swiper-product-gallery .swiper-slide-active img:visible, .gallery-product-detail .gallery-top .swiper-slide-active a.spotlight img:visible');
    await expect(image).toBeVisible({ timeout: 15_000 });
    // PDP mới dùng alt chung cho ảnh; product_id và ảnh CDN mới là tín hiệu màu được chọn.
    await expect(image).toHaveAttribute('alt', /iPhone 17 256GB \| Chính hãng/);
    await expect(image).toHaveAttribute('src', /sage/);
  });

  test('PRODUCT_DETAIL_VARIANT_Switch_02 - giữ màu Tím khi đổi sang 512GB', async ({ page }) => {
    await openProduct(page);
    await chooseColor(page, 'Tím Oải Hương');
    await page.getByRole('link', { name: /^512GB/ }).click();
    await expect(page).toHaveURL(/\/iphone-17-512gb\.html/);
    await expect(colorOption(page, 'Tím Oải Hương').locator('xpath=ancestor::li[contains(@class,"item-variant")]')).toHaveClass(/active/);
  });

  test('PRODUCT_DETAIL_GALLERY_Select_01 - chọn ảnh thu nhỏ', async ({ page }) => {
    await openProduct(page);
    await galleryThumbnail(page, 2).click();
    await expect(page.locator('.swiper-slide-thumb-active img')).toHaveAttribute('alt', 'iPhone 17 256GB | Chính hãng - 2');
    await expect(activeProductImage(page)).toHaveAttribute('alt', 'iPhone 17 256GB | Chính hãng - 2');
    const selected = activeProductImage(page);
    const imageUrl = await selected.locator('..').getAttribute('href');
    const imageTitle = await selected.getAttribute('alt');
    await selected.click();
    const indicator = page.locator('#spotlight .spl-page');
    await expect(indicator).toHaveText(/^\s*\d+\s*\/\s*\d+\s*$/);
    const [current, total] = (await indicator.innerText()).match(/\d+/g).map(Number);
    expect(current).toBeGreaterThan(0);
    expect(current).toBeLessThanOrEqual(total);
    const panes = page.locator('#spotlight .spl-pane');
    await expect(panes).toHaveCount(total);
    await expect(panes.nth(current - 1).locator('img')).toHaveAttribute('src', imageUrl);
    await expect(panes.nth(current - 1).locator('img')).toBeVisible();
    await expect(page.locator('#spotlight .spl-title')).toHaveText(imageTitle);
  });

  test('PRODUCT_DETAIL_GALLERY_Navigate_01 - chuyển ảnh bằng Next', async ({ page }) => {
    await openProduct(page, PRODUCT_512);
    // DOM16/11: slide sau Video là Tính năng nổi bật (#v2Gallery),
    // không phải ảnh spotlight có alt đuôi "- 1" như dữ liệu cũ.
    const gallery = page.locator('.gallery-product-detail');
    await expect(gallery.locator('.gallery-top .swiper-slide-active img')).toHaveAttribute('alt', 'Video thumbnail');
    const next = gallery.locator('.gallery-top').getByRole('button', { name: 'Next slide', exact: true });
    await next.click();
    const active = gallery.locator('.gallery-top #v2Gallery.swiper-slide-active');
    await expect(active).toBeVisible();
    const heading = active.locator('p.title.desktop');
    await expect(heading).toHaveText('Tính năng nổi bật');
    await expect(heading).toBeVisible();
    await expect(active.locator('img')).toBeVisible();
    await expect(active.locator('img')).toHaveAttribute('alt', 'iPhone 17 512GB | Chính hãng');
    await expect(gallery.locator('.swiper-slide-thumb-active')).toHaveText('Tính năng nổi bật');
  });

  test('PRODUCT_DETAIL_GALLERY_Navigate_02 - Previous tại slide đầu', async ({ page }) => {
    await openProduct(page);
    await expect(page.locator('.ksp-gallery.swiper-slide-active img')).toHaveAttribute('alt', 'Video thumbnail');
    await page.getByRole('button', { name: 'Previous slide' }).first().click();
    await expect(page.locator('.ksp-gallery.swiper-slide-active img')).toHaveAttribute('alt', 'Video thumbnail');
  });

  test('PRODUCT_DETAIL_GALLERY_Open_01 - Escape đóng ảnh, không tự mở video', async ({ page }) => {
    test.setTimeout(60000);
    await openProduct(page);
    await galleryThumbnail(page, 2).click();
    await activeProductImage(page).click();
    await expect(page.locator('.spl-page')).toHaveText(/^\s*\d+\s*\/\s*\d+\s*$/);
    await page.keyboard.press('Escape');
    await expect(page.locator('.spl-page')).toBeHidden();
    const close = page.locator('.teleport-modal-boxProductTvc button[aria-label="close"]');
    if (await close.isVisible()) {
      const evidence = test.info().outputPath('unexpected-video-after-escape.png');
      await page.screenshot({path:evidence});
      await test.info().attach('unexpected-video-after-escape',{path:evidence,contentType:'image/png'});
    }
    try {
      await expect(close, 'Escape không được tự mở video khi đang xem ảnh tĩnh — DEF-PD-001').toBeHidden();
    } finally {
      // Dọn hộp video sau khi ghi nhận, không bắt hoặc đổi assertion lỗi thành Passed.
      if (await close.isVisible()) await close.click();
    }
    await expect(page.getByRole('heading', { name: 'iPhone 17 256GB | Chính hãng', exact: true })).toBeVisible();
  });

  test('PRODUCT_DETAIL_INFO_View_04 - hiển thị khối Khuyến mãi đi kèm', async ({ page }) => {
    test.setTimeout(60_000);
    await openProduct(page);
    await waitForRegionalProductData(page);
    const promotion = page.getByText('Khuyến mãi đi kèm', { exact: true }).filter({visible:true}).locator('..');
    await expect(promotion).toBeVisible({ timeout: 15_000 });
    await expect(promotion.getByText('Khuyến mãi đi kèm', { exact: true })).toBeVisible();
  });

  test('PRODUCT_DETAIL_INFO_Open_02 - mở phần mô tả sản phẩm', async ({ page }) => {
    await openProduct(page);
    await page.locator('a').filter({ hasText: /^Mô tả sản phẩm$/ }).click();
    await expect(page.locator('#cpsContent')).toBeVisible();
  });

  test('PRODUCT_DETAIL_SPECS_View_01 - hiển thị các hàng thông số', async ({ page }) => {
    await openProduct(page);
    await expect(page.getByRole('row').filter({ hasText: 'Hệ điều hành khi ra mắt' })).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: 'Chipset' })).toBeVisible();
    await expect(page.getByRole('row').filter({ hasText: 'Bộ nhớ trong' })).toBeVisible();
  });

  test('PRODUCT_DETAIL_SPECS_Open_01 - mở bảng thông số mở rộng', async ({ page }) => {
    await openProduct(page);
    await page.locator('button.button__show-modal-technical').click();
    await expect(page.getByRole('heading', { name: 'Thông số kỹ thuật' }).last()).toBeVisible();
    for (const group of ['Cấu hình & Bộ nhớ', 'Màn hình', 'Camera sau', 'Camera trước', 'Pin & công nghệ sạc', 'Giao tiếp & kết nối', 'Công nghệ & Tiện ích', 'Thiết kế & Chất liệu']) {
      await expect(page.locator('li.technical-tab-item').filter({ has: page.locator('span', { hasText: group }) })).toBeVisible();
    }
  });

  test('PRODUCT_DETAIL_SPECS_Switch_01 - chuyển nhóm Màn hình', async ({ page }) => {
    await openProduct(page);
    await page.locator('button.button__show-modal-technical').click();
    await page.locator('li.technical-tab-item[data-label="Màn hình"]').click();
    await expect(page.locator('li.technical-tab-item[data-label="Màn hình"]')).toHaveClass(/active/);
    await expect(page.getByText('Kích thước màn hình', { exact: true }).last()).toBeVisible();
    await expect(page.getByText('Công nghệ màn hình', { exact: true }).last()).toBeVisible();
    await expect(page.getByText('Độ phân giải màn hình', { exact: true }).last()).toBeVisible();
  });

  for (const action of ['Add','Buy']) (allowCart ? test : test.skip)(`PRODUCT_DETAIL_ACTION_${action}_01 - tới giỏ và hoàn tác đúng dữ liệu kiểm thử`, async ({accountPage}) => {
    test.setTimeout(180000); // Đủ budget cho nhiều điều hướng và cleanup; assertion không đổi.
    const {runCartCheck}=require('../support/cart-check.cjs');
    // UI16/11 mở Smember khi khách bấm thêm; dùng phiên kiểm thử đã đăng nhập.
    await runCartCheck(accountPage,action,async(page,stage)=>{
      const file=test.info().outputPath(`cart-${stage}.png`);
      await page.screenshot({path:file});
      await test.info().attach(`cart-${stage}`,{path:file,contentType:'image/png'});
    });
  });

  test('PRODUCT_DETAIL_COLOR_Switch_01 - đổi giữa hai màu', async ({ page }) => {
    await openProduct(page);
    await chooseColor(page, 'Xanh Lá Xô Thơm');
    await expect(page).toHaveURL(/product_id=112602/);
    await chooseColor(page, 'Tím Oải Hương');
    await expect(page).toHaveURL(/product_id=112601/);
  });

  test('PRODUCT_DETAIL_ERROR_Open_01 - URL không tồn tại', async ({ page }) => {
    const response = await openProduct(page, '/san-pham-khong-ton-tai-qa-000.html');
    expect(response.status()).toBe(404);
    // Nguyên văn đã xác minh trên trang thật; khác tiêu đề trong workbook cũ.
    await expect(page.getByText('Trang bạn đang tìm không tồn tại.', { exact: true })).toBeVisible();
    await expect(page.getByText('Vui lòng kiểm tra lại đường dẫn.', { exact: true })).toBeVisible();
  });

  test.skip('PRODUCT_DETAIL_ERROR_Security_01 - URL chứa payload script', async ({ page }) => {
    test.skip(true, 'Bỏ qua theo yêu cầu: URL payload trả HTTP 403, không truy cập trong automation.');
  });

  test('PRODUCT_DETAIL_COMPAT_Reload_01 - tải lại vẫn giữ màu và URL', async ({ page }) => {
    await openProduct(page);
    await chooseColor(page, 'Đen');
    const selectedUrl = page.url();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await dismissNotice(page);
    await expect(page).toHaveURL(selectedUrl);
    await expect(colorOption(page, 'Đen').locator('xpath=ancestor::li[contains(@class,"item-variant")]')).toHaveClass(/active/);
  });

  test('PRODUCT_DETAIL_COMPAT_Navigate_01 - Back rồi Forward', async ({ page }) => {
    // Ba lượt điều hướng + slowMo: trace lượt đủ 06/11 vượt tổng 30s, từng assertion không sai.
    test.setTimeout(60000);
    await openProduct(page);
    await chooseColor(page, 'Đen');
    await page.getByRole('link', { name: /^512GB/ }).click();
    await expect(page).toHaveURL(/\/iphone-17-512gb\.html/);
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/iphone-17-256gb\.html\?product_id=\d+/);
    await expect(colorOption(page, 'Đen').locator('xpath=ancestor::li[contains(@class,"item-variant")]')).toHaveClass(/active/);
    await page.goForward({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/iphone-17-512gb\.html/);
    await expect(page.getByRole('heading', { name: 'iPhone 17 512GB | Chính hãng', exact: true })).toBeVisible();
    await expect(colorOption(page, 'Tím Oải Hương').locator('xpath=ancestor::li[contains(@class,"item-variant")]')).toHaveClass(/active/);
  });

  test('PRODUCT_DETAIL_COMPAT_View_01 - hiển thị ở viewport 390x844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openProduct(page);
    await expect(page.locator('.swiper-slide-active img').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /^256GB/ })).toBeVisible();
    await expect(page.getByText('Màu sắc', { exact: true }).first()).toBeVisible();
    for (const element of [page.getByRole('link', {name: /^256GB/}), colorOption(page, 'Đen'), page.locator('.swiper-slide-active img').first(), page.locator('.box-product-promotion')]) {
      await element.scrollIntoViewIfNeeded();
      const box = await element.boundingBox();
      expect(box).not.toBeNull();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(390);
    }
    const bar = page.locator('.cps-block-order-button-desktop');
    await expect(bar).toBeVisible();
    await expect(bar.locator('.sale-price:visible')).toHaveCount(1);
    await expect(bar.locator('.sale-price:visible')).toContainText(/\d[\d.]*đ/);
    const buy = bar.locator('button.button-desktop-order');
    await expect(buy).toBeVisible();
    const rect = await buy.boundingBox();
    expect(rect).not.toBeNull();
    expect(rect.x).toBeGreaterThanOrEqual(0);
    expect(rect.y).toBeGreaterThanOrEqual(0);
    expect(rect.x + rect.width).toBeLessThanOrEqual(390);
    expect(rect.y + rect.height).toBeLessThanOrEqual(844);
    await dismissNotice(page);
    // Kiểm tra nút không bị thanh điều hướng khác che; không bấm mua.
    expect(await buy.evaluate(el => {
      const r = el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
    }), 'Nút mua trên thanh cố định bị phần tử khác che').toBe(true);
  });
});
