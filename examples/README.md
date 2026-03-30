# Examples

Small runnable snippets next to the SDK source. **Requires a local checkout** of this repo (the SDK is linked via `file:../../`).

## Prerequisite

From the repository root:

```bash
bun install
bun run build
```

## Run an example

```bash
cd examples/campaigns-basic
bun install
export YANDEX_DIRECT_TOKEN="your-oauth-token"
bun start
```

| Folder | What it shows |
|--------|----------------|
| [campaigns-basic](./campaigns-basic/) | `campaigns.get` with minimal `SelectionCriteria` |
| [reports-basic](./reports-basic/) | `reports.requestReport` (returns TSV or pending 201/202) |
| [agency-basic](./agency-basic/) | `clientLogin` + `agencyclients.get` |

Use `YANDEX_DIRECT_SANDBOX=true` where noted to hit the sandbox host.
