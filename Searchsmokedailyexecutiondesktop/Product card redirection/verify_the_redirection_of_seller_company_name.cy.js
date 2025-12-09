describe('Click on First Product Company Name', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com');
    
    cy.get('#search_string')
  .click()
  .clear()
  .type('basmati rice', { delay: 100 })  // Add 100ms delay between characters
  .should('have.value', 'basmati rice'); // Verify it was typed correctly

cy.get('#btnSearch').click();

  });

  it('Should click on the seller company name', () => {
    // Wait for product cards to load
    cy.get("div[id^='LST']", { timeout: 15000 }).should('exist');

    // Click the first company name link (vendor link)
    cy.get("a.cardlinks.elps.elps1").first().should('be.visible').invoke('removeAttr', 'target').click();

    // Optionally assert redirection
   cy.location('pathname').should('include', 'babu-trading');
  });
});


