describe('Right Arrow Button Functionality', () => {
  beforeEach(() => {
     cy.visit('https://dir.indiamart.com');

    // Step 2: Type "shoes" into the search box and submit
    cy.get('#search_string')
  .click()
  .clear()
  .type('tractor', { delay: 100 })  // Add 100ms delay between characters
  .should('have.value', 'tractor'); // Verify it was typed correctly

cy.get('#btnSearch').click();

});

it('Checks that the right arrow button functionality works correctly', () => {
cy.get('button[aria-label="go to next product"]')
      .first()
      .should('be.visible')
      .as('rightArrowButton');

    // Click the right arrow button
    cy.get('@rightArrowButton').click();

    // Wait for carousel to update
    cy.wait(500);
});
});


