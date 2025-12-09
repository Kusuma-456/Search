describe('Verified Business Buyer Redirection', function() {
  it('Redirects to the Verified Business Buyer page after clicking on the Verified Business Buyer button', function() {
   cy.visit('https://dir.indiamart.com/')
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

    cy.get('#lshead').within(() => {
      cy.contains('Sign In')
      .should('be.visible').trigger('mouseover')
      cy.get('#bus_buy').should('exist')
      .click({ force: true });
    })

    cy.url().should('include', 'https://buyer.indiamart.com/business-buyer/')
  })
})
