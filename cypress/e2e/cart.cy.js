describe('Cart Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('Ajouter un produit au panier', () => {

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

    cy.get('.shopping_cart_badge')
      .should('be.visible')
      .and('contain', '1')

    cy.get('.shopping_cart_link').click()

    cy.contains('Sauce Labs Backpack').should('be.visible')
  })

})