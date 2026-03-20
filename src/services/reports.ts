import type { HttpTransport } from '../http';
import { YandexDirectApiError } from '../errors';
import type {
  ReportsPendingResult,
  ReportsReportDefinition,
  ReportsRequestOptions,
  ReportsRequestResult,
  ReportsTsvReportResult,
  ReportsProcessingMode,
} from '../types/reports';
import { parseTsvReport } from '../utils/tsv';

export class ReportsService {
  protected readonly serviceName = 'reports';

  constructor(private readonly http: HttpTransport) {}

  private validateDefinition<FieldNames extends readonly string[]>(
    definition: ReportsReportDefinition<FieldNames>,
  ): void {
    if (!Array.isArray(definition.FieldNames) || definition.FieldNames.length === 0) {
      throw new YandexDirectApiError(
        'Invalid reports request',
        400,
        'FieldNames must contain at least one field.',
        '',
      );
    }

    if (!definition.ReportName || definition.ReportName.trim().length === 0) {
      throw new YandexDirectApiError(
        'Invalid reports request',
        400,
        'ReportName must be a non-empty string.',
        '',
      );
    }

    const isCustomDate = definition.DateRangeType === 'CUSTOM_DATE';
    const selection = definition.SelectionCriteria as {
      DateFrom?: string;
      DateTo?: string;
      Filter?: Array<{ Field: string }>;
    };

    const hasDateFrom = selection.DateFrom !== undefined;
    const hasDateTo = selection.DateTo !== undefined;

    if (isCustomDate) {
      if (!hasDateFrom || !hasDateTo) {
        throw new YandexDirectApiError(
          'Invalid reports request',
          400,
          'DateFrom and DateTo are required when DateRangeType is CUSTOM_DATE.',
          '',
        );
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(selection.DateFrom!) || !/^\d{4}-\d{2}-\d{2}$/.test(selection.DateTo!)) {
        throw new YandexDirectApiError(
          'Invalid reports request',
          400,
          'DateFrom and DateTo must be in YYYY-MM-DD format.',
          '',
        );
      }
      if (selection.DateFrom! > selection.DateTo!) {
        throw new YandexDirectApiError(
          'Invalid reports request',
          400,
          'DateFrom must be less than or equal to DateTo.',
          '',
        );
      }
    } else if (hasDateFrom || hasDateTo) {
      throw new YandexDirectApiError(
        'Invalid reports request',
        400,
        'DateFrom and DateTo are only allowed when DateRangeType is CUSTOM_DATE.',
        '',
      );
    }

    const filterItems = selection.Filter ?? [];
    const seenFields = new Set<string>();
    for (const item of filterItems) {
      const key = item.Field;
      if (seenFields.has(key)) {
        throw new YandexDirectApiError(
          'Invalid reports request',
          400,
          `Filter field "${key}" is duplicated. Each field can be used only once.`,
          '',
        );
      }
      seenFields.add(key);
    }
  }

  async requestReport<FieldNames extends readonly string[]>(
    definition: ReportsReportDefinition<FieldNames>,
    options?: ReportsRequestOptions,
  ): Promise<ReportsRequestResult<FieldNames>> {
    this.validateDefinition(definition);
    const processingMode: ReportsProcessingMode = options?.processingMode ?? 'auto';

    const headers: Record<string, string> = {
      processingMode,
    };

    // Reports docs define behavior for `returnMoneyInMicros: false`.
    // Sending `true` is unnecessary; omit the header in that case.
    if (options?.returnMoneyInMicros === false) {
      headers['returnMoneyInMicros'] = 'false';
    }

    if (options?.skipReportHeader) headers['skipReportHeader'] = 'true';
    if (options?.skipColumnHeader) headers['skipColumnHeader'] = 'true';
    if (options?.skipReportSummary) headers['skipReportSummary'] = 'true';

    // Note: Accept-Encoding gzip is handled globally via HttpTransport (`acceptGzip`),
    // but can still be overridden via HttpTransport.extraHeaders if needed.

    const body = { params: definition };
    const response = await this.http.requestText(this.serviceName, body, { headers });

    if (response.status === 200) {
      return parseTsvReport(response.text, definition.FieldNames, {
        skipReportHeader: options?.skipReportHeader,
        skipColumnHeader: options?.skipColumnHeader,
        skipReportSummary: options?.skipReportSummary,
      }) as ReportsTsvReportResult<FieldNames>;
    }

    if (response.status === 201 || response.status === 202) {
      const pending: ReportsPendingResult = {
        status: response.status,
        requestId: response.requestId,
        retryInSeconds: response.retryInSeconds,
        reportsInQueue: response.reportsInQueue,
      };
      return pending;
    }

    // requestText should have handled 200/201/202 and thrown on errors.
    // This is a safety net for future transport changes.
    throw new YandexDirectApiError(
      `Unexpected reports response status ${response.status}`,
      response.status,
      'Reports request did not return TSV or an offline/queued status.',
      response.requestId,
      response.units,
    );
  }

  async getReport<FieldNames extends readonly string[]>(
    definition: ReportsReportDefinition<FieldNames>,
    options?: Omit<ReportsRequestOptions, 'processingMode'> & { processingMode?: ReportsProcessingMode },
  ): Promise<ReportsTsvReportResult<FieldNames>> {
    const maxPollAttempts = options?.maxPollAttempts ?? 20;
    let remainingPollAttempts = maxPollAttempts;

    // Initial attempt is "poll attempt #0".
    while (true) {
      const res = await this.requestReport(definition, options);
      if ('columns' in res) return res;

      if (remainingPollAttempts <= 0) {
        throw new YandexDirectApiError(
          'Offline reports polling exceeded max attempts',
          res.status,
          'Report was not ready yet.',
          res.requestId,
        );
      }

      const retryInSeconds = res.retryInSeconds;
      const delayMs =
        options?.pollDelayMs ??
        (retryInSeconds !== undefined ? Math.max(0, retryInSeconds * 1000) : 1000);

      if (delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
      remainingPollAttempts -= 1;
    }
  }
}

