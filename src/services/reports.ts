import type { HttpTransport } from '../http';
import { YandexDirectApiError } from '../errors';
import type {
  ReportsFieldName,
  ReportsPendingResult,
  ReportsReportDefinition,
  ReportsRequestOptionsFor,
  ReportsRequestResult,
  ReportsTsvReportResult,
  ReportsProcessingMode,
} from '../types/reports';
import { parseTsvReport } from '../utils/tsv';

export class ReportsService {
  protected readonly serviceName = 'reports';

  constructor(private readonly http: HttpTransport) {}

  async requestReport<TDefinition extends ReportsReportDefinition<readonly ReportsFieldName[]>>(
    definition: TDefinition,
    options?: ReportsRequestOptionsFor<TDefinition>,
  ): Promise<ReportsRequestResult<TDefinition['FieldNames']>> {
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
      }) as ReportsTsvReportResult<TDefinition['FieldNames']>;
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

  async getReport<TDefinition extends ReportsReportDefinition<readonly ReportsFieldName[]>>(
    definition: TDefinition,
    options?: Omit<ReportsRequestOptionsFor<TDefinition>, 'processingMode'> & {
      processingMode?: ReportsRequestOptionsFor<TDefinition>['processingMode'];
    },
  ): Promise<ReportsTsvReportResult<TDefinition['FieldNames']>> {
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

