### Bugs found on normal site 
BUG-001: Search Returns Non-Matching Products

User Story: US3 – Search for a Product

Description
When searching by product name, the results include products that do not match the search term.

Steps to Reproduce

Navigate to https://practicesoftwaretesting.com

Enter a search term (e.g. pliers)

Submit the search

Expected Result

Only products whose names match the search term are displayed.

Actual Result

Products unrelated to the search term (e.g. hammers) are included in the results.

Impact

Users are shown irrelevant products.

Reduces trust in search accuracy.

Notes

Issue reproduced manually and via automation.

Automated test asserts against visible product names.

Appears to be a backend filtering issue rather than UI rendering.

BUG-002: Category Filter State Does Not Persist on Page Refresh

User Story: US10 – Category Filtering and Reset

Description
Selected category filters are lost after refreshing the page.

Steps to Reproduce

Navigate to the product listing page

Select a category filter (e.g. Screwdriver)

Refresh the page

Expected Result

Selected category remains applied after refresh.

Product list remains filtered.

Actual Result

Category filters reset.

Full product list is shown.

Impact

Breaks expected browsing flow.

Does not meet acceptance criteria for filter persistence.

Notes

Reproduced manually and via automated tests.

Filter state is not persisted via URL parameters or browser storage.

BUG-003: No Single Action to Clear Selected Category Filters

User Story: US10 – Category Filtering and Reset

Description
There is no single control to clear all selected category filters. Users must manually uncheck each filter.

Expected Behaviour

A single “Clear Filters” action should reset all applied filters.

Actual Behaviour

Only the search input can be cleared.

Category filters must be removed individually.

Impact

Reduces usability.

Creates inconsistency between search and category filtering behaviour.

Notes

Tests explicitly uncheck category filters as a workaround.

### Bugs founds on buggy site

BUG-004: Login Page Returns 404 on Buggy Site

Environment

Site: https://with-bugs.practicesoftwaretesting.com

Browser: Chrome (via Cypress)

Test: add-to-cart.cy.ts (US6 – Add Product to Cart)

Hook: beforeEach login session setup

Description

When attempting to access the login page on the buggy site, the application returns a 404 Not Found error instead of rendering the login form.

This prevents authentication-dependent user journeys (e.g. add to cart, checkout) from executing.

Steps to Reproduce

Navigate to the buggy site:
https://with-bugs.practicesoftwaretesting.com

Attempt to access the login route directly:
/auth/login

Observe the page response.

Expected Result

The login page should load successfully.

Email and password input fields should be visible.

Users should be able to authenticate.

Actual Result

The server returns a 404 Not Found response.

No login form is rendered.

Cypress fails to locate the email input (input[type="email"]) during session setup.

Example error observed in automation:

Timed out retrying after 10000ms:
Expected to find element: input[type="email"], but never found it.

Impact

High severity: Blocks all authenticated user flows.

Prevents execution of multiple test scenarios (US6, US7, US8, US9).

Significantly degrades core application functionality.

Notes

Issue reproduced consistently on the buggy site.

Login flow works as expected on the non-buggy site.

This appears to be a routing or deployment issue specific to the buggy environment, not a test automation problem.

Tests fail correctly due to application behaviour.

--------------------------------
BUG-005: Missing Category Checkbox for “Hand Tools” on Buggy Site

Environment

Buggy site: https://with-bugs.practicesoftwaretesting.com

Clean site: https://practicesoftwaretesting.com

Browser: Chrome (via Cypress)

Test: category-filter-reset.cy.ts – “persists selected category on refresh (US10)”

Description

On the buggy site, the “Hand Tools” category does not display a selectable checkbox, while the clean site does. This prevents users from selecting the “Hand Tools” category filter and breaks automation that relies on this control.

Steps to Reproduce

Navigate to the product listing page on the clean site:

https://practicesoftwaretesting.com

Under Filters → By category, observe “Hand Tools” has a checkbox and can be selected.

Navigate to the same page on the buggy site:

https://with-bugs.practicesoftwaretesting.com

Under Filters → By category, observe “Hand Tools” does not have a checkbox / is not selectable.

Expected Result

“Hand Tools” should be selectable (checkbox present), consistent with the clean site behaviour.

Actual Result

Buggy site shows “Hand Tools” as text only (no checkbox), so it cannot be selected.

Impact

Medium/High: Users cannot filter by the “Hand Tools” category group as on the clean site.

Causes automated filter persistence test to fail due to missing UI control.

Notes

