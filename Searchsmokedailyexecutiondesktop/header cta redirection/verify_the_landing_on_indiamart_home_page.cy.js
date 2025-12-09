describe('Indiamart Home Page test', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/');
  });

  it('Verifies landing on Indiamart Home Page', () => {
     cy.get('#search_string').should('be.visible').wait(5000).type('tmt bar{enter}');

    cy.url().should('include', 'indiamart.com/search');

   cy.get('a.hd_logo.Hd_db.hdlft.Hd_fl')
      .should('be.visible')
      .click();

    // Assert URL is back to homepage
    cy.url().should('include', 'indiamart.com');
  });
});
