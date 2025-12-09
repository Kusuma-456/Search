describe('Verify searched product name in "I want quotes for*" textfield', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com');

    // Step 2: Type "shoes" into the search box and submit
     cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');
  })

  it('I want quotes for* textfield contains searched product name', () => {
    cy.get('.be-slbox.inpt_errorbx.be-row.ui-autocomplete-input')
      .should('be.visible')
      .should('have.value', 'shoes');
  })
})
