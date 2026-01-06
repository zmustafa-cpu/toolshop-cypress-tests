import { productListPage } from "../pages/ProductListPage";

describe("US3 – Search for a Product", () => {
  it("shows matching results when searching by name (positive)", () => {
    productListPage.visit();

    cy.intercept("GET", "**/products/search**").as("search");
    productListPage.searchFor("screw");
    cy.wait("@search");

    productListPage.assertProductsExist();
    productListPage.assertAllVisibleProductNamesContain("screw");
  });

  it("shows no results when search has no matches (negative)", () => {
    productListPage.visit();
    productListPage.searchFor("cat");

    productListPage.assertNoResultsMessage();
  });
});
