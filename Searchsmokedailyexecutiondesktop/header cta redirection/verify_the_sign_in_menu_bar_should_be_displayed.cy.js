describe('Verify the Sign In Menu Bar is Displayed', () => {
it('Searches for shoes and displays Sign In menu on hover', () => {
// Step 1: Go to IndiaMART homepage
cy.visit('https://dir.indiamart.com');

// Step 2: Type "shoes" into the search box and submit
cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

// // Step 3: Get the current URL of the search results page
cy.url().then((searchPageUrl) => {
cy.log('Search page URL:', searchPageUrl);

// // Step 4: Visit the search results page URL again (optional)
cy.visit(searchPageUrl);
 cy.contains('Sign In')
      .should('be.visible')
      .trigger('mouseover'); 
      cy.get('#user_sign_in')
  .scrollIntoView()
  .should('be.visible')
  .trigger('mouseover');
//   // actions here, for example
  
});
})
 });

