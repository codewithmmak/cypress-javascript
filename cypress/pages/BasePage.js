/**
 * Shared helpers for all page objects. Page objects expose locators and actions only.
 * They return Cypress chainables and never assert: assertions belong in specs.
 */
export class BasePage {
  /**
   * Visit an application route. The base URL comes from the active environment (baseUrl).
   * @param {string} route
   */
  goto(route) {
    cy.visit(route);
  }

  /**
   * @param {string} name
   */
  heading(name) {
    return cy.contains("h1, h2, h3, h4, h5, h6", name);
  }
}
