describe('Login Test', () => {

  beforeEach(() => {
    cy.login()
  })

  it('should be on inventory page', () => {
    cy.url().should('include', '/inventory.html')
  })

})