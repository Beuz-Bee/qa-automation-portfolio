class CheckoutPage {

  clickCheckout() {
    cy.get('[data-test="checkout"]').click()
  }

  fillCheckoutInformation(firstName, lastName, postalCode) {
    cy.get('[data-test="firstName"]').type(firstName)
    cy.get('[data-test="lastName"]').type(lastName)
    cy.get('[data-test="postalCode"]').type(postalCode)
  }

  clickContinue() {
    cy.get('[data-test="continue"]').click()
  }

  verifyOverviewPage() {
    cy.url().should('include', '/checkout-step-two.html')
  }

  clickFinish() {
    cy.get('[data-test="finish"]').click()
  }

  verifyOrderConfirmation() {
    cy.get('[data-test="complete-header"]')
      .should('be.visible')
      .and('contain', 'Thank you for your order')
  }

}

export default new CheckoutPage()