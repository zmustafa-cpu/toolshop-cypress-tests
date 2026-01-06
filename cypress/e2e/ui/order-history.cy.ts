import { ordersPage } from "../pages/OrdersPage";
import { loginPage } from "../pages/LoginPage";
import users from "../../fixtures/testData.json";

describe.skip("US9 – View Order History", () => {
  it("shows past orders and opens order details (positive)", () => {
    loginPage.visit();
    loginPage.fillEmail(users.jane.email);
    loginPage.fillPassword(users.jane.password);
    loginPage.submit();

    ordersPage.visit();
    ordersPage.assertOrdersListVisible();
    ordersPage.openFirstOrder();
    ordersPage.assertOrderDetailsVisible();
  });

  it("redirects to login when visiting orders while logged out (negative)", () => {
    cy.clearCookies();
    cy.clearLocalStorage();

    ordersPage.visit();

    // don't hardcode exact path; assert we end up on some login/auth page
    cy.location("pathname").should("match", /\/auth\/login|\/login|\/auth/i);
  });
});

//easy to build on but depriortised due to tiem constraints
