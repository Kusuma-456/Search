describe('IndiaMART: Search Shoes and Click Sell CTA', () => {
it('Searches for Shoes then clicks Sell in header', () => {
// Step 1: Go to IndiaMART homepage
cy.visit('https://dir.indiamart.com');

// Step 2: Type "shoes" into the search box and submit
cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

// // Step 3: Get the current URL of the search results page
cy.url().then((searchPageUrl) => {
cy.log('Search page URL:', searchPageUrl);

// Step 4: Visit the search results page URL again (optional)
cy.visit(searchPageUrl);
cy.get('#ch_sell')
  .should('be.visible')
  .click();
});
})
});
