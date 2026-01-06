import { productListPage } from "../pages/ProductListPage";
import { productDetailsPage } from "../pages/ProductDetailsPage";
import { cartPage } from "../pages/CartPage";
import { loginPage } from "../pages/LoginPage";
import users from "../../fixtures/testData.json";
import { checkoutPage } from "../pages/CheckoutPage";

describe("US6 – Add Product to Cart", () => {
  beforeEach(() => {
    cy.session("login", () => {
      loginPage.visit();
      loginPage.fillEmail(users.jane.email);
      loginPage.fillPassword(users.jane.password);
      loginPage.submit();
      loginPage.assertLoggedIn();
    });
  });

  it("adds item to cart and shows it in cart summary (positive)", () => {
    productListPage.visit();
    productListPage.openProductByIndex(0);

    productDetailsPage.addToCart();
    productDetailsPage.assertCartCountIncreased();

    productDetailsPage.openCartFromIcon();

    cy.location("pathname").should("eq", "/checkout");
    cartPage.assertCartHasItems();
  });

  it("cannot checkout withe empty basket", () => {
    cy.visit("/checkout");
    checkoutPage.assertCheckoutTableIsNotVisible();
  });
});
