![Cypress and JavaScript](./images/cypress-javascript.png?raw=true "Cypress and JavaScript")

# Cypress and JavaScript Test Automation Framework

A sample end-to-end framework built with Cypress 16 and JavaScript. It follows the same principles as
[playwright-javascript](https://github.com/codewithmmak/playwright-javascript): environment config, tagged suites,
a read-only production guard, page objects, quality gates, and CI. Cypress-specific mechanisms are used throughout.

## Features

- Environments selected with `TEST_ENV` (`dev`, `qa`, `staging`, `production`), see [docs/environments.md](docs/environments.md)
- Tags `@smoke`, `@integration`, `@prod`, see [docs/tagging.md](docs/tagging.md)
- Read-only production guard: only `@prod` tests run against production
- Login once per run with `cy.session` (`cy.login()`)
- ESLint, Prettier, Husky, and lint-staged
- Mochawesome HTML and JSON reports
- GitHub Actions workflows for PR, nightly, and production smoke runs

## Prerequisites

- [Bun](https://bun.sh) 1.1 or later
- Node.js 20 or later (Cypress requires it)
- Chrome or Firefox

## Setup

```bash
bun install            # installs dependencies and activates the Husky hook
cp .env.example .env   # then fill in E2E_USERNAME and E2E_PASSWORD
bunx cypress install   # downloads the Cypress binary if it is missing
```

## Running tests

| Command                    | What it runs                                                         |
| -------------------------- | -------------------------------------------------------------------- |
| `bun run test`             | Opens the Cypress Test Runner (interactive)                          |
| `bun run test:cli`         | All specs, headed, Chrome                                            |
| `bun run test:smoke`       | `@smoke` tests                                                       |
| `bun run test:integration` | `@integration` tests                                                 |
| `bun run test:prod`        | `@prod` tests (safe for production)                                  |
| `bun run test:nightly`     | `@smoke` and `@integration`                                          |
| `bun run test:qa`          | Any target: `test:dev`, `test:qa`, `test:staging`, `test:production` |

Run one spec:

```bash
bunx cypress run --spec "cypress/e2e/auth/login.cy.js"
```

Choose an environment for one run:

```bash
TEST_ENV=qa bun run test:smoke
```

## Reports

Reports are written under `reports/` (Mochawesome HTML and JSON, screenshots on failure). They are git-ignored.

## Quality checks

```bash
bun run format:check
bun run lint
bun run ci:verify      # format check, lint, then the CI run
```

## Documentation

- [AGENTS.md](AGENTS.md): guardrails for AI-assisted changes
- [docs/](docs/README.md): architecture, environments, tagging, writing tests, guardrails, CI/CD

## Run tests on LambdaTest

`lambdatest-config.json` and `lambdatest-cypress-cli` are kept from the original project. Set
`LAMBDATEST_USERNAME` and `LAMBDATEST_ACCESS_KEY` as environment variables, not in the file. Then run
`lambdatest-cypress run`. Note: the `specs` path in `lambdatest-config.json` still points at the legacy
`test/cypress` folder and needs updating before it is used.

## Troubleshooting

- **`running scripts is disabled` on Windows PowerShell**: run `Set-ExecutionPolicy RemoteSigned` as Administrator.
- **`Set E2E_USERNAME and E2E_PASSWORD`**: copy `.env.example` to `.env` and fill in the values.
- **`Cypress.env() was removed`**: use `Cypress.expose()` for non-sensitive values and `cy.env()` for secrets.

## References

- https://docs.cypress.io
- https://www.npmjs.com/package/@cypress/grep
