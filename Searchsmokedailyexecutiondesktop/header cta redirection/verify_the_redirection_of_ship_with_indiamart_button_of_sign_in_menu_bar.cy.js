describe('Ship with IndiaMART Redirection', function () {
  it('Clicks on Ship with IndiaMART from Sign In dropdown', function () {
    cy.visit('https://dir.indiamart.com/');

    // Step 1: Search for product to land on results page
    cy.get('#search_string')
      .should('be.visible')
      .type('shoes{enter}');

    // Step 2: Hover on "Sign In" to reveal dropdown
    cy.get('#user_sign_in').realHover();
    cy.wait(1000); // allow dropdown to appear

    // Step 3: Click on the "Ship With IndiaMART" link
    cy.get('#ship')
      .should('be.visible')
      .invoke('removeAttr', 'target') // so it opens in same tab
      .click();

    // Step 4: Confirm you're now on shipwith.indiamart.com
    cy.origin('https://shipwith.indiamart.com', () => {
      cy.url().should('include', 'shipwith.indiamart.com');
      cy.contains('Ship with IndiaMART').should('exist'); // adjust if text differs
    });
  });
});



