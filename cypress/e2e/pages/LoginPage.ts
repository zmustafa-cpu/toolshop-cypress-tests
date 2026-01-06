export class LoginPage {
  emailInput = 'input[type="email"]';
  passwordInput = 'input[type="password"]';
  loginButton = 'input[data-test="login-submit"]';
  errorEmail = "#email-error";
  errorPassword = "#password-error";

  visit() {
    cy.visit("/auth/login", { failOnStatusCode: false });
  }

  fillEmail(email: string) {
    cy.get(this.emailInput, { timeout: 10000 })
      .filter(":visible")
      .first()
      .should("be.visible")
      .clear()
      .type(email);
  }

  fillPassword(password: string) {
    cy.get(this.passwordInput, { timeout: 10000 })
      .filter(":visible")
      .first()
      .should("be.visible")
      .clear({ force: true })
      .type(password);
  }

  submit() {
    cy.get(this.loginButton).click();
  }

  assertLoggedIn() {
    cy.location("pathname").should("include", "/account");
    cy.contains(/account/i).should("be.visible");
  }

  assertLoggedInDuringCheckout() {
    cy.location("pathname").should("include", "/checkout");
    cy.contains(/billing address|payment/i, { timeout: 10000 }).should(
      "be.visible"
    );
  }

  assertEmailRequired() {
    cy.get(this.errorEmail).should("contain", "Email is required");
  }

  assertPasswordRequired() {
    cy.get(this.errorPassword).should("contain", "Password is required");
  }
}

export const loginPage = new LoginPage();
