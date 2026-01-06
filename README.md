## Overview

This project contains automated UI tests for key user journeys including product discovery, search, cart behaviour, and authentication, implemented using Cypress with a Page Object Model (POM) structure.

---

## Scope & Prioritisation

The focus of this exercise was to demonstrate clean test structure, reusable automation patterns, and risk-based test coverage across high-impact user journeys such as product listing, search, cart updates, and validation.

UI-heavy flows such as checkout completion and order history were intentionally not fully automated. These journeys require additional setup (e.g. payment handling, test data control, environment stability) to implement in a maintainable way. The existing test structure is designed to be easily extended to cover these areas without duplication.

---

## Implementation Decisions

- Category filters are cleared by explicitly unchecking the selected category checkbox rather than interacting with the search clear (“X”) button.
- The “X” button clears the search input only and does not reset category filters, making checkbox interaction the most accurate and stable representation of actual user behaviour.

---

## Assumptions & Known Limitations

- Some tests assume a clean cart state for the authenticated user.
  In environments where cart state persists across sessions, the “empty basket” checkout test may fail if items already exist in the cart.

- In a production-grade setup, cart state would be managed via API-driven test data setup or isolated test accounts to ensure full test independence.

---

## Test Approach

- Tests are organised by user story and cover both positive and negative/edge-case scenarios.
- Page Object Model is used to separate test intent from UI implementation details.
- Network intercepts are used where appropriate to improve stability without relying on arbitrary waits.
- Assertions prioritise observable behaviour and outcomes over strict UI coupling.

---

## Running the Tests

1. Install dependencies:

npm install

2. Run tests:

npx cypress open

or

npx cypress run

**Framework used:** Cypress

Notes:
Checkout & order history flow tests were started but intentionally excluded from the final run due to time-boxing and environment/state constraints; approach and next steps are documented.

## Environments

The test suite supports execution against multiple environments via environment variables:

- Clean site (default): https://practicesoftwaretesting.com
- Buggy site: https://with-bugs.practicesoftwaretesting.com

### Running against the buggy site
npx cypress open --config baseUrl=https://with-bugs.practicesoftwaretesting.com (in powershell)

### Running against the non-buggy site
npx cypress open --config baseUrl=https://practicesoftwaretesting.com

Bugs identified on the normal and buggy site are documented in `Bugs.md`.


## Next Steps / Future Improvements

Given more time and a stable test environment, the following areas would be prioritised:

- **Checkout completion (US8):**
  Implement end-to-end checkout coverage using API-driven test data setup (e.g. pre-creating carts, stubbing or controlling payment flows) to avoid brittle UI-only automation.

- **Order history (US9):**
  Seed historical orders via API or database setup and validate order listing and detail views independently of checkout UI flows.

- **Test data management:**
  Introduce isolated test accounts and API helpers to reset cart and order state, ensuring full test independence and repeatability.

- **Assertion strengthening:**
  Extend assertions to validate backend responses alongside UI behaviour for critical flows (e.g. order creation, totals calculation).

- **CI integration:**
  Integrate the suite into CI with environment-based configuration to support reliable execution across pipelines.

  I'd also use the cardDetails.json to populate the card details in the checkout and order history journies, and I'd look at seeding test data as a pre-requisite for both first 

  Some helper methods were implemented to demonstrate intended reuse and extension of coverage; not all are exercised due to time-boxing of the task.


  Please see Bug.md for some of the bugs I found

