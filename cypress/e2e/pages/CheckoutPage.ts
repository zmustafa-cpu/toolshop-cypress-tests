export type ShippingDetails = {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  postcode: string;
  country?: string;
};

export type PaymentDetails = {
  cardNumber: string;
  expiry: string; // e.g. 12/30
  cvc: string;
};

export class CheckoutPage {
  // Shipping
  firstName = 'input[name="first_name"], [data-test="first-name"]';
  lastName = 'input[name="last_name"], [data-test="last-name"]';
  address = 'input[name="address"], [data-test="address"]';
  city = 'input[name="city"], [data-test="city"]';
  state = 'input[name="state"], [data-test="state"]';
  postcode = 'input[name="postcode"], [data-test="postcode"]';
  country = 'select[name="country"], select[data-test="country"]';

  // Payment (based on your screenshot)
  cardNumber = 'input[name="card_number"], [data-test="card-number"]';
  expiry = 'input[name="expiration_date"], [data-test="expiration-date"]';
  cvc = 'input[name="cvc"], [data-test="cvc"]';

  // Actions
  continueBtn = 'button:contains("Continue"), button:contains("Next")';
  finishBtn =
    '[data-test="finish"], button[type="submit"], button:contains("Confirm")';

  // Cart table (for empty cart checks)
  checkoutTable = ".table.table-hover";

  fillShippingAndPayment(shipping: ShippingDetails, payment: PaymentDetails) {
    cy.get(this.firstName).clear().type(shipping.firstName);
    cy.get(this.lastName).clear().type(shipping.lastName);
    cy.get(this.address).clear().type(shipping.address);
    cy.get(this.city).clear().type(shipping.city);
    cy.get(this.state).clear().type(shipping.state);
    cy.get(this.postcode).clear().type(shipping.postcode);

    if (shipping.country) {
      cy.get("body").then(($body) => {
        if ($body.find(this.country).length)
          cy.get(this.country).select(shipping.country!);
      });
    }

    cy.get(this.cardNumber).clear().type(payment.cardNumber);
    cy.get(this.expiry).clear().type(payment.expiry);
    cy.get(this.cvc).clear().type(payment.cvc);
  }

  continue() {
    cy.contains("button", /continue|next/i).click();
  }

  submitOrder() {
    cy.get(this.finishBtn).click({ force: true });
  }

  assertOrderConfirmation() {
    cy.contains(/order confirmation|thank you|your order/i).should(
      "be.visible"
    );
  }

  assertRequiredErrors() {
    cy.contains(/required|mandatory|invalid/i).should("be.visible");
  }

  assertCheckoutTableIsNotVisible() {
    cy.get("body").then(($body) => {
      if ($body.find(this.checkoutTable).length) {
        cy.get(this.checkoutTable).should("not.be.visible");
      } else {
        cy.log("Checkout table is not present in DOM (acceptable)");
      }
    });
  }

  proceedFromSignInStep() {
    cy.get('[data-test="proceed-1"]')
      .should("be.visible")
      .and("not.be.disabled")
      .click();

    cy.contains(/billing address/i, { timeout: 10000 }).should("be.visible");  
  }

  assertOnBillingAddressStep() {
    cy.contains(/billing address/i).should("be.visible");
  }
}

export const checkoutPage = new CheckoutPage();
