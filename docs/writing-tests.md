# Writing Tests

## Pattern

1. Add locators and actions to a page object in `cypress/pages/`. Return Cypress chainables. Do not assert.
2. Write the spec in `cypress/e2e/<area>/<name>.cy.js`. Assert with `.should()`.
3. Tag it (see `docs/tagging.md`). Keep the test read-only if it could run in production.
4. Run `bun run format` and `bun run lint:fix`, then `bun run test:smoke`.

## Example

```js
import { TAGS } from "../../support/tags";
import { DashboardPage } from "../../pages/DashboardPage";
import testData from "../../fixtures/orangehrm.json";

describe("Dashboard", () => {
  const dashboardPage = new DashboardPage();

  beforeEach(() => {
    cy.login();
    dashboardPage.open();
  });

  it("Verify dashboard title and breadcrumb", { tags: [TAGS.SMOKE, TAGS.PROD] }, () => {
    cy.title().should("eq", testData.dashboard.title);
    dashboardPage.breadcrumb().should("have.text", testData.dashboard.breadcrumb);
  });
});
```

## Rules

- Use `.should()` to wait. Cypress retries assertions up to the default timeout.
- Wait on network with `cy.intercept(...).as(alias)` and `cy.wait("@alias")`, not on a number of milliseconds.
- Do not use `cy.wait(<ms>)`. ESLint rejects it.
- Do not store command results in variables (`const x = cy.get(...)`). ESLint rejects assignments of return values.
- Prefer stable selectors: `placeholder`, `role`, `alt`, `data-*`. Use a class selector only with a comment
  explaining why.
- Use `cy.login()` for authenticated tests. Do not repeat the UI login.
