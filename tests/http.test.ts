import { describe, expect, test } from 'bun:test';
import { HttpTransport, type ApiRequest } from '../src/http';
import { YandexDirectApiError } from '../src/errors';

function makeResponse(body: unknown, init?: ResponseInit): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      RequestId: 'req-1',
      Units: '1/99/100',
    },
    ...init,
  });
}

describe('HttpTransport runtime behavior', () => {
  test('uses v5 JSON endpoint by default', async () => {
    let calledUrl = '';
    const fetchMock = (async (url: RequestInfo | URL) => {
      calledUrl = String(url);
      return makeResponse({ result: { ok: true } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock });
    await transport.request<{ ok: boolean }>('ads', { method: 'get' });

    expect(calledUrl).toBe('https://api.direct.yandex.com/json/v5/ads');
  });

  test('uses configured v501 JSON endpoint', async () => {
    let calledUrl = '';
    const fetchMock = (async (url: RequestInfo | URL) => {
      calledUrl = String(url);
      return makeResponse({ result: { ok: true } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({ token: 'token', fetch: fetchMock, apiVersion: 'v501' });
    await transport.request<{ ok: boolean }>('ads', { method: 'get' });

    expect(calledUrl).toBe('https://api.direct.yandex.com/json/v501/ads');
  });

  test('uses sandbox host with configured v501 endpoint', async () => {
    let calledUrl = '';
    const fetchMock = (async (url: RequestInfo | URL) => {
      calledUrl = String(url);
      return makeResponse({ result: { ok: true } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({
      token: 'token',
      fetch: fetchMock,
      sandbox: true,
      apiVersion: 'v501',
    });
    await transport.request<{ ok: boolean }>('reports', { method: 'get' });

    expect(calledUrl).toBe('https://api-sandbox.direct.yandex.com/json/v501/reports');
  });

  test('retries retriable API error and then succeeds', async () => {
    let calls = 0;
    const fetchMock = (async (..._args: Parameters<typeof globalThis.fetch>) => {
      calls += 1;
      if (calls === 1) {
        return makeResponse({
          error: {
            request_id: 'r-1',
            error_code: 1000,
            error_string: 'Temporary backend issue',
            error_detail: 'retry please',
          },
        });
      }
      return makeResponse({ result: { ok: true } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({
      token: 'token',
      fetch: fetchMock,
      maxRetries: 1,
      retryDelayMs: 0,
    });

    const result = await transport.request<{ ok: boolean }>('ads', { method: 'get' });
    expect(result.result.ok).toBe(true);
    expect(calls).toBe(2);
  });

  test('retries retriable HTTP status and then succeeds', async () => {
    let calls = 0;
    const fetchMock = (async (..._args: Parameters<typeof globalThis.fetch>) => {
      calls += 1;
      if (calls === 1) {
        return new Response('Service unavailable', {
          status: 503,
          headers: { RequestId: 'req-503' },
        });
      }
      return makeResponse({ result: { ok: true } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({
      token: 'token',
      fetch: fetchMock,
      maxRetries: 1,
      retryDelayMs: 0,
    });

    const result = await transport.request<{ ok: boolean }>('ads', { method: 'get' });
    expect(result.result.ok).toBe(true);
    expect(calls).toBe(2);
  });

  test('throws non-retriable API error without retry', async () => {
    let calls = 0;
    const fetchMock = (async (..._args: Parameters<typeof globalThis.fetch>) => {
      calls += 1;
      return makeResponse({
        error: {
          request_id: 'r-hard',
          error_code: 53,
          error_string: 'Validation error',
          error_detail: 'bad request',
        },
      });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({
      token: 'token',
      fetch: fetchMock,
      maxRetries: 3,
      retryDelayMs: 0,
    });

    await expect(transport.request('ads', { method: 'get' } as ApiRequest)).rejects.toBeInstanceOf(YandexDirectApiError);
    expect(calls).toBe(1);
  });

  test('sends Payment-Token, Accept-Encoding gzip, and extra headers', async () => {
    let capturedHeaders: HeadersInit | undefined;
    const fetchMock = (async (_url: RequestInfo | URL, init?: RequestInit) => {
      capturedHeaders = init?.headers;
      return makeResponse({ result: { ok: true } });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({
      token: 'tok',
      fetch: fetchMock,
      paymentToken: 'pay-1',
      acceptGzip: true,
      extraHeaders: { 'X-Custom': 'yes', Authorization: 'nope' },
    });

    await transport.request('ads', { method: 'get' });

    const headers = new Headers(capturedHeaders);
    expect(headers.get('Payment-Token')).toBe('pay-1');
    expect(headers.get('Accept-Encoding')).toBe('gzip');
    expect(headers.get('X-Custom')).toBe('yes');
    expect(headers.get('Authorization')).toBe('Bearer tok');
  });

  test('ignores malformed Units header', async () => {
    const fetchMock = (async (..._args: Parameters<typeof globalThis.fetch>) => {
      return new Response(JSON.stringify({ result: { ok: true } }), {
        status: 200,
        headers: {
          RequestId: 'req-malformed-units',
          Units: 'x/99/100',
          'Content-Type': 'application/json',
        },
      });
    }) as typeof globalThis.fetch;

    const transport = new HttpTransport({
      token: 'token',
      fetch: fetchMock,
    });

    const response = await transport.request<{ ok: boolean }>('ads', { method: 'get' });
    expect(response.result.ok).toBe(true);
    expect(response.units).toBeUndefined();
  });
});

