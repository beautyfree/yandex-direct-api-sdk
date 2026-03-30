import { YandexDirectApiError } from './errors';

export interface YandexDirectConfig {
  /** OAuth token for authentication */
  token: string;
  /** Language for response messages: 'ru' or 'en' */
  language?: 'ru' | 'en';
  /** Client login for agency requests */
  clientLogin?: string;
  /** Use agency's points instead of advertiser's */
  useOperatorUnits?: boolean;
  /**
   * Finance token. Required for finance API methods (see Yandex Direct headers reference).
   */
  paymentToken?: string;
  /** Request gzip-compressed response bodies (`Accept-Encoding: gzip`). */
  acceptGzip?: boolean;
  /**
   * Extra HTTP headers. Cannot override built-in auth, content type, language, agency headers,
   * or `Payment-Token` (use `paymentToken`). When `acceptGzip` is true, `Accept-Encoding` from
   * here is ignored and set to `gzip`.
   */
  extraHeaders?: Record<string, string>;
  /** Use sandbox environment */
  sandbox?: boolean;
  /** JSON API version path segment (default: `v5`) */
  apiVersion?: 'v5' | 'v501';
  /** Custom fetch implementation (for testing) */
  fetch?: typeof globalThis.fetch;
  /** Number of retry attempts for retriable failures (default: 0) */
  maxRetries?: number;
  /** Delay between retries in milliseconds (default: 300) */
  retryDelayMs?: number;
}

export interface ApiRequest {
  method: string;
  params?: object;
}

export interface UnitsInfo {
  spent: number;
  remaining: number;
  dailyLimit: number;
}

export interface ApiResponse<T> {
  result: T;
  requestId: string;
  units?: UnitsInfo;
}

export interface TextResponse<T = unknown> {
  status: number;
  text: string;
  requestId: string;
  units?: UnitsInfo;
  /**
   * Recommended polling interval for offline reports, in seconds.
   * Present only for offline modes.
   */
  retryInSeconds?: number;
  /** Number of offline reports currently queued for generation (max 5). */
  reportsInQueue?: number;
  _parsed?: T;
}

export interface RequestTextOptions {
  /** Additional request headers for this call. */
  headers?: Record<string, string>;
}

export interface ApiErrorBody {
  request_id: string;
  error_code: number;
  error_string: string;
  error_detail: string;
}

const PRODUCTION_BASE_URL = 'https://api.direct.yandex.com/json';
const SANDBOX_BASE_URL = 'https://api-sandbox.direct.yandex.com/json';

/**
 * Request header names always owned by the transport (case-insensitive).
 * `Accept-Encoding` is only forced when `acceptGzip` is true; otherwise it may be set via `extraHeaders`.
 */
const RESERVED_REQUEST_HEADER_NAMES = new Set([
  'authorization',
  'content-type',
  'accept-language',
  'client-login',
  'use-operator-units',
  'payment-token',
]);

export class HttpTransport {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;
  private readonly fetchFn: typeof globalThis.fetch;
  private readonly maxRetries: number;
  private readonly retryDelayMs: number;

  constructor(config: YandexDirectConfig) {
    const apiVersion = config.apiVersion ?? 'v5';
    const apiHost = config.sandbox ? SANDBOX_BASE_URL : PRODUCTION_BASE_URL;
    this.baseUrl = `${apiHost}/${apiVersion}`;
    this.fetchFn = config.fetch ?? globalThis.fetch.bind(globalThis);
    this.maxRetries = Math.max(0, config.maxRetries ?? 0);
    this.retryDelayMs = Math.max(0, config.retryDelayMs ?? 300);

    this.headers = {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json; charset=utf-8',
      'Accept-Language': config.language ?? 'en',
    };

    if (config.clientLogin) {
      this.headers['Client-Login'] = config.clientLogin;
    }
    if (config.useOperatorUnits) {
      this.headers['Use-Operator-Units'] = 'true';
    }
    if (config.paymentToken) {
      this.headers['Payment-Token'] = config.paymentToken;
    }

    for (const [name, value] of Object.entries(config.extraHeaders ?? {})) {
      const lower = name.toLowerCase();
      if (RESERVED_REQUEST_HEADER_NAMES.has(lower)) continue;
      if (lower === 'accept-encoding' && config.acceptGzip) continue;
      this.headers[name] = value;
    }

    if (config.acceptGzip) {
      this.headers['Accept-Encoding'] = 'gzip';
    }
  }

