import { TAGS } from "../../support/tags";
import { DashboardPage } from "../../pages/DashboardPage";
import { AdminUsersPage } from "../../pages/AdminUsersPage";
import testData from "../../fixtures/orangehrm.json";

// Reads user records, so these tests are not allowed in production.
describe("Admin: system users", () => {
  const dashboardPage = new DashboardPage();
  const adminUsersPage = new AdminUsersPage();

  beforeEach(() => {
    cy.login();
  });

  it(
    "Verify signed-in user can open Admin and find a system user",
    { tags: [TAGS.INTEGRATION] },
    () => {
      dashboardPage.open();
      dashboardPage.openModule("Admin");

      cy.location("pathname").should("eq", testData.routes.adminUsers);
      adminUsersPage.heading(testData.adminUsers.heading).should("be.visible");

      adminUsersPage.searchByUsername(testData.adminUsers.searchUsername);

      adminUsersPage.recordsCount().should("be.visible");
      adminUsersPage
        .resultRows()
        .first()
        .should("contain.text", testData.adminUsers.searchUsername);
    }
  );

  it(
    "Verify searching for an unknown username shows no records",
    { tags: [TAGS.INTEGRATION] },
    () => {
      dashboardPage.open();
      dashboardPage.openModule("Admin");
      adminUsersPage.searchByUsername(testData.adminUsers.unknownUsername);

      adminUsersPage.noRecords().should("be.visible");
      adminUsersPage.resultRows().should("have.length", 0);
    }
  );
});
