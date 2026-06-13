class LoginPage {

  usernameField = 'input[name="username"]'
  passwordField = 'input[name="password"]'
  loginButton = 'button[type="submit"]'

  visit() {
    cy.visit('/web/index.php/auth/login')
  }

inputUsername(username) {
  cy.get(this.usernameField, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(username)
}

inputPassword(password) {
  cy.get(this.passwordField, { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(password)
}

  clickLogin() {
    cy.get(this.loginButton).click()
  }

  login(username, password) {
    this.inputUsername(username)
    this.inputPassword(password)
    this.clickLogin()
  }
}

export default LoginPage