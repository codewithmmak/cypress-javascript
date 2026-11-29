// Global support file. Loaded before every spec. See docs/architecture.md.
import { register as registerCypressGrep } from "@cypress/grep";
import "./commands";

// Tag and title filtering (--expose grepTags=...). Must run before any spec is loaded.
// The production (read-only) restriction to @prod is enforced in cypress.config.js, because
// Cypress 16 does not expose a test's tags to the browser at runtime.
registerCypressGrep();
