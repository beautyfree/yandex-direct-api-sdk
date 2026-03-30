/**
 * Agency token + Client-Login: list sub-clients (AgencyClients.get).
 *
 * Usage:
 *   export YANDEX_DIRECT_TOKEN="..."        # agency OAuth token
 *   export YANDEX_DIRECT_CLIENT_LOGIN="..." # advertiser login to act as
 *   bun start
 *
 * Optional:
 *   export YANDEX_DIRECT_SANDBOX=true
 */
import { YandexDirectClient } from 'yandex-direct-api-sdk';

const token = process.env.YANDEX_DIRECT_TOKEN;
const clientLogin = process.env.YANDEX_DIRECT_CLIENT_LOGIN;

if (!token || !clientLogin) {
  console.error('Set YANDEX_DIRECT_TOKEN and YANDEX_DIRECT_CLIENT_LOGIN');
  process.exit(1);
}

const client = new YandexDirectClient({
  token,
  language: 'en',
  clientLogin,
  sandbox: process.env.YANDEX_DIRECT_SANDBOX === 'true' || process.env.YANDEX_DIRECT_SANDBOX === '1',
});

const response = await client.agencyclients.get({
  SelectionCriteria: {},
  FieldNames: ['Login', 'CountryId', 'Currency'] as const,
});

console.log('requestId:', response.requestId);
console.log(JSON.stringify(response.result.Clients, null, 2));
