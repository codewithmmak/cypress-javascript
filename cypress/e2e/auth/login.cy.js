import { TAGS } from "../../support/tags";
import { LoginPage } from "../../pages/LoginPage";
import testData from "../../fixtures/orangehrm.json";

// Runs logged out: no cy.login(), so every test starts from an empty session.
describe("Login page", () => {
  const loginPage = new LoginPage();

  beforeEach(() => {
    loginPage.open();
  });

  it("Verify page identity, heading, and logo", { tags: [TAGS.SMOKE, TAGS.PROD] }, () => {
    cy.title().should("eq", testData.login.title);
    loginPage.heading(testData.login.heading).should("be.visible");
    testData.login.logoAlts.forEach((alt) => {
      cy.get(`img[alt="${alt}"]`).should("exist");
    });
  });

  it(
    "Verify username and password fields are editable and password is masked",
    { tags: [TAGS.SMOKE, TAGS.PROD] },
    () => {
      loginPage.usernameInput().should("be.visible");
      loginPage.passwordInput().should("be.visible");

      // Username accepts text
      loginPage.usernameInput().type("sample.user").should("have.value", "sample.user");

      // Password is masked
      loginPage.passwordInput().should("have.attr", "type", "password");
      loginPage.passwordInput().type("sample-secret").should("have.value", "sample-secret");
    }
  );

  it(
    "Verify empty submission shows required-field messages and stays on login",
    { tags: [TAGS.INTEGRATION, TAGS.PROD] },
    () => {
      // Both empty fields show Required
      loginPage.loginButton().click();
      loginPage
        .fieldErrors()
        .filter(`:contains("${testData.login.messages.required}")`)
        .should("have.length", 2);
      cy.location("pathname").should("eq", testData.routes.login);

      // Only the empty field shows Required
      loginPage.usernameInput().type("sample.user");
      loginPage.loginButton().click();
      loginPage
        .fieldErrors()
        .filter(`:contains("${testData.login.messages.required}")`)
        .should("have.length", 1);
    }
  );

  // Failed logins can lock accounts, so this test is not allowed in production.
  it(
    "Verify invalid credentials show an alert and do not log in",
    { tags: [TAGS.INTEGRATION] },
    () => {
      loginPage.login(
        testData.login.invalidCredentials.username,
        testData.login.invalidCredentials.password
      );

      loginPage.alert().should("contain.text", testData.login.messages.invalid);
      cy.location("pathname").should("eq", testData.routes.login);
    }
  );

  it(
    "Verify Forgot your password link opens the reset page",
    { tags: [TAGS.INTEGRATION, TAGS.PROD] },
    () => {
      loginPage.openForgotPassword();

      cy.location("pathname").should("eq", testData.routes.passwordReset);
      loginPage.heading(testData.passwordReset.heading).should("be.visible");

      // Navigating back shows the login form again
      cy.go("back");
      loginPage.usernameInput().should("be.visible");
      loginPage.fieldErrors().should("have.length", 0);
    }
  );
});
