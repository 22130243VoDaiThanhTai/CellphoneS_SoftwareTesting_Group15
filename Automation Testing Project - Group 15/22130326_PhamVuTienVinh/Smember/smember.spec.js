const { test, expect } = require('@playwright/test');
const cases = require('./data/smember.json');
const { runGhostInspectorCase, saveVideoEvidence } = require('./support/ghost-runner');

if (process.env.GROUP15_RESULT_FILE) require('../../../integration/preconditions.cjs').register(test, cases);
test.describe('CellphoneS - Chức năng Smember (20 Test Cases)', () => {
  for (const testCase of cases) {
    test(`${testCase.name} @smember`, async ({ page }, testInfo) => {
      let isFailed = false;
      try {
        const finalPage = (await runGhostInspectorCase(page, testCase, testInfo)) || page;
        await expect(finalPage.locator('body')).toBeVisible();
        expect(finalPage.url()).toMatch(/cellphones\.com\.vn|smember\.com\.vn|accounts\.google\.com/);

        // Kiểm tra bổ sung cho case đăng nhập bằng SĐT chưa đăng ký: vẫn phải ở trang /login (chưa đăng nhập thành công)
        if (testCase.id === 'TC_Smember_17') {
          expect(finalPage.url()).toContain('/login');
        }
      } catch (err) {
        isFailed = true;
        throw err;
      } finally {
        // Lưu video evidence (.webm) vào thư mục evidence/smember/ dù Pass hay Fail
        await saveVideoEvidence(page, testInfo, testCase, isFailed);
      }
    });
  }
});
