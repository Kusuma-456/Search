describe('Buyer Message Center', () => {
  it('Verifies landing on Buyer message center page', () => {
    // Step 1: Go to Indiamart directory and search for tmt bar
    cy.visit('https://dir.indiamart.com/');
    cy.get('#search_string').should('be.visible').wait(5000).type('tmt bar{enter}');

    // Step 2: Click on the Messages CTA present in the header of the page
    cy.url().should('include', 'https://dir.indiamart.com') // Check current url
    cy.get('#messageWid').click()

    // Step 3: Check the landing on Buyer message center page
    cy.url().should('include', 'https://buyer.indiamart.com/enquiry/messagecentre/')
  })
})

