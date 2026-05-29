/// <reference types="cypress" />
// @ts-nocheck
describe('Hulm App Contact Form', () => {
  it('successfully submits the contact form', () => {
    // 1. Visit your frontend (usually localhost:5173)
    cy.visit('http://localhost:5173/contact'); 

    // 2. Interact with your form
    // Update the selectors ('input[name="name"]') to match your actual HTML
    cy.get('input[name="name"]').type('Test User');
    cy.get('input[name="email"]').type('test@hulm.com');
    cy.get('textarea[name="message"]').type('Testing the backend via Cypress!');

    // 3. Submit
    cy.get('button[type="submit"]').click();

    // 4. Assert that you see a success message
// This replaces the cy.contains line
cy.window().then((win) => {
  cy.stub(win, 'alert').as('alertStub');
});

// Click the button
cy.get('button[type="submit"]').click();

// Verify the alert text
cy.get('@alertStub').should('be.calledWith', '✅ Message sent successfully!');
  });
});