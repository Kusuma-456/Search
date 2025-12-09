
describe('Get Best Price CTA test for identified user', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/')
  })

  it('Verify the functionality of "Get Best Price" CTA for identified user', () => {
    // Step 1: Search for Basmati Rice
    cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');

      // login to get identified
      it('verifies Sign In CTA functionality', () => {
    cy.get('#lshead').click()

    cy.get('[placeholder="Enter Your Mobile Number"]').type('1111111111')
    cy.get('#logintoidentify').click()

    // Step 2: Click on "Get Best Price" CTA
    cy.get('#getBestPriceCTA').click()
      

    // Step 3: Click "Next" on the popup
    cy.get('[class="MuiButtonBase-root MuiButton-root MuiDialogActions-root MuiButton-contained MuiButton-containedPrimary"]')
      .contains('Next')
      .click()

    // Step 4: Click "Next" on the next screen
    cy.get('[class="MuiButtonBase-root MuiButton-root MuiDialogActions-root MuiButton-contained MuiButton-containedPrimary"]')
      .contains('Next')
      .click()

    // Step 5: Click "Submit" on the final screen
    // 
        cy.get('[class="MuiButtonBase-root MuiButton-root MuiDialogActions-root MuiButton-contained MuiButton-containedPrimary"]')
      .contains('Submit')
      .click()

    // Expected: Thank You screen should be displayed
    cy.get('.thankYouScreen') // Replace with actual expected selector for thank you screen
      .should('be.visible')
   }) })
})