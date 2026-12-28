function cell(value: unknown): string {
  if (value == null) return '';
  const text = typeof value === 'string' && /^[=+@-]/.test(value) ? "'" + value : String(value);
  return /[,"\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

/** Export the full result, independently of the table's preview limit. */
export function tableCsv(columns: string[], rows: unknown[][]): string {
  return [columns, ...rows].map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n';
}
