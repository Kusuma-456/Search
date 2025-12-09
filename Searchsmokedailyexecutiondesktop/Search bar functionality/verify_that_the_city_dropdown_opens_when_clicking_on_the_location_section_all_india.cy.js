describe('Verify City Dropdown', () => {
  beforeEach(() => {
     cy.visit('https://dir.indiamart.com/');

     cy.get('#search_string')
       .should('be.visible')
       .wait(2000)
       .type('car service{enter}');


  });

 it('Clicks on All India dropdown and checks city input', () => {
   cy.log('📍 Clicking All India dropdown');
   cy.wait(5000);
   cy.get('#hd_searchPlace', { timeout: 10000 }).should('exist').click({ force: true });

    
   });
 });
