const fs = require("node:fs");
const path = require("node:path");
const { caseIds, status } = require("./ids.cjs");
function ids(t) {
  const found = caseIds(t.title);
  if (found.length) return found;
  const dir = process.env.GROUP15_MEMBER_DIR;
  if (dir?.endsWith("22130326_PhamVuTienVinh")) {
    for (const rel of [
      "Cart/data/cart.json",
      "Smember/data/smember.json",
      "Search_Filter/data/testcases.json",
    ]) {
      const c = JSON.parse(fs.readFileSync(path.join(dir, rel))).find(
        (c) =>
          t.title === `${c.name} @${c.group}` ||
          t.title.startsWith(c.id + " - "),
      );
      if (c) return [c.id];
    }
  }
  return (
    t.annotations
      ?.filter((a) => a.type === "testcase-id")
      .map((a) => a.description) || []
  );
}
class Reporter {
  onBegin(config, suite) {
    this.started = Date.now();
    this.errors = [];
    this.records = [];
    this.inventory = suite
      .allTests()
      .map((t) => ({
        key: t.id,
        title: t.title,
        project: t.parent.project().name,
        caseIds: ids(t),
      }));
    this.save();
  }
  onError(error) {
    this.errors.push(error.message || String(error));
    this.save();
  }
  onTestEnd(test, result) {
    this.records.push({
      key: test.id,
      title: test.title,
      caseIds: ids(test),
      project: test.parent.project().name,
      status: status(result.status),
      rawStatus: result.status,
      durationMs: result.duration,
      reason:
        result.errors.map((e) => e.message || String(e)).join("\n") ||
        [
          ...new Set(
            test.annotations
              .filter((a) => /skip|blocked/i.test(a.type))
              .map((a) => a.description)
              .filter(Boolean),
          ),
        ].join("\n") ||
        (result.status === "skipped"
          ? "Script chủ động bỏ qua; xem điều kiện test.skip trong source."
          : ""),
      annotations: test.annotations,
      attachments: result.attachments
        .filter((a) => a.path)
        .map((a) => ({
          name: a.name,
          path: a.path,
          contentType: a.contentType,
        })),
    });
    this.save();
  }
  onEnd(result) {
    this.finished = Date.now();
    this.runnerStatus = result.status;
    this.save();
  }
  save() {
    const file = process.env.GROUP15_RESULT_FILE;
    if (!file) return;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      JSON.stringify(
        {
          startedAt: this.started,
          finishedAt: this.finished,
          runnerStatus: this.runnerStatus,
          inventory: this.inventory,
          records: this.records,
          errors: this.errors,
        },
        null,
        2,
      ),
    );
  }
}
module.exports = Reporter;
