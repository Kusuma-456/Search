describe('IndiaMART Search and Products/Services Directory Navigation', () => {
  it('Search for shoes, hover Sign In, click Products/Services Directory', () => {
    // Step 1: Visit IndiaMART homepage
    cy.visit('https://dir.indiamart.com/')
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

    cy.get('#lshead').within(() => {
      cy.contains('Sign In')
      .should('be.visible').trigger('mouseover')
     cy.get('.h_ic34')
        .first()
        .should('exist')
        .click({ force: true });
    })

    cy.url().should('include', 'https://dir.indiamart.com/')
  })
})