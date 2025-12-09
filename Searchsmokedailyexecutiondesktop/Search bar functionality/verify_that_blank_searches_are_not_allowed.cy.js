describe('Trigger blank search on Indiamart', () => {
  it('Clicks search icon after clearing input', () => {
    cy.visit('https://dir.indiamart.com');

    // Wait for the input box and ensure it's empty
    cy.get('#search_string', { timeout: 10000 })
      .should('be.visible')
      .clear();
      cy.get('#btnSearch').click();
    
    });
  });

