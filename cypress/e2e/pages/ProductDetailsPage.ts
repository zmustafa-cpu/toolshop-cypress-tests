export class ProductDetailsPage {
  nameSelector = 'h1[data-test="product-name"], h1';
  descriptionSelector = '[data-test="product-description"]';
  priceSelector = '[data-test="unit-price"]';
  imageSelector = '[class="figure-img img-fluid"]';
  addToCartButton = '[data-test="add-to-cart"], #btn-add-to-cart';
  cartCounter = '[data-test="cart-count"], .cart-count';
  cartCountBadge = "#lblCartCount";

  assertOnDetailsPageWithName(expectedName: string) {
    cy.contains(this.nameSelector, expectedName.trim()).should("be.visible");
  }

  assertHasDescription() {
    cy.get(this.descriptionSelector).should("be.visible").and("not.be.empty");
  }

  assertHasPrice() {
    cy.get(this.priceSelector)
      .should("be.visible")
      .invoke("text")
      .should("match", /\d/); // has some digits
  }

  assertHasImage() {
    cy.get(this.imageSelector).should("be.visible");
  }

  assertAddToCartEnabled() {
    cy.get(this.addToCartButton).should("be.visible").and("not.be.disabled");
  }

  addToCart() {
    cy.get(this.addToCartButton)
      .should("be.visible")
      .and("not.be.disabled")
      .click();
  }

  assertCartCountIncreased() {
    cy.get(this.cartCountBadge)
      .should("be.visible")
      .invoke("text")
      .then((text) => {
        expect(Number(text)).to.be.greaterThan(0);
      });
  }

  openCartFromIcon() {
    cy.get(this.cartCountBadge).parents("a").click();
  }

  getCartCount(alias = "cartCount") {
    cy.get(this.cartCounter)
      .invoke("text")
      .then((text) => Number(text))
      .as(alias);
  }
}

export const productDetailsPage = new ProductDetailsPage();
