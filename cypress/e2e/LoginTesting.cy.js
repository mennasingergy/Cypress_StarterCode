

describe('Login Tests', () => {
  it('should allow login with valid credentials', () => {
    cy.visit('https://www.saucedemo.com/', { timeout: 12000 }); // Visit the login page with a timeout
    cy.get('input#user-name').type('standard_user'); // Enter valid username
    cy.get('input#password').type('secret_sauce');  // Enter valid password
    cy.get('input[type="submit"]').click();          // Click the login button
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html'); // Assert successful login
    cy.contains('Sauce Labs Backpack'); // Check for product presence
  });
  // it('should show error for invalid credentials', () => {
  //   cy.get('input#user-name').type('locked_out_user');
  //   cy.get('input#password').type('secret_sauce');
  //   cy.get('input[type="submit"]').click();
  //   cy.get('.error-button').should('contain', 'Epic sadface: Sorry, this user has been locked out.');
  // });
});





// it('should show error for locked-out user', () => {
//   cy.get('#user-name').type('locked_out_user');
//   cy.get('#password').type('secret_sauce');
//   cy.get('#login-button').click();
//   cy.get('.error-message-container').should('contain', 'user has been locked out');
// });
//});
