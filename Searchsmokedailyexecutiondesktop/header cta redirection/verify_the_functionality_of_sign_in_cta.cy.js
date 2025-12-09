describe('Sign In functionality', () => {

  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/');

    cy.get('#search_string')
      .should('be.visible')
      .wait(2000)
      .type('shoes{enter}');
  });

  it('verifies Sign In CTA functionality', () => {

    // Click Sign In CTA (update if #user_sign_in does not exist)
    // Prefer text-based locator if needed:
    // cy.contains('a, button', /sign in/i).click();
    cy.get('#user_sign_in').click();
    cy.wait(1000);

    // Mobile number field – verify id in DOM
    cy.get('#mobile')
      .should('be.visible')
      .type('1111111111');

    // Submit / continue button – confirm id or use text
    // cy.contains('button', /continue|sign in|get otp/i).click();
    cy.get('#logintoidentify').click();
  });
});

