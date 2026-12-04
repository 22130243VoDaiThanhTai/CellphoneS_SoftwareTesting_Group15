const fs = require("node:fs");
function register(test, cases) {
  test.beforeEach(async ({ page }, info) => {
    const flag = process.env.GROUP15_BLOCK_FILE;
    if (flag && fs.existsSync(flag)) {
      info.annotations.push({
        type: "blocked-precondition",
        description: "Website đã trả403/CAPTCHA trong lượt nhóm.",
      });
      test.skip(true, "Website đã chặn lượt nhóm.");
    }
    const c = cases.find(
      (c) =>
        info.title.startsWith(c.id + " - ") ||
        info.title === `${c.name} @${c.group}`,
    );
    if (c) info.annotations.push({ type: "testcase-id", description: c.id });
    const missing = ["TEST_PHONE", "TEST_PASSWORD", "TEST_EMAIL"].filter(
      (k) =>
        c?.steps.some((s) => String(s.value || "").includes("{{" + k + "}}")) &&
        !process.env[k],
    );
    if (missing.length) {
      const reason = "Thiếu cấu hình tài khoản kiểm thử: " + missing.join(", ");
      info.annotations.push({
        type: "blocked-precondition",
        description: reason,
      });
      test.skip(true, reason);
    }
    page.on("response", (response) => {
      if (
        flag &&
        response.status() === 403 &&
        response.request().isNavigationRequest() &&
        new URL(response.url()).hostname === "cellphones.com.vn"
      ) {
        fs.writeFileSync(
          flag,
          JSON.stringify({ reason: "HTTP403", url: response.url() }),
        );
      }
    });
  });
}
module.exports = { register };
