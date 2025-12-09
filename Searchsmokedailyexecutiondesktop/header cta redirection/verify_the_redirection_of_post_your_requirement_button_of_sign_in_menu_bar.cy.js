describe('IndiaMART Search and Post Your Requirement Navigation', () => {
  it('Search for shoes, hover Sign In, click Post Your Requirement', () => {
    // Step 1: Visit IndiaMART homepage
    cy.visit('https://dir.indiamart.com/')
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

    cy.get('#lshead').within(() => {
      cy.contains('Sign In')
      .should('be.visible').trigger('mouseover')
     cy.get('.post_buy_req.h_ic2')
        .first()
        .should('exist')
        .click({ force: true });
    })

    cy.url().should('include', 'https://buyer.indiamart.com/buyertools/postbl/')
  })
})
