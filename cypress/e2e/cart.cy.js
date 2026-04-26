import loginPage from '../pages/LoginPage'
import cartPage from '../pages/CartPage'

describe('Cart Test', () => {

  beforeEach(() => {
    loginPage.login('standard_user', 'secret_sauce')
  })

  it('Ajouter un produit au panier', () => {

    cartPage.addBackpackToCart()

    cartPage.checkCartBadge(1)

    cartPage.goToCart()

    cartPage.verifyProductInCart('Sauce Labs Backpack')

  })

})