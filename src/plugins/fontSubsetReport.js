function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KiB`;
  return `${(bytes / 1024 ** 2).toFixed(2)} MiB`;
}

function formatReduction(original, processed) {
  return original === 0
    ? "—"
    : `${(((original - processed) / original) * 100).toFixed(2)}%`;
}

function displayWidth(value) {
  // 報表中的中文字使用兩格寬度，避免終端機欄位錯位。
  return [...value].reduce((width, char) => {
    return width + (char.codePointAt(0) > 255 ? 2 : 1);
  }, 0);
}

export function formatFontSubsetReport(results, notices) {
  const totals = results.reduce(
    (sum, result) => ({
      count: sum.count + result.count,
      original: sum.original + result.original,
      processed: sum.processed + result.processed,
    }),
    { count: 0, original: 0, processed: 0 },
  );
  const toRow = (name, result) => [
    name,
    String(result.count),
    formatBytes(result.original),
    formatBytes(result.processed),
    formatReduction(result.original, result.processed),
  ];
  const rows = [
    ["字體", "檔案數", "原始大小", "處理後大小", "壓縮比例"],
    ...results.map((result) => toRow(result.name, result)),
    toRow("總計", totals),
  ];
  const widths = rows[0].map((_, index) =>
    Math.max(...rows.map((row) => displayWidth(row[index]))),
  );
  const separator = widths.map((width) => "─".repeat(width)).join("─┼─");
  const lines = rows.map((row) =>
    row
      .map((value, index) => {
        const padding = " ".repeat(widths[index] - displayWidth(value));
        return index === 0 ? value + padding : padding + value;
      })
      .join(" │ "),
  );

  return [
    "",
    "字體子集化報表",
    "壓縮比例 = (原始大小 − 處理後大小) ÷ 原始大小",
    ...notices.map((notice) => `※ ${notice}`),
    "",
    lines[0],
    separator,
    ...lines.slice(1, -1),
    separator,
    lines.at(-1),
    "",
  ].join("\n");
}
