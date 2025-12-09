describe('Select Mysore city', () => {
  it('should select Mysore from dropdown', () => {
     cy.visit('https://dir.indiamart.com/')
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');
    cy.wait(15000);


    cy.get('.hdrCty').click({ force: true });
    cy.wait(4000)
    cy.get('.hd_cSrb').click({ force: true }).type('mysore');
        cy.wait(4000)
     cy.get('div.citySuggester', { timeout: 15000 })
      .contains('Mysore')
      .should('be.visible')
      .click({ force: true });

    cy.get('#hd_usercity').should('contain.text', 'Mysore');
  });
});



