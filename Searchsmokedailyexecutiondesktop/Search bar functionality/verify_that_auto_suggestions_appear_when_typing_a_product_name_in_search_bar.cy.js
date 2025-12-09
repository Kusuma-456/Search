describe('Verify auto suggestions appear wen searched for any product', () => {
  beforeEach(() => {
     cy.visit('https://dir.indiamart.com/');
   
  });

  it('should show suggestions after typing in the search box', () => {
   cy.get('#search_string')
       .should('be.visible')
       .clear()
     .type('shoes', { delay: 500 });

    cy.get('div[class*="autocomplete-box"]', { timeout: 10000 })
      .should('be.visible')
      .within(() => {
       cy.get('.ui-autocomplete').should('have.length.greaterThan', 0)
      .first()
      .invoke('text')
      .then(text => {
        expect(text.toLowerCase()).to.contain('shoes');
      });

  
  });
});
})


