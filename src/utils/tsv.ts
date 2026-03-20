export type TsvRow<Columns extends readonly string[]> = {
  [K in Columns[number]]: string;
};

export interface ParsedTsvReport<Columns extends readonly string[]> {
  reportName?: string;
  dateFrom?: string;
  dateTo?: string;
  columns: Columns;
  rows: TsvRow<Columns>[];
  totalRows?: number;
}

function splitTsvLine(line: string): string[] {
  // Reports API returns tab-separated values.
  return line.split('\t');
}

function parseReportHeader(line: string): { reportName: string; dateFrom?: string; dateTo?: string } | undefined {
  // Example: "Actual Data (2018-04-01 - 2018-04-03)"
  const match = line.match(/^(.*?)\s*\((\d{4}-\d{2}-\d{2})\s*-\s*(\d{4}-\d{2}-\d{2})\)\s*$/);
  if (!match) return undefined;
  return {
    reportName: match[1]!,
    dateFrom: match[2]!,
    dateTo: match[3]!,
  };
}

function parseTotalRows(line: string): number | undefined {
  // Example: "Total rows: 6"
  const match = line.match(/Total\s+rows:\s*(\d+)\s*$/i);
  if (!match) return undefined;
  const n = Number(match[1]);
  return Number.isFinite(n) ? n : undefined;
}

export function parseTsvReport<Columns extends readonly string[]>(
  tsv: string,
  columnsFromRequest: Columns,
  options?: {
    skipReportHeader?: boolean;
    skipColumnHeader?: boolean;
    skipReportSummary?: boolean;
  },
): ParsedTsvReport<Columns> {
  const lines = tsv
    .split(/\r?\n/)
    .map((l) => l.replace(/\r$/, ''))
    .filter((l) => l.length > 0);

  if (lines.length === 0) {
    return { columns: columnsFromRequest, rows: [] };
  }

  const skipReportHeader = options?.skipReportHeader ?? false;
  const skipColumnHeader = options?.skipColumnHeader ?? false;
  const skipReportSummary = options?.skipReportSummary ?? false;

  let reportName: string | undefined;
  let dateFrom: string | undefined;
  let dateTo: string | undefined;

  let headerColumns: string[] = [...columnsFromRequest];
  const reportHeaderIndex = skipReportHeader ? undefined : 0;
  const columnHeaderIndex = skipColumnHeader ? undefined : skipReportHeader ? 0 : 1;

  if (reportHeaderIndex !== undefined) {
    const parsed = parseReportHeader(lines[reportHeaderIndex]!);
    if (parsed) {
      reportName = parsed.reportName;
      dateFrom = parsed.dateFrom;
      dateTo = parsed.dateTo;
    }
  }

  if (columnHeaderIndex !== undefined) {
    headerColumns = splitTsvLine(lines[columnHeaderIndex]!);
  }

  const summaryIndex = skipReportSummary ? undefined : lines.length - 1;
  const endExclusive = summaryIndex !== undefined && summaryIndex >= 0 ? summaryIndex : lines.length;

  // Data rows start after:
  // - report header (optional)
  // - column header (optional)
  const dataStart = (skipReportHeader ? 0 : 1) + (skipColumnHeader ? 0 : 1);

  const dataRows = lines.slice(dataStart, endExclusive);
  const rows: TsvRow<Columns>[] = dataRows.map((line) => {
    const values = splitTsvLine(line);
    const row: Record<string, string> = {};
    for (let i = 0; i < headerColumns.length && i < values.length; i++) {
      row[headerColumns[i]!] = values[i]!;
    }
    // Fill missing columns (rare, but keeps objects stable)
    for (const c of columnsFromRequest) {
      if (row[c] === undefined) row[c] = '';
    }
    return row as TsvRow<Columns>;
  });

  const totalRows = summaryIndex !== undefined ? parseTotalRows(lines[summaryIndex]!) : undefined;

  return {
    reportName,
    dateFrom,
    dateTo,
    columns: columnsFromRequest,
    rows,
    totalRows,
  };
}

