describe('city colour verification', () => {
  beforeEach(() => {
    cy.visit('https://dir.indiamart.com/')
   cy.get('#search_string').should('be.visible').wait(5000).type('shoes{enter}');
  })

 it('User is able to select city from city strip', () => {
    // Step 2: Ensure the city strip is visible and wait for the content to load
    cy.get('body')
      .find('div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > ul:nth-child(3)')
      .should('be.visible'); // Ensure the city strip is visible on the page

    // Step 3: Find and click the "Bengaluru" city link
    cy.get('body')
      .find('div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > ul:nth-child(3) > li')
      .contains('Bengaluru', { timeout: 10000 }) // Increased timeout to ensure city is found
      .should('be.visible')  // Ensure Bengaluru is visible in the list
      .click();  // Click on the Bengaluru city

    // Step 4: Wait for the URL to update and verify the page reflects the city selection
    cy.url({ timeout: 10000 }).should('include', 'cq=Bengaluru');  // Check if the query parameter includes "Bengaluru"

    // Step 5: Verify that the selected city (Bengaluru) is shown in blue color
    // cy.get('body')
    //   .find('div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > ul:nth-child(3) > li')
    //   .contains('Bengaluru')  // Find the Bengaluru link again after click
    //   .should('have.css', 'color')  // Check the color CSS property
    //   .and('eq', 'rgb(46, 49, 146)');  // RGB value for blue color (adjust if necessary)
    cy.get('body')
  .find('div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(4) > ul:nth-child(3) > li')
  .contains('Bengaluru')
  .should('have.css', 'background-color', 'rgb(46, 49, 146)');
  });
});
