/**
 * Minimal example: fetch campaign rows by id.
 *
 * Usage (from this folder):
 *   export YANDEX_DIRECT_TOKEN="..."
 *   bun start
 *
 * Optional:
 *   export YANDEX_DIRECT_SANDBOX=true
 *   export YANDEX_DIRECT_CAMPAIGN_ID=123456789
 */
import { YandexDirectClient } from 'yandex-direct-api-sdk';

const token = process.env.YANDEX_DIRECT_TOKEN;
if (!token) {
  console.error('Set YANDEX_DIRECT_TOKEN');
  process.exit(1);
}

const campaignId = Number(process.env.YANDEX_DIRECT_CAMPAIGN_ID ?? '0');
if (!Number.isFinite(campaignId) || campaignId <= 0) {
  console.error('Set YANDEX_DIRECT_CAMPAIGN_ID to a positive campaign id');
  process.exit(1);
}

const client = new YandexDirectClient({
  token,
  language: 'en',
  sandbox: process.env.YANDEX_DIRECT_SANDBOX === 'true' || process.env.YANDEX_DIRECT_SANDBOX === '1',
});

const response = await client.campaigns.get({
  SelectionCriteria: { Ids: [campaignId] },
  FieldNames: ['Id', 'Name', 'State', 'Status'],
});

console.log('requestId:', response.requestId);
console.log('units:', response.units);
console.log(JSON.stringify(response.result.Campaigns, null, 2));
