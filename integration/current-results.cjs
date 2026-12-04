const fs = require("node:fs");

// Chỉ nhận đường dẫn của lượt hiện tại; không dò JSON lịch sử để bù kết quả.
function readCurrentResults(finalPath, checkpointPath) {
  const errors = [];
  for (const [file, complete] of [
    [finalPath, true],
    [checkpointPath, false],
  ]) {
    if (!fs.existsSync(file)) continue;
    try {
      const data = JSON.parse(fs.readFileSync(file, "utf8"));
      if (!Array.isArray(data.results)) throw new Error("Thiếu mảng results");
      return { data, complete, source: file, errors };
    } catch (error) {
      errors.push(`${file}: ${error.message}`);
    }
  }
  return { data: { results: [] }, complete: false, errors };
}

module.exports = { readCurrentResults };
