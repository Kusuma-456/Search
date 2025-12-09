describe('Left Arrow Button Functionality', () => {
beforeEach(() => {
cy.visit('https://dir.indiamart.com');

cy.get('#search_string')
  .click()
  .clear()
  .type('tractor', { delay: 100 })  // Add 100ms delay between characters
  .should('have.value', 'tractor'); // Verify it was typed correctly

cy.get('#btnSearch').click();

});

it('Checks that the left arrow button functionality works correctly', () => {
cy.get('button[aria-label="go to previous product"]')
      .first()
      .should('be.visible')
      .as('leftArrowButton');

    // Click the left arrow button
    cy.get('@leftArrowButton').click();

    // Wait for carousel to update
    cy.wait(500);
});
});
