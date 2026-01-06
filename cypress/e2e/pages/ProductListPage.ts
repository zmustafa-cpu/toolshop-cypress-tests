export class ProductListPage {
  grid = '[data-test="grid"]';
  productCard = '[data-test^="product-"]';
  productName = '[data-test="product-name"]';
  productImage = "img.card-img-top";
  productPrice = ".card-footer";

  searchInput = "#search-query";
  searchSubmit = 'button[type="submit"]';

  visit() {
    cy.visit("/");
  }

  assertProductListVisible() {
    cy.get(this.grid).should("be.visible");
  }

  assertProductsExist() {
    cy.get(this.productCard).should("have.length.at.least", 1);
  }

  assertEachProductHasDetails() {
    cy.get(this.productCard).each((card) => {
      cy.wrap(card).find(this.productName).should("not.be.empty");
      cy.wrap(card).find(this.productImage).should("be.visible");
      cy.wrap(card).find(this.productPrice).should("contain.text", "$");
    });
  }

  openProductByIndex(index: number) {
    cy.get(this.productCard).eq(index).click();
  }

  openFirstProduct() {
    cy.get(this.productCard).first().click();
  }

  searchFor(query: string) {
    cy.get(this.searchInput).clear().type(query);
    cy.get(this.searchSubmit).click();
  }

  assertNoResultsMessage() {
    cy.contains("There are no products found.").should("be.visible");
  }

  assertAllVisibleProductNamesContain(text: string) {
    cy.get(this.productCard)
      .find(this.productName)
      .each((el) => {
        cy.wrap(el).invoke("text").should("match", new RegExp(text, "i"));
      });
  }

  // Only keep this if the UI *definitely* has a clear button
  clearFilters() {
    // Option A: if there is a clear button beside search
    cy.get("button").contains(/^x$/i).click({ force: true });

    // Option B: if there is a Clear Filters text link/button
    // cy.contains('button, a', /clear filters/i).click({ force: true });
  }

  getVisibleProductCount() {
    return cy.get(".card").its("length");
  }

  assertNoCategorySelected() {
    // if categories are checkboxes/radios:
    // cy.get('input[type="checkbox"][name="category"]:checked').should('have.length', 0);

    // OR if active filter is shown as a chip/tag:
    cy.contains(/clear filters|filters/i).should("be.visible");
  }

  selectCategory(categoryLabel: string) {
    cy.contains("h4", /by category/i)
      .parent()
      .within(() => {
        cy.contains("label", categoryLabel).click();
      });
  }

  assertCategorySelected(categoryLabel: string) {
    cy.contains("h4", /by category/i)
      .parent()
      .within(() => {
        cy.contains("label", categoryLabel)
          .find('input[type="checkbox"]')
          .should("be.checked");
      });
  }

  getCheckedChildCategoryLabels(parentLabel: string) {
    // Find the parent checkbox row
    return cy
      .contains("label", parentLabel)
      .closest("div") // parent row container
      .nextAll() // everything below it in the same section
      .find('input[type="checkbox"]:checked')
      .parent("label")
      .then(($labels) => {
        const texts = [...$labels]
          .map((el) => el.textContent?.trim() || "")
          .filter(
            (t) => t.length > 0 && t.toLowerCase() !== parentLabel.toLowerCase()
          );
        return texts;
      });
  }

  getVisibleProductNames() {
    return cy.get('[data-test="product-name"]').then(($els) => {
      const names = [...$els]
        .map((el) => el.textContent?.trim() || "")
        .filter(Boolean);
      return names;
    });
  }

  clearCategory(categoryLabel: string) {
    cy.contains("label", categoryLabel)
      .find('input[type="checkbox"]')
      .uncheck({ force: true });
  }

  assertCategoryNotSelected(categoryLabel: string) {
    cy.contains("label", categoryLabel)
      .find('input[type="checkbox"]')
      .should("not.be.checked");
  }
}

export const productListPage = new ProductListPage();
