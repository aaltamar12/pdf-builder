export function buildReportHtml(title: string, rows: Array<Record<string, unknown>>): string {
  const headers = Object.keys(rows[0] ?? {});
  const thead = headers.map((h) => `<th>${h}</th>`).join("");
  const tbody = rows
    .map((row) => `<tr>${headers.map((h) => `<td>${row[h] ?? ""}</td>`).join("")}</tr>`)
    .join("\n");
  return `<!DOCTYPE html><html><head><style>
    body{font-family:Arial,sans-serif;padding:24px}
    table{width:100%;border-collapse:collapse}
    th{background:#f3f4f6;padding:8px;text-align:left}
    td{padding:8px;border-bottom:1px solid #e5e7eb}
  </style></head><body>
    <h1>${title}</h1>
    <table><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table>
  </body></html>`;
}
