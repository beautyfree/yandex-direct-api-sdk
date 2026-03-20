import type { UnitsInfo } from './http';

/** Thrown when the API returns a top-level error response */
export class YandexDirectApiError extends Error {
  readonly code: number;
  readonly detail: string;
  readonly requestId: string;
  readonly units?: UnitsInfo;

  constructor(
    message: string,
    code: number,
    detail: string,
    requestId: string,
    units?: UnitsInfo,
  ) {
    super(`Yandex Direct API Error ${code}: ${message}${detail ? ` (${detail})` : ''}`);
    this.name = 'YandexDirectApiError';
    this.code = code;
    this.detail = detail;
    this.requestId = requestId;
    this.units = units;
  }

  /** Whether this error is retriable (server errors, rate limits) */
  get isRetriable(): boolean {
    return (
      this.code === 52 ||
      this.code === 1000 ||
      this.code === 1001 ||
      this.code === 1002 ||
      this.code === 152 ||
      this.code === 506
    );
  }
}
