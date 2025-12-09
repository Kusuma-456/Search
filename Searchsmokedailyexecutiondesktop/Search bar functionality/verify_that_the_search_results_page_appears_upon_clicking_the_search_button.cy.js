describe('Search Bar URL Validation', () => {
  it('verifies the URL after searching a keyword', () => {
    cy.visit('https://dir.indiamart.com/');

    cy.get('#search_string')
      .should('be.visible')
      .wait(2000)
      .type('car service{enter}');

    // ✅ Assert that the URL includes expected components
    cy.url({ timeout: 10000 }).should('include', '/search.mp?');
    cy.url().should('include', 'ss=car+service');
    cy.url().should('include', 'src=');
    cy.url().should('include', 'homepage');

    // ✅ Optional: print full URL for debugging
    cy.url().then((url) => {
      cy.log('🔗 Current URL is: ' + url);
    });
  });
});
