describe('User lands on ratings page when clicked on ratings', () => {
  it('Redirects user to ratigs and review page', () => {
    // Step 1: Visit IndiaMART homepage
    cy.visit('https://dir.indiamart.com/')
     cy.get('#search_string')
      .should('be.visible')
      .click()
      .clear()
      .type('shoes', { delay: 100 })
      .should('have.value', 'shoes');
      
cy.get('#btnSearch').click();


    // Step 3: Click search button or press Enter
    cy.get('a[href*="indiamart.com"][href*="testimonial"]')
  .first()
  .should('be.visible')
  .invoke('removeAttr', 'target')
  .click();

cy.location('pathname').should('include', 'testimonial.html');
cy.hash().should('eq', '#reviewsratings');   // Ensure the URL contains the ratings and review part
    
    // // Step 6: Optionally, verify that the ratings and reviews section is visible
     cy.contains('Ratings & Reviews').should('be.visible'); 
})
})
