# Environments

Select an environment with `TEST_ENV`. The default is `dev`.

| Name         | File                                  | Read-only |
| ------------ | ------------------------------------- | --------- |
| `dev`        | `config/environments/dev.json`        | no        |
| `qa`         | `config/environments/qa.json`         | no        |
| `staging`    | `config/environments/staging.json`    | no        |
| `production` | `config/environments/production.json` | **yes**   |

Each file has `name`, `description`, `baseUrl`, and `readOnly`. All four currently point at the public OrangeHRM
demo as placeholders until real URLs are provided.

Override the URL for one run with `BASE_URL`:

```bash
TEST_ENV=qa BASE_URL=https://example.test bun run test:smoke
```

Credentials come from `E2E_USERNAME` and `E2E_PASSWORD`. Set them in `.env` (copy `.env.example`) or in CI secrets.