  async request<T>(service: string, body: ApiRequest): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}/${service}`;
    let attempt = 0;

    while (true) {
      try {
        const response = await this.fetchFn(url, {
          method: 'POST',
          headers: this.headers,
          body: JSON.stringify(body),
        });

        const requestId = response.headers.get('RequestId') ?? '';
        const units = this.parseUnits(response.headers.get('Units'));
        const payload = await this.safeParsePayload<T>(response);

        if (payload.error) {
          const error = payload.error;
          const apiError = new YandexDirectApiError(
            error.error_string,
            error.error_code,
            error.error_detail,
            error.request_id || requestId,
            units,
          );

          if (apiError.isRetriable && attempt < this.maxRetries) {
            attempt += 1;
            await this.delayBeforeRetry();
            continue;
          }
          throw apiError;
        }

        if (!response.ok) {
          const detail = this.composeHttpErrorDetail(response.status, payload);
          const httpError = new YandexDirectApiError(
            `HTTP ${response.status}`,
            response.status,
            detail,
            requestId,
            units,
          );
          if (this.isRetriableHttpStatus(response.status) && attempt < this.maxRetries) {
            attempt += 1;
            await this.delayBeforeRetry();
            continue;
          }
          throw httpError;
        }

        if (payload.result === undefined) {
          throw new YandexDirectApiError(
            'Missing result in API response',
            response.status || 0,
            'Response does not include top-level result field.',
            requestId,
            units,
          );
        }

        return {
          result: payload.result,
          requestId,
          units,
        };
      } catch (error) {
        if (!this.shouldRetryNetworkError(error, attempt)) {
          throw error;
        }
        attempt += 1;
        await this.delayBeforeRetry();
      }
    }
  }

  /**
   * Like {@link request}, but returns raw response text instead of parsing JSON.
   * This is required for the `reports` service: the report content is TSV/plain text.
   */
  async requestText(
    service: string,
    body: unknown,
    options?: RequestTextOptions,
  ): Promise<TextResponse> {
    const url = `${this.baseUrl}/${service}`;
    let attempt = 0;

    const mergedHeaders = this.mergeRequestHeaders(options?.headers);

    while (true) {
      try {
        const response = await this.fetchFn(url, {
          method: 'POST',
          headers: mergedHeaders,
          body: JSON.stringify(body),
        });

        const requestId = response.headers.get('RequestId') ?? '';
        const units = this.parseUnits(response.headers.get('Units'));

        const retryInSeconds = this.parseOptionalNumber(response.headers.get('retryIn'));
        const reportsInQueue = this.parseOptionalNumber(response.headers.get('reportsInQueue'));

        // Reports service contract:
        // 200 -> TSV in body
        // 201 -> queued for offline generation (body may be empty)
        // 202 -> still generating offline report (body may be empty)
        if (response.status === 200 || response.status === 201 || response.status === 202) {
          const text = await response.text();
          return { status: response.status, text, requestId, units, retryInSeconds, reportsInQueue };
        }

        const errorPayload = await this.safeParsePayloadFromClone<ApiErrorBody>(response);
        if (errorPayload.error) {
          const error = errorPayload.error;
          const apiError = new YandexDirectApiError(
            error.error_string,
            error.error_code,
            error.error_detail,
            error.request_id || requestId,
            units,
          );

          if (apiError.isRetriable && attempt < this.maxRetries) {
            attempt += 1;
            await this.delayBeforeRetry();
            continue;
          }
          throw apiError;
        }

        if (!response.ok) {
          const detail = await this.readBodyAsDetail(response);
          const httpError = new YandexDirectApiError(
            `HTTP ${response.status}`,
            response.status,
            detail,
            requestId,
            units,
          );

          if (this.isRetriableHttpStatus(response.status) && attempt < this.maxRetries) {
            attempt += 1;
            await this.delayBeforeRetry();
            continue;
          }
          throw httpError;
        }

        // Unexpected but OK statuses (2xx except 200/201/202): return as text.
        const text = await response.text();
        return { status: response.status, text, requestId, units, retryInSeconds, reportsInQueue };
      } catch (error) {
        if (!this.shouldRetryNetworkError(error, attempt)) {
          throw error;
        }
        attempt += 1;
        await this.delayBeforeRetry();
      }
    }
  }

  private async safeParsePayload<T>(response: Response): Promise<{ error?: ApiErrorBody; result?: T }> {
    try {
      const json: unknown = await response.json();
      return (typeof json === 'object' && json !== null ? json : {}) as {
        error?: ApiErrorBody;
        result?: T;
      };
    } catch {
      return {};
    }
  }

  private async safeParsePayloadFromClone<TExpected = unknown>(
    response: Response,
  ): Promise<{ error?: ApiErrorBody; result?: TExpected }> {
    try {
      const json: unknown = await response.clone().json();
      return (typeof json === 'object' && json !== null ? json : {}) as {
        error?: ApiErrorBody;
        result?: TExpected;
      };
    } catch {
      return {};
    }
  }

  private composeHttpErrorDetail<T>(status: number, payload: { error?: ApiErrorBody; result?: T }): string {
    if (payload.error?.error_detail) return payload.error.error_detail;
    if (payload.error?.error_string) return payload.error.error_string;
    return `Non-success HTTP status ${status} returned by API endpoint.`;
  }

  private isRetriableHttpStatus(status: number): boolean {
    return status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
  }

  private shouldRetryNetworkError(error: unknown, attempt: number): boolean {
    return attempt < this.maxRetries && !(error instanceof YandexDirectApiError);
  }

  private async delayBeforeRetry(): Promise<void> {
    if (this.retryDelayMs <= 0) return;
    await new Promise((resolve) => setTimeout(resolve, this.retryDelayMs));
  }

  private parseUnits(header: string | null): UnitsInfo | undefined {
    if (!header) return undefined;
    const parts = header.split('/').map(Number);
    if (parts.length !== 3) return undefined;
    if (!parts.every((value) => Number.isFinite(value))) return undefined;
    return {
      spent: parts[0]!,
      remaining: parts[1]!,
      dailyLimit: parts[2]!,
    };
  }

  private mergeRequestHeaders(requestHeaders?: Record<string, string>): Record<string, string> {
    if (!requestHeaders) return this.headers;
    const merged: Record<string, string> = { ...this.headers };
    for (const [name, value] of Object.entries(requestHeaders)) {
      const lower = name.toLowerCase();
      if (RESERVED_REQUEST_HEADER_NAMES.has(lower)) continue;
      merged[name] = value;
    }
    return merged;
  }

  private parseOptionalNumber(value: string | null): number | undefined {
    if (!value) return undefined;
    const n = Number(value);
    return Number.isFinite(n) ? n : undefined;
  }

  private async readBodyAsDetail(response: Response): Promise<string> {
    try {
      const text = await response.text();
      const trimmed = text.trim();
      return trimmed.length > 0 ? trimmed.slice(0, 8_192) : `Non-success HTTP status ${response.status} returned by API endpoint.`;
    } catch {
      return `Non-success HTTP status ${response.status} returned by API endpoint.`;
    }
  }
}
