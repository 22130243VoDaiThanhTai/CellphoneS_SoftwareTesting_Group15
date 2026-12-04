function caseIds(title) {
  const ids = new Set();
  let text = String(title);
  text = text.replace(/\b(PC|SF|ST)-(\d{3})\.\.(\d{3})\b/g, (_, p, a, b) => {
    for (let n = +a; n <= +b; n++)
      ids.add(`${p}-${String(n).padStart(3, "0")}`);
    return "";
  });
  const re =
    /\b(?:PRODUCT_(?:DETAIL|COMPARE|REVIEW)_[A-Z]+_[A-Za-z]+_\d+|(?:PC|SF|ST)-\d{3}|TC_(?:Cart|Smember|Search|Filter)_\w+|SL-\d{2}|PAYMENT_INSTALLMENT_[A-Za-z]+_\d+|TRADE_IN_[A-Za-z]+_\d+|CHECKOUT_[A-Za-z]+_\d+)\b/g;
  for (const m of text.matchAll(re)) ids.add(m[0]);
  return [...ids];
}
function status(value) {
  return (
    {
      passed: "Passed",
      PASS: "Passed",
      failed: "Failed",
      FAILED: "Failed",
      FAIL: "Failed",
      timedOut: "Failed",
      skipped: "Skipped",
      SKIPPED: "Skipped",
      interrupted: "Interrupted",
    }[value] || "NotRun"
  );
}
module.exports = { caseIds, status };
