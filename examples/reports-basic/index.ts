/**
 * Request a statistics report (TSV) or observe 201/202 pending responses.
 *
 * Usage:
 *   export YANDEX_DIRECT_TOKEN="..."
 *   export YANDEX_DIRECT_CAMPAIGN_ID=10002   # used in Filter IN list
 *   bun start
 *
 * Optional:
 *   export YANDEX_DIRECT_SANDBOX=true
 *   export YANDEX_DIRECT_CLIENT_LOGIN=...   # agency sub-client
 */
import { YandexDirectClient } from 'yandex-direct-api-sdk';

const token = process.env.YANDEX_DIRECT_TOKEN;
if (!token) {
  console.error('Set YANDEX_DIRECT_TOKEN');
  process.exit(1);
}

const campaignId = process.env.YANDEX_DIRECT_CAMPAIGN_ID ?? '';
if (!campaignId) {
  console.error('Set YANDEX_DIRECT_CAMPAIGN_ID (string id for Filter Values)');
  process.exit(1);
}

const client = new YandexDirectClient({
  token,
  language: 'en',
  sandbox: process.env.YANDEX_DIRECT_SANDBOX === 'true' || process.env.YANDEX_DIRECT_SANDBOX === '1',
  clientLogin: process.env.YANDEX_DIRECT_CLIENT_LOGIN,
});

const result = await client.reports.requestReport(
  {
    SelectionCriteria: {
      Filter: [{ Field: 'CampaignId', Operator: 'IN', Values: [campaignId] }],
    },
    FieldNames: ['Date', 'CampaignId', 'Clicks', 'Cost'] as const,
    ReportName: 'SDK examples/reports-basic',
    ReportType: 'CAMPAIGN_PERFORMANCE_REPORT',
    DateRangeType: 'LAST_7_DAYS',
    Format: 'TSV',
    IncludeVAT: 'YES',
  },
  { processingMode: 'auto', returnMoneyInMicros: false },
);

if ('status' in result) {
  console.log('Pending / queued:', result.status, 'requestId:', result.requestId, 'retryIn:', result.retryInSeconds);
} else {
  console.log('requestId (from transport) — see parsed report:');
  console.log('columns:', result.columns);
  console.log('rows:', result.rows.length);
  if (result.rows[0]) console.log('first row sample:', result.rows[0]);
}
