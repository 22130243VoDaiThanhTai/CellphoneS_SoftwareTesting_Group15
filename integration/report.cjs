const fs = require("node:fs");
const path = require("node:path");
const clean = (v) => String(v ?? "").replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, "");
const escape = (v) =>
  clean(v).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const displayTime = (value) =>
  value
    ? new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        dateStyle: "short",
        timeStyle: "medium",
      }).format(new Date(value)) + " (GMT+7)"
    : "";
function totals(records) {
  const t = {
    Passed: 0,
    Failed: 0,
    Skipped: 0,
    Blocked: 0,
    NotRun: 0,
    Interrupted: 0,
  };
  for (const r of records) t[r.status] = (t[r.status] || 0) + 1;
  const executed = t.Passed + t.Failed;
  return {
    ...t,
    total: records.length,
    executed,
    passRate: executed ? (100 * t.Passed) / executed : null,
    failRate: executed ? (100 * t.Failed) / executed : null,
  };
}
function writeReport(run) {
  const records = run.modules.flatMap((m) =>
    m.records.map((r) => ({ ...r, member: m.member, module: m.module })),
  );
  run.totals = totals(records);
  if (run.status === "Running") {
    run.updatedAt = new Date().toISOString();
    run.durationMs = Date.now() - run.startMs;
    delete run.finishedAt;
  } else if (!run.finishedAt) {
    run.finishedAt = new Date().toISOString();
    run.durationMs = Date.now() - run.startMs;
  }
  fs.mkdirSync(run.reportDir, { recursive: true });
  fs.writeFileSync(
    path.join(run.reportDir, "summary.json"),
    JSON.stringify(run, null, 2),
  );
  const relative = (p) =>
    encodeURI(path.relative(run.reportDir, p).split(path.sep).join("/"));
  const rate = (v) => (v === null ? "Chưa có mẫu số" : v.toFixed(2) + "%");
  const rows = run.modules
    .map((m) => {
      const t = totals(m.records);
      return `<tr><td>${escape(m.member)}</td><td>${escape(m.module)}</td><td>${t.total}</td><td>${t.Passed}</td><td>${t.Failed}</td><td>${t.Skipped}</td><td>${t.Blocked}</td><td>${t.NotRun + t.Interrupted}</td><td><a href="${relative(m.log)}">Log</a>${m.html && fs.existsSync(m.html) ? ` · <a href="${relative(m.html)}">HTML gốc</a>` : ""}</td></tr>`;
    })
    .join("");
  const detail = records
    .map(
      (r) =>
        `<tr class="${r.status}"><td>${escape(r.member)}</td><td>${escape(r.title)}</td><td>${escape((r.caseIds || []).join(", "))}</td><td>${escape(r.status)}</td><td>${escape(r.classification || "")}</td><td><pre>${escape(r.reason)}</pre>${(
          r.attachments || []
        )
          .filter((a) => a.path && fs.existsSync(a.path))
          .map((a) => `<a href="${relative(a.path)}">${escape(a.name)}</a>`)
          .join(" · ")}</td></tr>`,
    )
    .join("");
  const caveats = run.limitations.map((x) => `<li>${escape(x)}</li>`).join("");
  const inventory = run.inventory || [];
  const inventoryText = inventory.length
    ? `Kiểm kê mã nguồn: ${inventory.reduce((n, m) => n + m.declarations, 0)} khai báo, ánh xạ ${inventory.reduce((n, m) => n + m.caseIds, 0)} ID; danh mục tài liệu/dữ liệu: ${run.expectedCaseIds}. Phạm vi thực thi của lượt này nằm trong bảng kết quả bên trên.`
    : "";
  const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><title>Group15 — ${escape(run.id)}</title><style>body{font:15px system-ui;max-width:1500px;margin:28px auto;padding:0 20px;color:#172b42}table{border-collapse:collapse;width:100%;margin:20px 0}th,td{border-bottom:1px solid #ccd;padding:9px;text-align:left;vertical-align:top}th{background:#edf2f7}pre{white-space:pre-wrap;word-break:break-word;max-width:650px;margin:0}.Failed{background:#fff0f0}.Blocked,.NotRun{background:#fff8e7}a{color:#145ba5}.meta{background:#edf2f7;padding:16px}input{padding:10px;width:50%}</style><h1>Automation Test Report — Group15</h1><p>${escape(run.mode)} · ${escape(run.id)} · ${escape(run.status)}</p><p>Bắt đầu ${escape(displayTime(run.startedAt))}. Thời gian thực ${Math.round(run.durationMs / 1000)} giây.</p><div class="meta">${run.totals.total} khai báo trong phạm vi lượt này. Passed ${run.totals.Passed}, Failed ${run.totals.Failed}, Skipped ${run.totals.Skipped}, Blocked ${run.totals.Blocked}, NotRun ${run.totals.NotRun}, Interrupted ${run.totals.Interrupted}.<br>Tỷ lệ trên Passed + Failed: Pass ${rate(run.totals.passRate)}, Fail ${rate(run.totals.failRate)}. Không cộng kết quả lịch sử vào lượt này.</div><p>${escape(inventoryText)}</p><h2>Giới hạn và vấn đề tích hợp</h2><ul>${caveats}</ul><h2>Theo thành viên/chức năng</h2><table><thead><tr>${["Thành viên", "Module", "Khai báo", "Pass", "Fail", "Skip", "Blocked", "Chưa hoàn tất", "Bằng chứng"].map((x) => "<th>" + x + "</th>").join("")}</tr></thead><tbody>${rows}</tbody></table><h2>Chi tiết kết quả</h2><input id="q" placeholder="Lọc theo ID, thành viên, trạng thái" oninput="document.querySelectorAll('#results tbody tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(this.value.toLowerCase()))"><table id="results"><thead><tr>${["Thành viên", "Test", "Case ID liên quan", "Trạng thái", "Phân loại sơ bộ", "Lý do/ảnh"].map((x) => "<th>" + x + "</th>").join("")}</tr></thead><tbody>${detail}</tbody></table><p><a href="summary.json">JSON tổng hợp</a> · <a href="results.csv">CSV kết quả</a>. Failed là kết quả script; chỉ kết luận defect sau khi đối chiếu Actual/Expected và minh chứng.</p></html>`;
  fs.writeFileSync(path.join(run.reportDir, "index.html"), html);
  const csv = [
    [
      "Member",
      "Module",
      "Title",
      "Case IDs",
      "Status",
      "Classification",
      "Reason",
    ],
    ...records.map((r) => [
      r.member,
      r.module,
      r.title,
      (r.caseIds || []).join(";"),
      r.status,
      r.classification,
      r.reason,
    ]),
  ]
    .map((row) =>
      row.map((x) => '"' + clean(x).replaceAll('"', '""') + '"').join(","),
    )
    .join("\n");
  fs.writeFileSync(path.join(run.reportDir, "results.csv"), "\uFEFF" + csv);
  const md = `# Test Execution Report — Group15\n\nRun: ${run.id}\nMode: ${run.mode}\nStatus: ${run.status}\n\nKết quả: ${JSON.stringify(run.totals)}\n\n${inventoryText}\n\nThời gian thực: ${(run.durationMs / 1000).toFixed(2)} giây. Tỷ lệ tính trên Passed+Failed. Không dùng kết quả cũ.\n\n## Giới hạn\n\n${run.limitations.map((x) => "- " + x).join("\n")}\n\n## Các case chưa đạt/chưa chạy\n\n${records
    .filter((r) => r.status !== "Passed")
    .map(
      (r) =>
        `- ${r.member} / ${r.title}: ${r.status}. ${clean(r.reason).split("\n")[0]}`,
    )
    .join("\n")}\n`;
  fs.writeFileSync(path.join(run.reportDir, "TestExecutionReport.md"), md);
}
module.exports = { totals, writeReport };
