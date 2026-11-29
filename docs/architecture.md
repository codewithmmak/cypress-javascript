# Architecture

## Layout

```
cypress.config.js            Cypress config: env selection, reporter, grep plugin, read-only guard
config/
  load-environment.js        Node-only loader for config/environments/<env>.json (TEST_ENV, BASE_URL)
  environments/*.json        dev | qa | staging | production
cypress/
  e2e/                       Specs (*.cy.js), grouped by feature
  pages/                     Page objects: locators and actions, no assertions
  fixtures/                  Static application data (routes, expected text), test-data files
  support/
    e2e.js                   Global support: registers @cypress/grep
    commands.js              Custom commands, including cy.login()
    tags.js                  Tag constants
```

## Key Decisions

- **Environment selection** happens once in `cypress.config.js`, from `TEST_ENV`. The base URL goes to
  `e2e.baseUrl`, so specs use relative routes with `cy.visit`.
- **Login** runs once per spec run through `cy.session`, which caches cookies and storage. This is the
  Cypress equivalent of the saved `storageState` used in playwright-javascript.
- **Tag filtering** uses `@cypress/grep`. Tags go in the `tags` option of `it` and `describe`.
- **Production guard** is enforced in Node (`setupNodeEvents`), not in the browser. Cypress 16 does not expose a
  test's tags to the browser at runtime, so a browser-side check cannot see them.
- **Secrets** are read with `cy.env()`. Non-sensitive values are read with `Cypress.expose()`.
- **Dependencies** are managed with Bun (`bun.lock`).
