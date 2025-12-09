describe('verify_that_user_is_able_to_click_on_use_my_location_in_city_suggestor_dropdown', () => {
it('Searches for shoes and uses location from city suggestor', () => {
// Step 1: Go to IndiaMART homepage
cy.visit('https://dir.indiamart.com');

// Step 2: Type "shoes" into the search box and submit
cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

// Step 3: Get the current URL of the search results page
cy.url().then((searchPageUrl) => {
cy.log('Search page URL:', searchPageUrl);

// Step 4: Visit the search results page URL again (optional)
cy.visit(searchPageUrl);
cy.get('#city_suggest').should('be.visible').click()
   // Wait until at least one is visible
  .first()                // Select the first one from dropdown
  .click();  
});
})
});
