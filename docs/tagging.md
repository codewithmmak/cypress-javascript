# Tagging

| Tag            | Meaning                                                     | Runs in               |
| -------------- | ----------------------------------------------------------- | --------------------- |
| `@smoke`       | Fast checks of core pages                                   | every PR, nightly     |
| `@integration` | Multi-step flows across pages; may write or fail on purpose | nightly (QA, staging) |
| `@prod`        | Read-only checks safe for production                        | prod smoke, every env |

Apply tags with the `tags` option:

```js
it("Verify dashboard title and breadcrumb", { tags: [TAGS.SMOKE, TAGS.PROD] }, () => {
  // ...
});
```

Rules:

- Every test has at least one tag.
- A `@prod` test must be read-only and must not risk locking an account.
- Import `TAGS` from `cypress/support/tags.js`. Do not hard-code strings.

Filter from the command line:

```bash
bun run test:smoke                                   # --expose grepTags=@smoke
bun run test:integration
bun run test:prod
bunx cypress run --expose "grepTags=@smoke+@prod"    # both tags (AND)
```

In `production` (read-only), only `@prod` tests run, regardless of CLI overrides. See `docs/guardrails.md`.
