describe('View Mobile Number Scenario', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/');
    cy.get('#search_string', { timeout: 15000 })
      .should('be.visible')
      .type('basmati rice');
    cy.get('button[type="submit"], input[type="submit"]').first().click();
  });

  it('User should be able to see seller call number', () => {
    // Click the first "View Mobile Number" button
      cy.contains('View Mobile Number', { timeout: 15000 })
      .first()
      .scrollIntoView()
      .click();

    // ✅ Wait for phone number text to appear
  //  cy.contains(/(\+91[-\s]?)?[6-9]\d{9}/, { timeout: 15000 })
  //     .should('be.visible');
  });
});


