import { productListPage } from "../pages/ProductListPage";

describe("US10 – Category Filtering and Reset", () => {
  const category = "Hand Tools"; // use a REAL category label from the UI

  it("persists selected category after refresh (positive requirement)", () => {
    productListPage.visit();

    productListPage.selectCategory("Hand Tools");
    productListPage.assertCategorySelected("Hand Tools");

    cy.location("search").as("searchBefore");

    cy.reload();

    // Evidence first (will still run even if the next assert fails)
    cy.get<string>("@searchBefore").then((before) => {
      cy.location("search").then((after) => {
        // this stays empty, it supports the bug report but doesn't force a failure by itself
        cy.log(`search before: ${before}`);
        cy.log(`search after: ${after}`);
      });
    });

    // This failing = real bug (state not persisted)
    productListPage.assertCategorySelected("Hand Tools");
  });

  it("clearing filters restores full list (positive requirement)", () => {
    productListPage.visit();
    productListPage.getVisibleProductCount().as("fullCount");

    productListPage.selectCategory("Hand Tools");
    productListPage.assertCategorySelected("Hand Tools");

    // clear by unchecking
    productListPage.clearCategory("Hand Tools");
    productListPage.assertCategoryNotSelected("Hand Tools");

    cy.get<number>("@fullCount").then((before) => {
      productListPage.getVisibleProductCount().then((after) => {
        expect(after).to.eq(before);
      });
    });
  });

  it("filtered results match the API products for the selected category (edge)", () => {
    productListPage.visit();

    cy.intercept("GET", "**/products?**").as("getProducts");

    productListPage.selectCategory(category);

    cy.wait("@getProducts").then(({ response }) => {
      expect(response?.statusCode).to.eq(200);

      const body: any = response?.body;
      const products = body?.data ?? body ?? [];

      const apiNames = new Set(
        products.map((p: any) => String(p?.name ?? "").trim()).filter(Boolean)
      );

      // UI should display only products returned by API
      productListPage.getVisibleProductNames().then((uiNames) => {
        expect(uiNames.length, "UI product count").to.be.greaterThan(0);

        uiNames.forEach((name) => {
          expect(
            apiNames.has(name),
            `UI product "${name}" should exist in API response`
          ).to.eq(true);
        });
      });
    });
  });
});
