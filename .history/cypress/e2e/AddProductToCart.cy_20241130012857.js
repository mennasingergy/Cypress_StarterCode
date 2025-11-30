// describe('Product Purchase Flow', () => {
//     it('should add product to the cart', () => {
//         // Login first
//         cy.visit('https://www.saucedemo.com/');
//         cy.get('input#user-name').type('standard_user');
//         cy.get('input#password').type('secret_sauce');
//         cy.get('input[type="submit"]').click();

//         // Add product to cart
//         cy.get('.inventory_item').first().find('button').click(); // Click "Add to cart" for the first product
//         cy.get('.shopping_cart_link').click(); // Go to the cart
//         cy.contains('Sauce Labs Backpack'); // Check if product is in the cart
//     });
// });

// // describe('Cart Removal Tests', () => {
// //     it('should remove product from the cart', () => {
// //         // Login first
// //         cy.visit('https://www.saucedemo.com/');
// //         cy.get('input#user-name').type('standard_user');
// //         cy.get('input#password').type('secret_sauce');
// //         cy.get('input[type="submit"]').click();

// //         // Add product to cart
// //         cy.get('.inventory_item').first().find('button').click(); // Add product to the cart
// //         cy.get('.shopping_cart_link').click(); // Go to the cart

// //         // Remove product from cart
// //         cy.get('.cart_button').click(); // Remove button for first item in cart
// //         cy.contains('Your cart is empty').should('be.visible'); // Assert cart is empty
// //     });
// // });

