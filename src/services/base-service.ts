import type { HttpTransport, ApiResponse } from '../http';

export abstract class BaseService {
  protected readonly http: HttpTransport;
  protected abstract readonly serviceName: string;

  constructor(http: HttpTransport) {
    this.http = http;
  }

  protected call<TResult>(method: string, params?: object): Promise<ApiResponse<TResult>> {
    return this.http.request<TResult>(this.serviceName, { method, params });
  }
}
