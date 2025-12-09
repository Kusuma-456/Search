describe('Click on Product Image', () => {
  it('clicks on first rice product image', () => {
    cy.visit('https://dir.indiamart.com/');

    // Search for rice
    cy.get('#search_string', { timeout: 15000 })
      .should('be.visible')
      .clear()
      .type('rice{enter}');

    // Wait for results container (adjust selector after inspecting DOM)
   cy.get('img[alt="image here"]').first().click();
      });
  });




