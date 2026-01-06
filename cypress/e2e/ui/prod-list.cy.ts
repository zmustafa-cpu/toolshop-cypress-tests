import { productListPage } from "../pages/ProductListPage";

describe("US1 – View Product List", () => {
  it("navigates to product details when a product is clicked on product list page - positive", () => {
    productListPage.visit();
    productListPage.openFirstProduct();
    cy.location("pathname").should("include", "/product/");
  });

  it("does not render an empty product list - negative", () => {
    productListPage.visit();
    productListPage.assertProductsExist();
  });
});
