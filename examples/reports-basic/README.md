# reports-basic

Calls `client.reports.requestReport` for a small campaign performance report.

```bash
# from repo root: bun run build
cd examples/reports-basic
bun install
export YANDEX_DIRECT_TOKEN="..."
export YANDEX_DIRECT_CAMPAIGN_ID=10002
export YANDEX_DIRECT_SANDBOX=true
bun start
```

For automatic polling until TSV is ready, use `getReport` instead of `requestReport` (see main SDK README).
