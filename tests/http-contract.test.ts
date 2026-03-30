import { describe, expect, test } from 'bun:test';
import { YandexDirectClient } from '../src/client';

/**
 * End-to-end transport contract: JSON POST to `/json/v5/{service}` with `{ method, params }`.
 */
describe('HTTP JSON contract (mock fetch)', () => {
  test('campaigns.get sends POST with method and params to campaigns endpoint', async () => {
    let capturedUrl = '';
    let capturedInit: RequestInit | undefined;

    const fetchMock = (async (url: RequestInfo | URL, init?: RequestInit) => {
      capturedUrl = String(url);
      capturedInit = init;
      return new Response(
        JSON.stringify({
          result: { Campaigns: [] },
        }),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8', RequestId: 'req-contract-1' },
        },
      );
    }) as typeof globalThis.fetch;

    const client = new YandexDirectClient({
      token: 'test-token',
      language: 'en',
      fetch: fetchMock,
    });

    const params = {
      SelectionCriteria: { Ids: [111] as [number, ...number[]] },
      FieldNames: ['Id', 'Name'] as const,
    };

    const res = await client.campaigns.get(params);

    expect(capturedUrl).toBe('https://api.direct.yandex.com/json/v5/campaigns');
    expect(capturedInit?.method).toBe('POST');
    const body = JSON.parse((capturedInit?.body as string) ?? '{}');
    expect(body).toEqual({
      method: 'get',
      params,
    });
    expect(res.requestId).toBe('req-contract-1');
    expect(res.result.Campaigns).toEqual([]);
  });

  test('respects sandbox host and apiVersion in URL', async () => {
    const urls: string[] = [];
    const fetchMock = (async (url: RequestInfo | URL) => {
      urls.push(String(url));
      return new Response(JSON.stringify({ result: { Ads: [] } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', RequestId: 'r2' },
      });
    }) as typeof globalThis.fetch;

    const client = new YandexDirectClient({
      token: 't',
      sandbox: true,
      apiVersion: 'v501',
      fetch: fetchMock,
    });

    await client.ads.get({
      SelectionCriteria: { Ids: [1] as [number, ...number[]] },
      FieldNames: ['Id'] as const,
    });

    expect(urls[0]).toBe('https://api-sandbox.direct.yandex.com/json/v501/ads');
  });
});
