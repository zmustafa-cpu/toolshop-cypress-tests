export class OrdersPage {
  orderRow = '[data-test="order-row"], table tbody tr';
  orderDetails = '[data-test="order-details"], .order-details';

  visit() {
    cy.visit("/account/orders");
  }

  assertOrdersListVisible() {
    cy.get(this.orderRow).should("have.length.at.least", 1);
  }

  openFirstOrder() {
    cy.get(this.orderRow)
      .first()
      .find("a,button")
      .first()
      .click({ force: true });
  }

  assertOrderDetailsVisible() {
    cy.get(this.orderDetails).should("be.visible");
    cy.contains(/total|date|order/i).should("be.visible");
  }
}

export const ordersPage = new OrdersPage();
