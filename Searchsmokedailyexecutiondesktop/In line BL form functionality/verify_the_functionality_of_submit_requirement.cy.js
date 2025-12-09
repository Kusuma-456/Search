describe('Verify Submit Requirement', () => {
  beforeEach(() => {
     cy.visit('https://dir.indiamart.com');
      cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

 

  it('Submit Requirement functionality', () => {
    
      it('I want quotes for* textfield contains searched product name', () => {
    cy.get('.be-slbox.inpt_errorbx.be-row.ui-autocomplete-input')
      .should('be.visible')
      .should('have.value', 'shoes')
      .find('[data-cy="search-btn"]')
      .click();

    

    cy.get('#t0102_submit')
        .click();
        

    cy.get('[data-cy="popup-next-btn"]').click();
    cy.get('[data-cy="popup-next-btn"]').click();
    cy.get('[data-cy="submit-requirement-btn"]').click();
    cy.get('[data-cy="thank-you"]').should('be.visible');
    
  });
});
  })
})
