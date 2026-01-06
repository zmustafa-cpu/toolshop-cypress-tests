import { productListPage } from "../pages/ProductListPage";

describe("US4/US10 – Filter Products by Category", () => {
  it("filters products when selecting a category (positive)", () => {
    productListPage.visit();

    // Pick a leaf category that clearly changes results (e.g. "Screwdriver")
    productListPage.selectCategory("Screwdriver");

    // Assert filter is checked
    productListPage.assertCategorySelected("Screwdriver");

    // Wait for filtered results to load
    cy.intercept("GET", "**/products**").as("products");
    cy.wait("@products");

    // Assert list still has products
    productListPage.assertProductsExist();

    productListPage.assertAllVisibleProductNamesContain("screw");
  });

  it("persists selected category on refresh (US10)", () => {
    productListPage.visit();
    productListPage.selectCategory("Screwdriver");
    productListPage.assertCategorySelected("Screwdriver");

    cy.reload();

    // Requirement: should still be checked after refresh - this is bug , recorded in Bugs.md
    productListPage.assertCategorySelected("Screwdriver");
  });
});