Clean site behaviour suggests “Hand Tools” is intended to be selectable.

Failure is due to missing UI element rather than selector instability.

----------------------------

BUG-006: Category Selection Does Not Trigger Product List Refresh (Buggy Site)

Environment

Site: https://with-bugs.practicesoftwaretesting.com

Browser: Chrome (via Cypress)

Test: category-filter.cy.ts – “filters products when selecting a category (positive)”

Description

On the buggy site, selecting a category filter (e.g. Screwdriver) successfully checks the checkbox, but the product list does not refresh. No subsequent product fetch is triggered and the displayed results remain unchanged.

Steps to Reproduce

Navigate to https://with-bugs.practicesoftwaretesting.com

Under Filters → By category, check Screwdriver

Observe the product grid

Expected Result

Selecting Screwdriver should trigger a refresh of the product list.

The UI should request updated results from the backend (e.g. GET /products?...by_category=...).

Displayed products should update to match the selected category.

Actual Result

Checkbox becomes checked, but the product list does not update.

No product refresh request is triggered (automation times out waiting for the intercepted GET **/products** request).

Products remain as before category selection.

Automation evidence:

cy.wait('@products') times out: “No request ever occurred”.

Impact

High: Core product discovery functionality is broken.

Users cannot reliably filter products by category.

Violates acceptance criteria for US4 – Filter Products by Category and US10 – Category Filtering and Reset.

Notes

Reproduced consistently on the buggy site.

Clean site triggers a product refresh and updates results when selecting a category.

Appears to be a frontend event/refresh issue (filter selection not triggering fetch/update), rather than a selector/test issue.

----------------------------------------------------------------------------------

BUG-007: Search Input Missing ID Attribute on Buggy Site

Environment

Site: https://with-bugs.practicesoftwaretesting.com

Browser: Chrome (via Cypress)

Area: Search functionality (US3 – Search for a Product)

Description

The search input field on the buggy site does not expose a stable id attribute, whereas the same element on the non-buggy (clean) site includes an id.

This inconsistency makes the element harder to target reliably and introduces instability for both automated testing and accessibility tooling.

Steps to Reproduce

Navigate to the clean site:
https://practicesoftwaretesting.com

Inspect the search input element.

Observe that the input includes an id attribute.

Navigate to the buggy site:
https://with-bugs.practicesoftwaretesting.com

Inspect the same search input element.

Expected Result

The search input should expose a consistent and stable identifier (e.g. id) across environments.

Markup should be consistent between clean and buggy sites.

Actual Result

On the buggy site, the search input does not have an id attribute.

The same element on the clean site does include an id.

Impact

Medium severity:

Reduces DOM consistency across environments.

Makes UI automation less reliable.

Negatively impacts accessibility (e.g. label association, assistive technologies).

Introduces unnecessary divergence between environments intended for comparison.

Notes / Evidence

Issue reproduced consistently on the buggy site.

Clean site includes an id on the same input element.

Automated tests must fall back to less stable selectors as a result.

This appears to be a markup regression specific to the buggy environment.

---------------------
BUG-008: Transient Incorrect Page Render Before Navigating to Product Details

Environment

Site: https://with-bugs.practicesoftwaretesting.com

Browser: Chrome (via Cypress)

Test: prod-list.cy.ts – navigates to product details when a product is clicked on product list page

Description

When clicking a product from the product list, the application briefly renders an incorrect page/state before navigating to the correct product details page.

Although the final navigation completes successfully, an intermediate route or page is displayed momentarily.

Steps to Reproduce

Navigate to the product listing page on the buggy site.

Click any product card/title/image.

Observe the navigation behaviour immediately after the click.

Expected Result

The application should navigate directly to the product details page without rendering an intermediate or incorrect page.

No unrelated page content should be displayed during navigation.

Actual Result

An incorrect page or route is briefly rendered (e.g. homepage or “Related products” view).

The application then navigates to the correct product details page.

Automated tests may capture this intermediate state due to timing, causing assertion failures.

Impact

Medium severity:

Causes visible UI flicker during navigation.

Can confuse users.

Introduces instability for automated UI tests due to transient states.

Indicates potential routing, state management, or rendering issues in the SPA navigation flow.

Notes / Evidence

Issue is reproducible on the buggy site.

Direct navigation to the product details URL (e.g. /product/<id>) works correctly.

The defect appears limited to UI-triggered navigation from the product list.

This is not a test automation issue; the test correctly captures a real intermediate state rendered by the application.