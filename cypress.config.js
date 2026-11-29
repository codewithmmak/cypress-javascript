// @ts-check
const { defineConfig } = require("cypress");
const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin");
const { loadEnvironment } = require("./config/load-environment");

// Throws a clear error early if TEST_ENV is unknown or the environment file is invalid.
const env = loadEnvironment();
const isCI = Boolean(process.env.CI);

module.exports = defineConfig({
  video: false,
  screenshotOnRunFailure: true,
  screenshotsFolder: "reports/cypress/screenshots",
  videosFolder: "reports/cypress/videos",
  fixturesFolder: "cypress/fixtures",

  // Retries absorb flaky network noise on CI only. Local runs fail fast.
  retries: { runMode: isCI ? 2 : 0, openMode: 0 },

  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "reports/mochawesome",
    overwrite: false,
    html: true,
    json: true,
  },

  // Non-sensitive values readable in specs with Cypress.expose(). Cypress 16 removed Cypress.env().
  expose: {
    environment: env.name,
    readOnly: env.readOnly,
  },

  e2e: {
    baseUrl: env.baseUrl,
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    // Sensitive values, read with cy.env(). Come only from environment variables
    // (.env locally, CI secrets in CI). Never committed.
    env: {
      E2E_USERNAME: process.env.E2E_USERNAME,
      E2E_PASSWORD: process.env.E2E_PASSWORD,
    },
    setupNodeEvents(on, config) {
      // Production is read-only: only @prod tests may run. This is set here, after CLI
      // --expose values are merged, so `--expose grepTags=...` cannot widen the selection.
      // Tests not tagged @prod are filtered out before they start. See docs/guardrails.md.
      if (env.readOnly) {
        config.expose = { ...config.expose, grepTags: "@prod" };
      }
      cypressGrepPlugin(config);
      return config;
    },
  },
});
