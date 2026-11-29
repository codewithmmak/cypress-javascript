// Test tags. Apply with the `tags` option, for example:
//   it("Verify ...", { tags: [TAGS.SMOKE, TAGS.PROD] }, () => { ... });
// Filter with: cypress run --expose grepTags="@smoke". See docs/tagging.md.
export const TAGS = Object.freeze({
  /** Fast checks of core pages. Runs on every pull request. */
  SMOKE: "@smoke",
  /** Multi-step flows across pages. Runs nightly. */
  INTEGRATION: "@integration",
  /** Read-only checks that are safe to run against production. */
  PROD: "@prod",
});
