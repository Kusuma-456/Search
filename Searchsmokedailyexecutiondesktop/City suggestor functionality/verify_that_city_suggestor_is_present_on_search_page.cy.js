describe('verify_that_city_suggestor_is_present_on_search_page', () => {
it('Searches for shoes and verifies city suggestor on the results page', () => {
// Step 1: Go to IndiaMART homepage
cy.visit('https://dir.indiamart.com');

// Step 2: Type "shoes" into the search box and submit
cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

// Step 3: Get the current URL of the search results page
cy.url().then((searchPageUrl) => {
cy.log('Search page URL:', searchPageUrl);

// Step 4: Visit the search results page URL again (optional)
cy.visit(searchPageUrl);
cy.get('#city_suggest').should('be.visible')
});
})
});
