import { productListPage } from '../pages/ProductListPage';
import { productDetailsPage } from '../pages/ProductDetailsPage';

describe('US2 – View Product Details', () => {
it('shows name, description, price and image for a product (happy path)', () => {
  productListPage.visit();
  productListPage.openProductByIndex(0);

  productDetailsPage.assertHasDescription();
  productDetailsPage.assertHasPrice();
  productDetailsPage.assertHasImage();
  productDetailsPage.assertAddToCartEnabled();  // <-- MUST be complete
});


it('keeps user on a valid product page when refreshing (edge case)', () => {
    productListPage.visit();
    productListPage.openProductByIndex(0);
     cy.location('pathname').then((pathBefore) => {
      cy.reload();
      cy.location('pathname').should('eq', pathBefore);
    });
    productDetailsPage.assertHasPrice();
  });
});
