import { loginPage } from "../pages/LoginPage";
import { productListPage } from "../pages/ProductListPage";
import { productDetailsPage } from "../pages/ProductDetailsPage";
import users from "../../fixtures/testData.json";
import { cartPage } from "../pages/CartPage";

describe("US7 – Update Cart", () => {
  beforeEach(() => {
    cy.session(
      "login",
      () => {
        loginPage.visit();
        loginPage.fillEmail(users.jane.email);
        loginPage.fillPassword(users.jane.password);
        loginPage.submit();
        loginPage.assertLoggedIn();
      },
      {
        validate: () => {
          cy.request("/account").its("status").should("eq", 200);
        },
      }
    );
  });

  it("updates quantity and recalculates totals (positive)", () => {
    productListPage.visit();
    productListPage.openProductByIndex(0);

    productDetailsPage.addToCart();
    productDetailsPage.openCartFromIcon();

    cy.location("pathname").should("eq", "/checkout");
    cartPage.assertCartHasItems();

    // capture totals before (optional, but good)
    cartPage.getFirstRowLineTotal().as("lineTotalBefore");

    // update qty (wait for backend update so UI is stable)
    cy.intercept("PUT", "**/carts/**/quantity").as("updateQty");
    cartPage.updateQuantityForFirstItem(2);
    cy.wait("@updateQty");

    cartPage.assertFirstItemQuantityIs(2);

    // Line total should change
    cy.get<string>("@lineTotalBefore").then((before) => {
      cartPage.getFirstRowLineTotal().then((after) => {
        expect(after).not.to.eq(before);
      });
    });
  });

  it("does not allow quantity to be set to 0 (negative)", () => {
    productListPage.visit();
    productListPage.openProductByIndex(0);

    productDetailsPage.addToCart();
    productDetailsPage.openCartFromIcon();

    cy.location("pathname").should("eq", "/checkout");
    cartPage.assertCartHasItems();

    cartPage.updateQuantityForFirstItem(0);

    // show validation
    cartPage.assertFirstItemQuantityIsAtLeast(1);
  });
});
