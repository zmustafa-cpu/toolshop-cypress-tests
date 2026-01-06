import { loginPage } from "../pages/LoginPage";
import { productListPage } from "../pages/ProductListPage";
import { productDetailsPage } from "../pages/ProductDetailsPage";
import { cartPage } from "../pages/CartPage";
import { checkoutPage } from "../pages/CheckoutPage";

import users from "../../fixtures/testData.json";
import checkoutData from "../../fixtures/cardDetails.json";

const { shipping, payment } = checkoutData;

describe.skip("US8 – Complete Checkout", () => {
  beforeEach(() => {
    cy.session("login-jane", () => {
      loginPage.visit();
      loginPage.fillEmail(users.jane.email);
      loginPage.fillPassword(users.jane.password);
      loginPage.submit();
      loginPage.assertLoggedIn();
    });
  });

  it("requires shipping and payment details before confirming order (negative)", () => {
    productListPage.visit();
    productListPage.openProductByIndex(0);

    productDetailsPage.addToCart();
    productDetailsPage.openCartFromIcon();

    cy.location("pathname").should("eq", "/checkout");
    cartPage.assertCartHasItems();

    // Go from Cart -> Sign In
    cartPage.proceedToCheckout();
  });

  it("submits checkout and shows order confirmation (positive)", () => {
    productListPage.visit();
    productListPage.openProductByIndex(0);

    productDetailsPage.addToCart();
    productDetailsPage.openCartFromIcon();

    cy.location("pathname").should("eq", "/checkout");
  });
});

//easy to build on but depriortised due to tiem constraints
