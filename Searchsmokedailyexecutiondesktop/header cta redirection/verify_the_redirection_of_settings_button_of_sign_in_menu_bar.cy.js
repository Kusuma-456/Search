describe('IndiaMART Search and Navigation to Settings', () => {
  it('Search for laptop, hover Sign In, click Settings, and verify redirect', () => {
    // Step 1: Visit IndiaMART homepage
    cy.visit('https://dir.indiamart.com/')
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

    cy.get('#lshead').within(() => {
      cy.contains('Sign In')
      .should('be.visible').trigger('mouseover')
     cy.get('a.h_ic6.stngs')
        .first()
        .should('exist')
        .click({ force: true });
    })

    cy.url().should('include', 'buyer.indiamart.com/settings/mysettings/')
  })
})
