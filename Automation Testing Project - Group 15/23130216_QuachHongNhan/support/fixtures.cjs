const base = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { markBlocked, assertAvailable } = require('./site-guard.cjs');

const test = base.test.extend({
  group15Guard: [
    async ({ page }, use, testInfo) => {
      const flag = process.env.GROUP15_BLOCK_FILE;
      test.skip(Boolean(flag && fs.existsSync(flag)), 'Lượt chạy đã gặp HTTP 403/CAPTCHA; không thử vượt chặn.');

      const allowBoundary403 = testInfo.annotations.some(a => a.type === 'allow-boundary-403');
      const onResponse = response => {
        const request = response.request();
        if (
          request.isNavigationRequest() &&
          request.resourceType() === 'document' &&
          request.frame() === page.mainFrame() &&
          new URL(response.url()).hostname === 'cellphones.com.vn' &&
          response.status() === 403
        ) {
          const parsedUrl = new URL(response.url());
          const q = parsedUrl.searchParams.get('tim_kiem') || '';
          if (allowBoundary403 && parsedUrl.pathname.startsWith('/sforum/search') && q.length >= 200) {
            return;
          }
          markBlocked({ reason: 'HTTP 403 navigation', url: response.url(), test: testInfo.title });
        }
      };

      page.on('response', onResponse);

      // Sforum consent có cơ chế xác nhận riêng và không che header/bài viết nên không gắn handler toàn cục.
      if (testInfo.project.name !== 'sf') {
        await page.addLocatorHandler(
          page.getByRole('button', { name: 'Từ chối', exact: true }),
          async button => {
            await button.click();
          }
        );
      }
      await page.addLocatorHandler(
        page.locator('#subscriberEmail button.cancel-button-top'),
        async button => {
          await button.click();
        }
      );
      await page.addLocatorHandler(
        page.getByRole('button', { name: 'Bữa khác nha!', exact: true }),
        async button => {
          await button.click();
        }
      );

      await use();
      page.off('response', onResponse);
    },
    { auto: true },
  ],
});

test.afterEach(async ({ page }, testInfo) => {
  if (page.isClosed() || testInfo.status === 'skipped') return;
  const root = process.env.GROUP15_EVIDENCE_DIR;
  if (!root) return;
  const prefix = testInfo.title.match(/PC-\d+|ST-\d+|SF-\d+/)?.[0] || 'supplement';
  const hash = crypto.createHash('sha256').update(testInfo.titlePath.join('/')).digest('hex').slice(0, 8);
  const file = path.join(root, 'screenshots', `${testInfo.project.name}_${prefix}_${hash}_${testInfo.status}.png`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file, animations: 'disabled' });
  await testInfo.attach('execution-screenshot', { path: file, contentType: 'image/png' });
});

module.exports = { test, expect: base.expect, assertAvailable };
