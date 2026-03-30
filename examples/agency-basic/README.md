# agency-basic

Uses `Client-Login` and `agencyclients.get` (typical agency setup).

```bash
# from repo root: bun run build
cd examples/agency-basic
bun install
export YANDEX_DIRECT_TOKEN="..."
export YANDEX_DIRECT_CLIENT_LOGIN="advertiser-login"
export YANDEX_DIRECT_SANDBOX=true
bun start
```
