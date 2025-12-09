describe('Get Best Price CTA for Unidentified User', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/');
  });

  it('should complete Get Best Price flow for shoes', () => {
    // Step 1: Search for shoes
    cy.get('#search_string').should('be.visible').wait(2000).type('shoes{enter}');

    // Step 2: Click on Get Best Price CTA
    cy.get('#pstBuy').should('be.visible').click();

    // Step 3: Enter mobile number
    cy.get('#t0901_login_field_mob').should('be.visible').type('1204501254');
    cy.get('#t0901_submit').click();

    // Step 4: Click "Next" on first screen
    cy.get('button')
      .contains('Next')
      .should('be.visible')
      .click();

    // Step 5: Click "Next" on second screen
    cy.get('button')
      .contains('Next')
      .should('be.visible')
      .click();

      //cy.get('#t0901_submit')
      //.contains('Submit')         // Find the "Submit" button
      //.should('be.visible')       // Ensure it's visible
      //.click(); 


 

    // Step 8: Confirm Thank You message
   // cy.get('.thankYouScreen', { timeout: 10000 }).should('be.visible');
  });
});
