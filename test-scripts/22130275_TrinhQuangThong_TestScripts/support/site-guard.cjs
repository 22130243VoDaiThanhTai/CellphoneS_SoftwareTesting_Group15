const fs=require('node:fs');const path=require('node:path');
function markBlocked(details) {
  const flag = process.env.GROUP15_BLOCK_FILE;
  if (!flag) throw new Error('Missing per-run blocking flag');
  fs.mkdirSync(path.dirname(flag), { recursive: true });
  fs.writeFileSync(flag, JSON.stringify({ at: new Date().toISOString(), ...details }, null, 2));
}

async function assertAvailable(page, response) {
  if (response?.status() === 403) {
    markBlocked({ reason: 'HTTP 403 main document', url: page.url() });
    throw new Error('Website trả HTTP 403; dừng các test còn lại của lượt chạy.');
  }
  const challenge = page.getByText(/Access to cellphones\.com\.vn was denied|HTTP ERROR 403|verify you are human|complete the CAPTCHA/i).first();
  if (await challenge.isVisible()) {
    markBlocked({ reason: 'Visible access challenge', url: page.url() });
    throw new Error('Trang có CAPTCHA/thông báo chặn; không tiếp tục hoặc vượt chặn.');
  }
}

module.exports={markBlocked,assertAvailable};
