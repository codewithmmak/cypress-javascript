# CI/CD

| Workflow         | Trigger                           | Environment     | What runs                    |
| ---------------- | --------------------------------- | --------------- | ---------------------------- |
| `ci.yml`         | pull request and push to `master` | `dev`           | format check, lint, `@smoke` |
| `nightly.yml`    | daily at 02:00 UTC, or manual     | `qa`, `staging` | `@smoke` and `@integration`  |
| `prod-smoke.yml` | weekdays at 06:00 UTC, or manual  | `production`    | `@prod` only (read-only)     |

Required secrets, set per GitHub Environment: `E2E_USERNAME` and `E2E_PASSWORD`.

Each job runs `bun install --frozen-lockfile` and `bunx cypress install`, because Bun does not run dependency
postinstall scripts by default. Reports under `reports/` are uploaded as artifacts.
