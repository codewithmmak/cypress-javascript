import { BasePage } from "./BasePage";
import testData from "../fixtures/orangehrm.json";

const { routes } = testData;

export class DashboardPage extends BasePage {
  open() {
    this.goto(routes.dashboard);
  }

  breadcrumb() {
    return cy.get(".oxd-topbar-header-breadcrumb");
  }

  menuItems() {
    return cy.get(".oxd-main-menu-item");
  }

  /** @param {string} name Main menu entry, for example "Admin". */
  openModule(name) {
    cy.get(".oxd-main-menu")
      .contains("a", new RegExp(`^\\s*${name}\\s*$`))
      .click();
  }
}
