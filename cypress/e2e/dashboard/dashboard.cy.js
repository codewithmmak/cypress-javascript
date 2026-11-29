import { TAGS } from "../../support/tags";
import { DashboardPage } from "../../pages/DashboardPage";
import testData from "../../fixtures/orangehrm.json";

// Requires a signed-in session. cy.login() reuses it across tests.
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

  it("Verify main menu lists all modules", { tags: [TAGS.INTEGRATION, TAGS.PROD] }, () => {
    dashboardPage.menuItems().should(($items) => {
      const labels = [...$items].map((item) => item.textContent.trim());
      expect(labels).to.deep.equal(testData.dashboard.menuItems);
    });
  });
});
