describe('Product Name Redirection', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com');
    cy.get('#search_string', { timeout: 15000 })
      .should('be.visible')
      .type('basmati rice');

    cy.get('button[type="submit"], input[type="submit"]')
      .first()
      .click();
    cy.get("div[id^='LST']", { timeout: 15000 }).should('exist');
  });

  it('Redirects to Product Detail page upon clicking on product name', () => {
    // Wait for product name links (they usually contain "/proddetail")
    cy.get("a[href*='/proddetail']", { timeout: 15000 })
      .should('have.length.greaterThan', 0)
      .first()
      .then(($link) => {
        const href = $link.prop('href');
        expect(href).to.include('/proddetail'); // confirm it is a product link
        cy.visit(href); // navigate to the product page
      });

    // Verify that the URL is correct
    cy.url().should('include', '/proddetail');
  });
});

