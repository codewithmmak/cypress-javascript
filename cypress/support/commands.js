// Custom commands. Keep them small; page interactions live in cypress/pages/.
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";

/**
 * Sign in once per spec run and reuse the session. Cypress equivalent of the Playwright
 * `storageState` pattern used in playwright-javascript (tests/auth/auth.setup.js).
 * Credentials come from E2E_USERNAME and E2E_PASSWORD only.
 */
Cypress.Commands.add("login", () => {
  // Sensitive values are read with cy.env(), since Cypress 16 removed Cypress.env().
  cy.env(["E2E_USERNAME", "E2E_PASSWORD"]).then(
    ({ E2E_USERNAME: username, E2E_PASSWORD: password }) => {
      if (!username || !password) {
        throw new Error(
          "Set E2E_USERNAME and E2E_PASSWORD (see .env.example). They are never read from files in the repo."
        );
      }

      cy.session(
        `user:${username}`,
        () => {
          const loginPage = new LoginPage();
          loginPage.open();
          loginPage.login(username, password);
          new DashboardPage().breadcrumb().should("be.visible");
        },
        {
          // Re-run the setup if the saved session no longer reaches the dashboard.
          validate() {
            new DashboardPage().open();
            new DashboardPage().breadcrumb().should("be.visible");
          },
        }
      );
    }
  );
});
