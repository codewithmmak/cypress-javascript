# Agent And Steering Guide

## Objective

Keep AI-generated changes reliable, testable, and aligned with framework standards.

## Guardrails

- Prefer small, focused changes.
- Do not weaken lint, formatting, or test gates.
- Avoid brittle selectors and hard waits. Never use `cy.wait(<ms>)`.
- Keep page objects interaction-focused and reusable. Assertions belong in specs.
- Use Cypress idioms: chain commands, do not `await` `cy.*`, do not assign command return values.
- Log in with `cy.login()` (cached with `cy.session`). Do not log in through the UI in every test.
- Never commit credentials, `.env`, or reports (`reports/`, screenshots, videos).

## Required Checks Before Merge

1. `bun run format:check`
2. `bun run lint`
3. `bun run test:smoke` (the full suite runs nightly; see `docs/ci-cd.md`)

## Repository Conventions

- Specs: `cypress/e2e/**/*.cy.js`. Support code: `cypress/support/`. Page objects: `cypress/pages/`.
- Tags: `@smoke`, `@integration`, `@prod`. Constants live in `cypress/support/tags.js`. Every test needs at least one tag.
- Environments: `config/environments/<env>.json` (base URL and read-only flag). Select one with `TEST_ENV`.
- Test data: static application data in `cypress/fixtures/`. Credentials come only from environment variables.
- Cypress 16 APIs: read non-sensitive config with `Cypress.expose()`, and sensitive values with `cy.env()`. `Cypress.env()` was removed.
- Reports: written under `reports/` (Mochawesome HTML and JSON, screenshots).

## Production Rule

Only `@prod` tests may run against production. They must be read-only: no records created, changed, or
deleted, and no failed logins that could lock an account. `cypress.config.js` forces `grepTags=@prod` when
`readOnly` is true, after CLI overrides are merged. See `docs/guardrails.md`.

## Documentation Rule

If scripts, execution behavior, environments, tags, or quality gates change, update `README.md` and the relevant file in
`docs/` in the same PR.
