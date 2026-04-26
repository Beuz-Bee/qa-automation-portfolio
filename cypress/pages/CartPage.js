class CartPage {

  addBackpackToCart() {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
  }

  checkCartBadge(count) {
    cy.get('.shopping_cart_badge')
      .should('be.visible')
      .and('contain', count)
  }

  goToCart() {
    cy.get('.shopping_cart_link').click()
  }

  verifyProductInCart(productName) {
    cy.contains(productName).should('be.visible')
  }

}

export default new CartPage()