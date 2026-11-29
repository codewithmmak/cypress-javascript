# Code Quality Guardrails

## Overview

Quality is checked at three levels:

1. **Pre-commit** (Husky and lint-staged): ESLint and Prettier run on staged files.
2. **Lint** (ESLint flat config, `eslint.config.js`): Cypress rules, `no-only-tests`, and no `cy.wait(<ms>)`.
3. **Format** (Prettier, `.prettierrc.json`): one code style.

Pull requests run these checks in GitHub Actions (`.github/workflows/ci.yml`).

## Scripts

```bash
bun run lint            # ESLint over the whole repo
bun run lint:fix        # Auto-fix ESLint issues where possible
bun run format          # Format all JS, JSON, and Markdown with Prettier
bun run format:check    # Check formatting without changing files
bun run ci:verify       # format:check, lint, then the CI run
```

## Pre-commit hook

`.husky/pre-commit` runs `bunx lint-staged`. It is activated by the `prepare` script, which runs on `bun install`.
Bypass with `git commit --no-verify` only in exceptional cases.

## Read-only production guard

When `TEST_ENV=production`, `cypress.config.js` sets `grepTags=@prod` inside `setupNodeEvents`, after CLI
`--expose` values are merged. This means:

- `bun run test:prod` and `TEST_ENV=production bunx cypress run` run only `@prod` tests.
- `--expose grepTags=@integration` cannot widen the selection in production. This was checked against the live
  demo: the same six `@prod` tests ran.

## Known limits

- The guard relies on tags. A test with a wrong or missing `@prod` tag is filtered out, so it fails safe.
- Cypress 16 does not expose test tags to the browser, so the guard lives in Node, not in a `beforeEach`.
