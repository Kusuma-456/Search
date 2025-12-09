describe('verify_that_user_selected_city_and_product_name_is_higlihghted_below_header', () => {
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
cy.get('#city_suggest').should('be.visible').click()
cy.get('#city_suggest')
      .clear()
      .type('delhi')
     const list = document.querySelector("ul.imas");
if (list && list.children.length >= 2) {
  const secondOption = list.children[1]; // zero-based index
  // Do something with the secondOption, e.g., click it
  secondOption.click();
}
cy.get('.showingresults').should('be.visible');

});
})
});
