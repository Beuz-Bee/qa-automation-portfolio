import loginPage from '../pages/LoginPage'
import cartPage from '../pages/CartPage'
import checkoutPage from '../pages/CheckoutPage'

describe('Checkout Test', () => {

  beforeEach(() => {
    loginPage.login('standard_user', 'secret_sauce')
  })

  it('Passer une commande complète', () => {
    cartPage.addBackpackToCart()
    cartPage.goToCart()

    checkoutPage.clickCheckout()
    checkoutPage.fillCheckoutInformation('Walid', 'Test', '75000')
    checkoutPage.clickContinue()

    checkoutPage.verifyOverviewPage()
    cartPage.verifyProductInCart('Sauce Labs Backpack')

    checkoutPage.clickFinish()
    checkoutPage.verifyOrderConfirmation()
  })

})