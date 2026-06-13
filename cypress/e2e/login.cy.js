import LoginPage from '../pages/LoginPage'

describe('Login Feature', () => {

  const login = new LoginPage()

  beforeEach(() => {
    login.visit()
  })

  it('TC01 Login Valid', () => {
    cy.intercept('POST', '**/auth/validate').as('login')

    login.login('Admin', 'admin123')

    cy.wait('@login')
    cy.url().should('include', '/dashboard')
  })

  it('TC02 Username Kosong', () => {
    login.inputPassword('admin123')
    login.clickLogin()

    cy.contains('Required').should('be.visible')
  })

  it('TC03 Password Kosong', () => {
    login.inputUsername('Admin')
    login.clickLogin()

    cy.contains('Required').should('be.visible')
  })

  it('TC04 Username Salah', () => {
    login.login('Admin123', 'admin123')

    cy.get('.oxd-alert-content')
      .should('be.visible')
  })

  it('TC05 Password Salah', () => {
    login.login('Admin', 'password123')

    cy.get('.oxd-alert-content')
      .should('be.visible')
  })

  it('TC06 Username & Password Salah', () => {
  cy.url().should('include', '/auth/login')

  login.login('user', 'pass')

  cy.get('.oxd-alert-content')
    .should('be.visible')
})

 it('TC07 Logout', () => {
  login.login('Admin', 'admin123')

  cy.url().should('include', '/dashboard')

  cy.get('.oxd-userdropdown-tab').click()
  cy.contains('Logout').click()

  cy.url().should('include', '/auth/login')
})

  it('TC08 Refresh Dashboard', () => {
    login.login('Admin', 'admin123')

    cy.reload()

    cy.url().should('include', '/dashboard')
  })
})