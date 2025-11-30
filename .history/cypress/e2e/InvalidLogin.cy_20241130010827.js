
describe('Login Tests', () => {
    it('should show error for invalid credentials', () => {
        
        cy.get('input#user-name').type('locked_out_user');
        cy.get('input#password').type('secret_sauce');
        cy.get('input[type="submit"]').click();
        cy.get('.error-button').should('contain', 'Epic sadface: Sorry, this user has been locked out.');
    })
});