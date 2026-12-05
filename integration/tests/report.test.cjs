const test = require("node:test");
const assert = require("node:assert/strict");
const { caseIds, status } = require("../ids.cjs");
const { totals } = require("../report.cjs");
const { writeReport } = require("../report.cjs");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { readCurrentResults } = require("../current-results.cjs");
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

test("Thiếu JSON mới không lấy kết quả lịch sử; checkpoint không có nghĩa là module hoàn tất", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "g15-current-test-"));
  try {
    fs.writeFileSync(
      path.join(dir, "old-results.json"),
      JSON.stringify({ results: [{ status: "PASS" }] }),
    );
    const finalPath = path.join(dir, "current-results.json");
    const checkpoint = path.join(dir, "checkpoint.json");
    assert.deepEqual(
      readCurrentResults(finalPath, checkpoint).data.results,
      [],
    );
    fs.writeFileSync(
      checkpoint,
      JSON.stringify({ results: [{ id: "CASE-1", status: "FAILED" }] }),
    );
    const partial = readCurrentResults(finalPath, checkpoint);
    assert.equal(partial.complete, false);
    assert.equal(partial.data.results[0].status, "FAILED");
    fs.writeFileSync(
      finalPath,
      JSON.stringify({ results: [{ id: "CASE-1", status: "PASS" }] }),
    );
    const complete = readCurrentResults(finalPath, checkpoint);
    assert.equal(complete.complete, true);
    assert.equal(complete.data.results.length, 1);
    assert.equal(complete.data.results[0].status, "PASS");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("JSON hỏng giữ chẩn đoán và dùng checkpoint mới nếu có", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "g15-corrupt-test-"));
  try {
    const finalPath = path.join(dir, "result.json");
    const checkpoint = path.join(dir, "checkpoint.json");
    fs.writeFileSync(finalPath, "{broken");
    fs.writeFileSync(checkpoint, JSON.stringify({ results: [] }));
    const actual = readCurrentResults(finalPath, checkpoint);
    assert.equal(actual.complete, false);
    assert.equal(actual.errors.length, 1);
    assert.deepEqual(actual.data.results, []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("Báo cáo chỉ tổng hợp lượt hiện tại, thoát ký tự HTML và giữ liên kết ảnh", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "g15-report-test-"));
  try {
    const shot = path.join(dir, "ảnh test.png");
    fs.writeFileSync(shot, "fixture");
    const run = {
      id: "unit-run",
      mode: "Smoke",
      status: "Completed",
      startMs: Date.now(),
      startedAt: new Date().toISOString(),
      reportDir: dir,
      limitations: ["Giới hạn <được ghi rõ>"],
      modules: [
        {
          member: "22130275",
          module: "PD",
          log: shot,
          records: [
            {
              title: '<script>alert("x")</script>',
              caseIds: ["PD-01"],
              status: "Failed",
              reason: "Expected < Actual",
              attachments: [{ name: "Ảnh", path: shot }],
            },
          ],
        },
      ],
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
    const duration = run.durationMs;
    const finished = run.finishedAt;
    run.startMs -= 10000;
    writeReport(run);
    assert.equal(
      run.durationMs,
      duration,
      "Đọc/xuất lại không kéo dài thời gian test đã kết thúc",
    );
    assert.equal(run.finishedAt, finished);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
