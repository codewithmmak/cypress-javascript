import { BasePage } from "./BasePage";
import testData from "../fixtures/orangehrm.json";

const { routes } = testData;

export class LoginPage extends BasePage {
  open() {
    this.goto(routes.login);
  }

  usernameInput() {
    return cy.get('input[placeholder="Username"]');
  }

  passwordInput() {
    return cy.get('input[placeholder="Password"]');
  }

  loginButton() {
    return cy.contains("button", "Login");
  }

  forgotPasswordLink() {
    return cy.contains("Forgot your password?");
  }

  alert() {
    return cy.get('[role="alert"]');
  }

  // The app renders field errors with a class-based element; no role or label exposes them.
  fieldErrors() {
    return cy.get(".oxd-input-field-error-message");
  }

  /**
   * @param {string} username
   * @param {string} password
   */
  login(username, password) {
    this.usernameInput().type(username);
    this.passwordInput().type(password);
    this.loginButton().click();
  }

  openForgotPassword() {
    this.forgotPasswordLink().click();
  }
}
