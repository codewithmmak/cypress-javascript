import { BasePage } from "./BasePage";
import testData from "../fixtures/orangehrm.json";

const { routes } = testData;

export class AdminUsersPage extends BasePage {
  open() {
    this.goto(routes.adminUsers);
  }

  // The app does not label these fields with accessible names, so the username input is
  // located through its form group label.
  usernameInput() {
    return cy
      .contains(".oxd-input-group label", "Username")
      .parents(".oxd-input-group")
      .find("input");
  }

  searchButton() {
    return cy.contains("button", /^\s*Search\s*$/);
  }

  resultRows() {
    return cy.get(".oxd-table-body .oxd-table-row");
  }

  // Singular at one result ("(1) Record Found"), plural otherwise.
  recordsCount() {
    return cy.contains(/\(\d+\) Records? Found/);
  }

  noRecords() {
    return cy.contains("No Records Found");
  }

  /** @param {string} username */
  searchByUsername(username) {
    this.usernameInput().type(username);
    this.searchButton().click();
  }
}
