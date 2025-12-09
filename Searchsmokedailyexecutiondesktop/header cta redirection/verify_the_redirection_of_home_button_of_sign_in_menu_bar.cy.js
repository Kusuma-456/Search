describe('Home button redirection', () => {
  it('Redirects user to https://buyer.indiamart.com/login', () => {
    // Step 1: Visit IndiaMART homepage
    cy.visit('https://dir.indiamart.com/')
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

    cy.get('#lshead').within(() => {
      cy.contains('Sign In')
      .should('be.visible').trigger('mouseover')
     cy.get('.ch_my_dash.h_ic1')
        .first()
        .should('exist')
        .click({ force: true });
    })

    cy.url().should('include', 'https://buyer.indiamart.com/login')
  })
})
