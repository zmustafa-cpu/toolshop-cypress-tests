import { users } from './testData';

declare global {
  namespace Cypress {
    interface Chainable {
      loginAsJane(): Chainable;
    }
  }
}

Cypress.Commands.add('loginAsJane', () => {
  cy.visit('/auth/login');

  cy.get('input[type="email"]').clear().type(users.jane.email);
  cy.get('input[type="password"]').clear().type(users.jane.password);

  // Blue "Login" button = input[type=submit] with data-test attribute
  cy.get('input[data-test="login-submit"]').click();

  // Proving login worked in a stable way
  cy.location('pathname').should('not.include', '/auth/login');
  cy.contains(/sign in/i).should('not.exist');
});
