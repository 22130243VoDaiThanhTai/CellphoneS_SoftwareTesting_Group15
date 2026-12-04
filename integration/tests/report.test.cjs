const test = require("node:test");
const assert = require("node:assert/strict");
const { caseIds, status } = require("../ids.cjs");
const { totals } = require("../report.cjs");
const { writeReport } = require("../report.cjs");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
test("Một khai báo có nhiều ID, mở rộng khoảng mà không nhân bản declaration", () => {
  assert.deepEqual(caseIds("PC-001 PC-002 PC-023: trang rỗng"), [
    "PC-001",
    "PC-002",
    "PC-023",
  ]);
  assert.equal(caseIds("PC-007..014: tám nhóm").length, 8);
});
test("Nhận diện ID cá nhân và loại trùng", () => {
  assert.deepEqual(caseIds("PRODUCT_DETAIL_INFO_View_02 - giá"), [
    "PRODUCT_DETAIL_INFO_View_02",
  ]);
  assert.deepEqual(caseIds("TC_Filter_20A: khoảng giá"), ["TC_Filter_20A"]);
  assert.deepEqual(caseIds("PC-001 PC-001"), ["PC-001"]);
});
test("Timeout là Failed; Verified của demo không phải acceptance Passed", () => {
  assert.equal(status("timedOut"), "Failed");
  assert.equal(status("Verified"), "NotRun");
  assert.equal(status("SKIPPED"), "Skipped");
});
test("Tỷ lệ chỉ tính case đã chạy, không cộng Blocked/NotRun/Skipped", () => {
  const t = totals(
    ["Passed", "Passed", "Failed", "Blocked", "Skipped", "NotRun"].map(
      (status) => ({ status }),
    ),
  );
  assert.equal(t.executed, 3);
  assert.equal(t.total, 6);
  assert.equal(t.passRate, 200 / 3);
  assert.equal(t.failRate, 100 / 3);
});
test("Không có kết quả thì tỷ lệ chưa xác định", () => {
  assert.equal(totals([]).passRate, null);
  assert.equal(totals([{ status: "Blocked" }]).failRate, null);
});

test("Báo cáo chỉ tổng hợp lượt hiện tại, thoát ký tự HTML và giữ liên kết ảnh", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "g15-report-test-"));
  try {
    const shot = path.join(dir, "ảnh test.png");
    fs.writeFileSync(shot, "fixture");
    const run = {
      id: "unit-run", mode: "Smoke", status: "Completed",
      startMs: Date.now(), startedAt: new Date().toISOString(),
      reportDir: dir, limitations: ["Giới hạn <được ghi rõ>"],
      modules: [{ member: "22130275", module: "PD", log: shot,
        records: [{ title: '<script>alert("x")</script>',
          caseIds: ["PD-01"], status: "Failed", reason: "Expected < Actual",
          attachments: [{ name: "Ảnh", path: shot }] }] }],
    };
    writeReport(run);
    const report = fs.readFileSync(path.join(dir, "index.html"), "utf8");
    const summary = JSON.parse(fs.readFileSync(path.join(dir, "summary.json")));
    assert.equal(summary.totals.total, 1);
    assert.equal(summary.totals.Failed, 1);
    assert.ok(report.includes("&lt;script&gt;"));
    assert.ok(!report.includes('<script>alert("x")</script>'));
    assert.ok(report.includes(encodeURI("ảnh test.png")));
    assert.ok(fs.existsSync(path.join(dir, "results.csv")));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
