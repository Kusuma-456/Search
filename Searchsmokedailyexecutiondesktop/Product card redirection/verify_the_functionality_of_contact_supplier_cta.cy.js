describe('contact supplier identified user', () => {
  beforeEach(() => {
    // Catch uncaught exceptions and prevent Cypress from failing the test
    cy.on('uncaught:exception', (err, runnable) => {
      // Ignore the specific error related to 'Suggester' being declared twice
      if (err.message.includes('Identifier \'Suggester\' has already been declared')) {
        return false; // Suppress this specific error
      }
      // Allow other errors to fail the test
      return true;
    });

    cy.visit('https://dir.indiamart.com/');
  });

  it('Verify the functionality of "Get Best Price" CTA for identified user', () => {
    // Step 1: Search for Shoes
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

    // Step 2: Sign in with mobile number
    cy.get('#user_sign_in').click();
    cy.wait(5000);
    cy.get('#mobile').type('1111111111');
    cy.get('#logintoidentify').click();
    cy.wait(5000)

    // Step 3: Click visible Contact Supplier CTA
    cy.contains(/Contact Supplier/i, { timeout: 30000 })
      .filter(':visible')
      .first()
      .click({ force: true });

    // Step 4: Click "Next" on the popup
    cy.get('.submit-button')
      .contains('Next')
      .click();
      cy.wait(2000);
       cy.get('.submit-button')
      .contains('Next')
      .click();
       cy.wait(2000);
       cy.get('.submit-button')
      .contains('Next')
      .click();
      cy.wait(2000);
      cy.get('#t0901_submit')
      .contains('Next')
      .click();

  })
})
