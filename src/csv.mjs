// Spreadsheet text export: quote fields using CSV's doubled-quote convention
// and neutralize formula-like leading content without changing JSON/database values.
export function csvCell(value) {
  let text = String(value ?? '');
  if (/^[\s\uFEFF]*[=+\-@]/u.test(text) || /^[\t\r\n]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}
export function toCsv(rows) {
  return ['category,key,before,after,status', ...rows.map(row =>
    [row.category,row.key,row.before,row.after,row.status].map(csvCell).join(',')
  )].join('\r\n');
}
