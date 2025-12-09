// describe('Indiamart Help Page', () => {
//   it('Verifies landing on Indiamart help page after search', () => {
//     cy.visit('https://dir.indiamart.com/');

//     cy.get('#search_string').should('be.visible').type('tmt bar{enter}');

//     // Wait for search results to load completely
//     cy.url().should('include', 'search.mp');

//     // Try locating the help center link again
//     cy.get('#header', { timeout: 10000 }).within(() => {
//       cy.get('#help-center').should('be.visible').click();
//     });

//     // Wait for redirect
//     cy.origin('https://help.indiamart.com', () => {
//       cy.url().should('include', 'help.indiamart.com');
//     });
//   });

//});
describe('Indiamart Help Center', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/')
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');
  });

  it('Verifies Help Center link works correctly', () => {
    cy.get('#help-center').within(() => {
      // Click on the main "Help" link and verify the URL
      cy.get('a[href="https://help.indiamart.com/"]').should('be.visible').click();
    });

    // After clicking, we expect the URL to change to the help center
    cy.url().should('include', 'help.indiamart.com');
  });
});



