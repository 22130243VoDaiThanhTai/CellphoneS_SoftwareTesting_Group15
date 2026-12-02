const fs = require('node:fs');
const path = require('node:path');

const esc = text => String(text).replaceAll('|', '\\|').replaceAll('\n', ' ');

class SummaryReporter {
  constructor(options) {
    this.options = options;
    this.records = [];
  }

  onBegin(config, suite) {
    this.discovered = suite.allTests().length;
    this.started = new Date();
  }

  onTestEnd(test, result) {
    const project = test.parent.project().name;
    const mod = /PC-/.test(test.title)
      ? 'pc'
      : /SF-/.test(test.title)
      ? 'sf'
      : /ST-/.test(test.title)
      ? 'st'
      : project;
    this.records.push({
      module: mod,
      project,
      title: test.title,
      status: result.status,
      retry: result.retry,
      durationMs: result.duration,
      errors: result.errors.map(e => e.message || String(e)),
      annotations: test.annotations,
      screenshots: result.attachments.filter(a => a.contentType === 'image/png').map(a => a.path),
    });
  }

  onEnd(result) {
    const { reportDir, runId } = this.options;
    fs.mkdirSync(reportDir, { recursive: true });

    const counts = { passed: 0, failed: 0, skipped: 0, timedOut: 0, interrupted: 0 };
    for (const record of this.records) counts[record.status] = (counts[record.status] || 0) + 1;

    const executed = counts.passed + counts.failed + counts.timedOut;
    const notRun = Math.max(0, this.discovered - this.records.length);
    const percentage = value => (executed ? Number(((value / executed) * 100).toFixed(2)) : null);

    const metrics = {
      denominator: 'Passed + Failed + timedOut; excludes skipped, interrupted and not run',
      executed,
      notRun,
      passedPercent: percentage(counts.passed),
      failedPercent: percentage(counts.failed + counts.timedOut),
    };

    const summary = {
      runId,
      startedAt: this.started.toISOString(),
      finishedAt: new Date().toISOString(),
      status: result.status,
      durationMs: result.duration,
      discovered: this.discovered,
      counts,
      metrics,
      records: this.records,
      scope: 'Personal scope: Build PC (pc), Sforum (sf), Store Locator (st) — 23130216 Quách Hồng Nhân.',
    };

    fs.writeFileSync(path.join(reportDir, 'execution-summary.json'), JSON.stringify(summary, null, 2));

    const lines = [
      '# Kết quả thực thi Final Project — 23130216 Quách Hồng Nhân (Group 15)',
      '',
      `Run ID: ${runId}. Bắt đầu: ${summary.startedAt}. Thời gian: ${(result.duration / 1000).toFixed(2)} giây.`,
      '',
      '**Phạm vi:** Các project Build PC (`pc`), Sforum (`sf`), Store Locator (`st`) được chọn trong lượt này. Không phải Full Suite toàn nhóm.',
      '',
      `Test runner nhận diện: ${this.discovered}; có kết quả: ${this.records.length}. Passed: ${counts.passed}; Failed: ${counts.failed + counts.timedOut}; Skipped: ${counts.skipped}; Interrupted: ${counts.interrupted}.`,
      '',
      `Đã thực thi (Passed/Failed/timeout): ${executed}; chưa chạy: ${notRun}. Tỷ lệ trên case đã thực thi: Passed ${metrics.passedPercent === null ? 'chưa có mẫu số' : metrics.passedPercent + '%'}; Failed ${metrics.failedPercent === null ? 'chưa có mẫu số' : metrics.failedPercent + '%'}.`,
      '',
      '| Module | Test | Trạng thái | Thời gian (s) |',
      '|---|---|---|---:|',
      ...this.records.map(
        r => `| ${r.module} | ${esc(r.title)} | ${r.status} | ${(r.durationMs / 1000).toFixed(2)} |`
      ),
      '',
      '## Các lỗi quan sát được',
      '',
      ...this.records
        .filter(r => r.errors.length)
        .map(r => `### ${r.module}: ${r.title}\n\n\`\`\`text\n${r.errors.join('\n')}\n\`\`\`\n`),
      'Các lỗi trên là quan sát từ runner/assertion; cần phân loại lỗi script, môi trường hay defect sản phẩm trước khi kết luận.',
    ];

    fs.writeFileSync(path.join(reportDir, 'execution-summary.md'), lines.join('\n') + '\n');
  }
}

module.exports = SummaryReporter;
