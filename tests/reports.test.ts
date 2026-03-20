import { describe, expect, test } from 'bun:test';
import { HttpTransport } from '../src/http';
import { ReportsService } from '../src/services/reports';
import type { ReportsReportDefinition } from '../src/types/reports';
import { YandexDirectApiError } from '../src/errors';

function makeResponse(text: string, init?: ResponseInit): Response {
  return new Response(text, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      RequestId: 'req-1',
      Units: '1/2/3',
    },
    ...init,
  });
}

describe('ReportsService TSV parsing', () => {
  test('parses online TSV response (200)', async () => {
    const tsv = [
      'Actual Data (2018-04-01 - 2018-04-03)',
      'Date\tCampaignId\tClicks\tCost',
      '2018-04-01\t10002\t6\t90.20',
      '2018-04-03\t10007\t10\t1496.50',
      'Total rows: 2',
    ].join('\n');

    const fetchMock = (async (_url: RequestInfo | URL, init?: RequestInit) => {
      expect(init?.method).toBe('POST');
      return makeResponse(tsv, { status: 200, headers: { RequestId: 'req-report', Units: '1/2/3' } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'CampaignId', 'Clicks', 'Cost'] as const;
    const definition: ReportsReportDefinition<typeof fieldNames> = {
      SelectionCriteria: {
        Filter: [
          { Field: 'CampaignId', Operator: 'IN', Values: ['10002', '10007'] },
        ],
      },
      FieldNames: fieldNames,
      ReportName: 'Actual Data',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'AUTO',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    };

    const result = await reports.getReport(definition, { processingMode: 'online' });

    expect(result.reportName).toBe('Actual Data');
    expect(result.dateFrom).toBe('2018-04-01');
    expect(result.dateTo).toBe('2018-04-03');
    expect(result.columns).toEqual(fieldNames);
    expect(result.rows.length).toBe(2);
    expect(result.rows[0].Date).toBe('2018-04-01');
    expect(result.rows[0].CampaignId).toBe('10002');
  });

  test('polls until offline report is ready (201 -> 202 -> 200)', async () => {
    let calls = 0;
    const tsv = [
      'Actual Data (2018-04-01 - 2018-04-01)',
      'Date\tCampaignId\tClicks\tCost',
      '2018-04-01\t10002\t6\t90.20',
      'Total rows: 1',
    ].join('\n');

    const fetchMock = (async (_url: RequestInfo | URL) => {
      calls += 1;
      if (calls === 1) {
        return new Response('', {
          status: 201,
          headers: { RequestId: 'req-201', retryIn: '0', Units: '1/2/3' },
        });
      }
      if (calls === 2) {
        return new Response('', {
          status: 202,
          headers: { RequestId: 'req-202', retryIn: '0', Units: '1/2/3' },
        });
      }
      return makeResponse(tsv, { status: 200, headers: { RequestId: 'req-200', Units: '1/2/3' } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'CampaignId', 'Clicks', 'Cost'] as const;
    const definition: ReportsReportDefinition<typeof fieldNames> = {
      SelectionCriteria: { Filter: [{ Field: 'CampaignId', Operator: 'IN', Values: ['10002'] }] },
      FieldNames: fieldNames,
      ReportName: 'Actual Data',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'AUTO',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    };

    const result = await reports.getReport(definition, { maxPollAttempts: 5, pollDelayMs: 0 });
    expect(result.rows[0].Clicks).toBe('6');
    expect(calls).toBe(3);
  });

  test('respects skipColumnHeader: true', async () => {
    const tsv = [
      'Actual Data (2018-04-01 - 2018-04-01)',
      // Column header row is missing.
      '2018-04-01\t10002\t6\t90.20',
      'Total rows: 1',
    ].join('\n');

    const fetchMock = (async () => {
      return makeResponse(tsv, { status: 200, headers: { RequestId: 'req-skip-col' } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'CampaignId', 'Clicks', 'Cost'] as const;
    const definition: ReportsReportDefinition<typeof fieldNames> = {
      SelectionCriteria: { Filter: [{ Field: 'CampaignId', Operator: 'IN', Values: ['10002'] }] },
      FieldNames: fieldNames,
      ReportName: 'Actual Data',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'AUTO',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    };

    const result = await reports.getReport(definition, { skipColumnHeader: true, pollDelayMs: 0 });
    expect(result.rows.length).toBe(1);
    expect(result.rows[0].Cost).toBe('90.20');
  });

  test('returns pending metadata from requestReport (201)', async () => {
    const fetchMock = (async () => {
      return new Response('', {
        status: 201,
        headers: { RequestId: 'req-pending', retryIn: '12', reportsInQueue: '3' },
      });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'CampaignId', 'Clicks', 'Cost'] as const;
    const definition: ReportsReportDefinition<typeof fieldNames> = {
      SelectionCriteria: { Filter: [{ Field: 'CampaignId', Operator: 'IN', Values: ['10002'] }] },
      FieldNames: fieldNames,
      ReportName: 'Actual Data',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'AUTO',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    };

    const result = await reports.requestReport(definition, { processingMode: 'offline' });
    expect('status' in result).toBe(true);
    if ('status' in result) {
      expect(result.status).toBe(201);
      expect(result.retryInSeconds).toBe(12);
      expect(result.reportsInQueue).toBe(3);
    }
  });

  test('respects skipReportHeader and skipReportSummary together', async () => {
    const tsv = [
      // Report header row is missing.
      'Date\tCampaignId\tClicks\tCost',
      '2018-04-01\t10002\t6\t90.20',
      // Summary row is missing.
    ].join('\n');

    const fetchMock = (async () => {
      return makeResponse(tsv, { status: 200, headers: { RequestId: 'req-skip-hs' } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'CampaignId', 'Clicks', 'Cost'] as const;
    const definition: ReportsReportDefinition<typeof fieldNames> = {
      SelectionCriteria: { Filter: [{ Field: 'CampaignId', Operator: 'IN', Values: ['10002'] }] },
      FieldNames: fieldNames,
      ReportName: 'Actual Data',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'AUTO',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    };

    const result = await reports.getReport(definition, {
      skipReportHeader: true,
      skipReportSummary: true,
      pollDelayMs: 0,
    });

    expect(result.reportName).toBeUndefined();
    expect(result.rows.length).toBe(1);
    expect(result.rows[0].Clicks).toBe('6');
    expect(result.totalRows).toBeUndefined();
  });

  test('throws when CUSTOM_DATE misses DateFrom/DateTo', async () => {
    const fetchMock = (async () => {
      throw new Error('fetch should not be called for invalid input');
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'Clicks'] as const;
    const definition = {
      SelectionCriteria: { Filter: [{ Field: 'CampaignId', Operator: 'IN', Values: ['10002'] }] },
      FieldNames: fieldNames,
      ReportName: 'Invalid',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'CUSTOM_DATE',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    } as unknown as ReportsReportDefinition<typeof fieldNames>;

    await expect(reports.requestReport(definition)).rejects.toBeInstanceOf(YandexDirectApiError);
  });

  test('throws when filter contains duplicate fields', async () => {
    const fetchMock = (async () => {
      throw new Error('fetch should not be called for invalid input');
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'Clicks'] as const;
    const definition = {
      SelectionCriteria: {
        Filter: [
          { Field: 'CampaignId', Operator: 'IN', Values: ['10002'] },
          { Field: 'CampaignId', Operator: 'IN', Values: ['10007'] },
        ],
      },
      FieldNames: fieldNames,
      ReportName: 'Invalid',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'AUTO',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    } as const;

    await expect(reports.requestReport(definition)).rejects.toBeInstanceOf(YandexDirectApiError);
  });

  test('throws when CUSTOM_DATE has DateFrom greater than DateTo', async () => {
    const fetchMock = (async () => {
      throw new Error('fetch should not be called for invalid input');
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'Clicks'] as const;
    const definition: ReportsReportDefinition<typeof fieldNames> = {
      SelectionCriteria: {
        DateFrom: '2026-03-10',
        DateTo: '2026-03-01',
      },
      FieldNames: fieldNames,
      ReportName: 'Invalid Date Range',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'CUSTOM_DATE',
      Format: 'TSV',
      IncludeVAT: 'YES',
      IncludeDiscount: 'YES',
    };

    await expect(reports.requestReport(definition)).rejects.toBeInstanceOf(YandexDirectApiError);
  });

  test('sends returnMoneyInMicros header only for false', async () => {
    let lastHeaders: Headers | undefined;
    const fetchMock = (async (_url: RequestInfo | URL, init?: RequestInit) => {
      lastHeaders = new Headers(init?.headers);
      return makeResponse('Date\tClicks\n2026-03-01\t10\nTotal rows: 1', {
        status: 200,
        headers: { RequestId: 'req-money' },
      });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    const reports = new ReportsService(transport);

    const fieldNames = ['Date', 'Clicks'] as const;
    const definition: ReportsReportDefinition<typeof fieldNames> = {
      SelectionCriteria: { Filter: [{ Field: 'CampaignId', Operator: 'IN', Values: ['10002'] }] },
      FieldNames: fieldNames,
      ReportName: 'Money Header',
      ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
      DateRangeType: 'AUTO',
      Format: 'TSV',
      IncludeVAT: 'YES',
    };

    await reports.requestReport(definition, { returnMoneyInMicros: false, skipReportHeader: true });
    expect(lastHeaders?.get('returnMoneyInMicros')).toBe('false');

    await reports.requestReport(definition, { returnMoneyInMicros: true, skipReportHeader: true });
    expect(lastHeaders?.get('returnMoneyInMicros')).toBeNull();
  });
});

