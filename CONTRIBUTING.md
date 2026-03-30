# Contributing

## Examples

The `examples/*/` folders are small Bun scripts with local `package.json` files. They depend on the workspace SDK via `"yandex-direct-api-sdk": "file:../.."`. After `bun run build` at the repo root, run `bun install` inside an example directory, set env vars as in that example’s `README.md`, and `bun start`.

## Local checks (same as CI)

```bash
bun install --frozen-lockfile
bun run typecheck
bun test
bun run build
```

## Updating `api-docs` (Reports field mappings)

When you refresh the vendored Yandex documentation under `api-docs/` (especially `dev/direct/doc/en/fields-list.md`):

1. Regenerate strict report field unions:
   ```bash
   bun run generate:report-fields
   ```
2. Commit `src/types/reports-field-mappings.generated.ts` together with the doc changes.
3. Run `bun run typecheck && bun test && bun run build` before pushing.

If `typecheck` fails after regeneration, fix the generator in `scripts/generate-reports-field-mappings.ts` or adjust hand-written types in `src/types/reports.ts` — do not edit the `.generated.ts` file by hand.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on pushes and pull requests to `main` / `master`. You can also trigger **CI** manually via the Actions tab (**workflow_dispatch**).

## Type depth (campaigns / ads / keywords)

Request/response models for `get` / `update` are large. Prefer incremental PRs:

- Tighten `FieldNames` / nested field unions against the official reference.
- Add focused tests or type tests where regressions are likely.

SOAP/XML Live API, billing-only hosts, and non-`json/v5` paths are out of scope unless explicitly requested.
