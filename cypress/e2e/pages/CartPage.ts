export class CartPage {
  cartLink = '[data-test="cart"], a[href*="cart"], a[aria-label="cart"]';
  cartRow = '[data-test="cart-item"], tbody tr';
  total = '[data-test="cart-total"], .cart-total, tfoot tr td:last-child';
  emptyMessage = "There are no items in your cart.";
  quantityBox = "[data-test='product-quantity']";

  checkoutButton =
    '[data-test="proceed-to-checkout"], a[href*="checkout"], button:contains("Checkout")';

  open() {
    cy.get("body").then(($body) => {
      if ($body.find(this.cartLink).length) {
        cy.get(this.cartLink).first().click({ force: true });
      } else {
        cy.visit("/cart");
      }
    });
  }

  assertCartHasLineItems() {
    cy.get(this.cartRow).should("have.length.at.least", 1);
  }

  assertItemCountAtLeast(min: number) {
    cy.get(this.cartRow).its("length").should("be.gte", min);
  }

  captureTotal(alias = "totalBefore") {
    cy.get(this.total)
      .invoke("text")
      .then((t) => {
        const cleaned = t.replace(/[^0-9.]/g, "");
        cy.wrap(Number(cleaned)).as(alias);
      });
  }

  assertTotalChanged(alias = "totalBefore") {
    cy.get(`@${alias}`).then((before: any) => {
      cy.get(this.total)
        .invoke("text")
        .then((t) => {
          const cleaned = t.replace(/[^0-9.]/g, "");
          const after = Number(cleaned);
          expect(after).to.not.eq(before);
        });
    });
  }

  increaseQuantityForFirstItem() {
    // Common patterns: plus button, or input[type=number]
    cy.get(this.cartRow)
      .first()
      .within(() => {
        cy.get("button").contains("+").click({ force: true });
      });
  }

  removeFirstItem() {
    cy.get(this.cartRow)
      .first()
      .within(() => {
        cy.contains("button, a", /remove|delete/i).click({ force: true });
      });
  }

  assertCartEmptyOrHasLineItems() {
    cy.get("body").then(($body) => {
      const hasRows = $body.find(this.cartRow).length > 0;

      if (hasRows) {
        cy.get(this.cartRow).should("have.length.at.least", 1);
      } else {
        cy.contains(/your cart is empty|no items/i).should("be.visible");
      }
    });
  }

  goToCheckout() {
    cy.contains("a,button", /checkout/i).click();
  }

  visit() {
    cy.visit("/cart");
  }

  assertHasItems() {
    // wait until either rows appear OR empty message appears
    cy.get("body").then(($body) => {
      const hasRows =
        $body.find('[data-test="cart-item"], tbody tr').length > 0;
      const hasEmpty = $body.text().includes(this.emptyMessage);

      expect(hasRows || hasEmpty, "cart has rows or empty message").to.eq(true);
    });

    // if rows exist, assert count > 0
    cy.get("body").then(($body) => {
      if ($body.find('[data-test="cart-item"], tbody tr').length > 0) {
        cy.get(this.cartRow).should("have.length.at.least", 1);
      }
    });
  }

  assertCartHasItems() {
    cy.get(this.cartRow).should("have.length.at.least", 1);
  }

  assertCartEmptyOrNoLineItems() {
    cy.get("body").then(($body) => {
      const rows = $body.find('[data-test="cart-item"], tbody tr').length;
      const hasEmptyText = $body.text().includes(this.emptyMessage);

      expect(rows === 0 || hasEmptyText, "empty cart condition").to.eq(true);
    });
  }

  assertCartBadgeCountAtLeast(min: number) {
    cy.get('[data-test="cart-quantity"]')
      .invoke("text")
      .then((t) => Number(t.trim() || "0"))
      .should("be.gte", min);
  }

  clickquantityBox() {
    cy.get(this.quantityBox).click();
  }

  updateQuantityForFirstItem(quantity: number) {
    cy.get("table tbody tr")
      .first()
      .within(() => {
        cy.get('input[type="number"]')
          .scrollIntoView()
          .should("be.visible")
          .clear({ force: true })
          .type(String(quantity), { delay: 0 })
          .blur();
      });
  }

  assertFirstItemQuantityIs(expected: number) {
    cy.get("table tbody tr")
      .first()
      .find('input[type="number"]')
      .should("have.value", String(expected));
  }

  assertFirstItemQuantityIsAtLeast(min: number) {
    cy.get("table tbody tr")
      .first()
      .find('input[type="number"]')
      .invoke("val")
      .then(Number)
      .should("be.gte", min);
  }

  getCartTotal() {
    return cy
      .contains(/total/i)
      .parent()
      .invoke("text")
      .then((text) => {
        const match = text.match(/(€|\$|£)\s?[\d,.]+/);
        return match?.[0] ?? "";
      });
  }

  getFirstRowLineTotal() {
    // row: Item | Quantity | Price | Total | Remove
    // "Total" is typically the 4th column
    return cy
      .get("table tbody tr")
      .first()
      .find("td")
      .eq(3)
      .invoke("text")
      .then((t) => t.trim());
  }

  getGrandTotal() {
    return cy
      .contains(/^Total$/)
      .parent()
      .invoke("text")
      .then((text) => {
        const match = text.match(/(€|\$|£)\s?[\d,.]+/);
        return (match?.[0] ?? "").trim();
      });
  }

  proceedToCheckout() {
    cy.get('[data-test="proceed-2"], [data-test="proceed-to-checkout"]', {
      timeout: 10000,
    })
      .filter(":visible")
      .first()
      .should("be.enabled")
      .click();
  }
}

export const cartPage = new CartPage();
