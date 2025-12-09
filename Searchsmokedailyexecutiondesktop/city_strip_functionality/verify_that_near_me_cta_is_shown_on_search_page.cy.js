describe('Near me CTA verification', () => {
  it('searches and verifies Near Me CTA on results page', () => {
    // Step 1: Go to IndiaMART homepage
    cy.visit('https://dir.indiamart.com');

    // Step 2: Type "shoes" into the search box and submit
     cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

    // Step 3: Get the current URL of the search results page
    cy.url().then((searchPageUrl) => {
      cy.log('Search page URL:', searchPageUrl);

      // Step 4: Visit the search results page URL again (optional)
      cy.visit(searchPageUrl);

      // Step 5: Check if the "Near Me" CTA is visible on the page
      // Use cy.contains or a more specific selector if available
      cy.contains('Near Me').should('be.visible');
    });
  })
})                            
