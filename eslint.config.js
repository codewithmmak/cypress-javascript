const js = require("@eslint/js");
const prettier = require("eslint-config-prettier");
const cypress = require("eslint-plugin-cypress");
const noOnlyTests = require("eslint-plugin-no-only-tests");

module.exports = [
  {
    ignores: [
      "node_modules/",
      "reports/",
      "dist/",
      "build/",
      "cypress/videos/",
      "cypress/screenshots/",
    ],
  },
  js.configs.recommended,
  prettier,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        console: "readonly",
        process: "readonly",
        Buffer: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        module: "writable",
        exports: "writable",
        require: "readonly",
        URL: "readonly",
      },
    },
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "no-var": "error",
      "prefer-const": "error",
      "prefer-arrow-callback": "warn",
      eqeqeq: ["error", "always"],
      "no-empty-function": "warn",
      "no-duplicate-imports": "error",
    },
  },
  // Cypress specs and support code run in the browser bundle, so they use ES modules.
  {
    files: ["cypress/**/*.js"],
    plugins: {
      cypress: cypress,
      "no-only-tests": noOnlyTests,
    },
    languageOptions: {
      sourceType: "module",
      globals: cypress.configs.globals.languageOptions.globals,
    },
    rules: {
      ...cypress.configs.recommended.rules,
      "no-only-tests/no-only-tests": "error",
      // Hard waits are banned: Cypress retries assertions, and network waits use cy.intercept.
      "cypress/no-unnecessary-waiting": "error",
      "cypress/no-assigning-return-values": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.object.name='cy'][callee.property.name='wait'][arguments.0.type='Literal']",
          message:
            "Do not use cy.wait(<ms>). Wait on an intercepted request alias or an assertion.",
        },
      ],
    },
  },
];
