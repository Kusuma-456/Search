describe('Search Bar Functionality', function () {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/');
  });

  it('User can type a product/service name in the search bar', function () {
    cy.get('#search_string')
      .should('be.visible')
      .wait(2000)
      .type('Car Service{enter}');

    // Assert that the searched keyword is shown in the result header
    cy.get('.showingresults', { timeout: 10000 })
      .should('be.visible')
      .and('contain.text', 'Car service')
      .then(($el) => {
        cy.log('✅ Found showingresults text: ' + $el.text());
      });
  });
});
