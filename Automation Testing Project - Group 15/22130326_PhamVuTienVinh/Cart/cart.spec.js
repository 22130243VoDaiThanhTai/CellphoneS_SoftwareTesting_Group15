const { test, expect } = require('@playwright/test');
const cases = require('./data/cart.json');
const { runGhostInspectorCase, saveVideoEvidence } = require('./support/ghost-runner');

if (process.env.GROUP15_RESULT_FILE) require('../../../integration/preconditions.cjs').register(test, cases);
test.describe('CellphoneS - Chức năng Giỏ hàng (Cart - 20 Test Cases)', () => {
  for (const testCase of cases) {
    test(`${testCase.name} @cart`, async ({ page }, testInfo) => {
      if (testCase.source_steps_empty) {
        testInfo.annotations.push({
          type: 'Lưu ý dữ liệu gốc',
          description: 'File JSON Ghost Inspector gốc có steps rỗng vì thao tác gõ URL trực tiếp không được extension ghi lại; script đã bổ sung bước điều hướng thẳng tới /cart.'
        });
      }

      let isFailed = false;
      try {
        const finalPage = (await runGhostInspectorCase(page, testCase, testInfo)) || page;
        await expect(finalPage.locator('body')).toBeVisible();
        expect(finalPage.url()).toContain('cellphones.com.vn');
      } catch (err) {
        isFailed = true;
        throw err;
      } finally {
        // Lưu video evidence (.webm) vào thư mục evidence/cart/ dù Pass hay Fail
        await saveVideoEvidence(page, testInfo, testCase, isFailed);
      }
    });
  }
});
