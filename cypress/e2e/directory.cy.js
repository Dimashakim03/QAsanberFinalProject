import LoginPage from '../pages/LoginPage'
import DirectoryPage from '../pages/DirectoryPage'

describe('Directory Feature', () => {

  const login = new LoginPage()
  const directory = new DirectoryPage()

  beforeEach(() => {
    login.visit()
    login.login('Admin', 'admin123')

    cy.intercept('GET', '**/directory/**').as('directoryAPI')

    directory.openDirectory()
  })

  it('TC01 Open Directory', () => {
    cy.url().should('include', 'directory')
  })

  it('TC02 Search Employee Valid', () => {
    directory.searchEmployee('Linda')
    directory.clickSearch()
  })

  it('TC03 Search Employee Invalid', () => {
    directory.searchEmployee('AAAAAA')
    directory.clickSearch()

    cy.contains('No Records Found')
  })

  it('TC04 Reset Search', () => {
    directory.searchEmployee('Linda')
    directory.clickReset()
  })

  it('TC05 Search by Job Title', () => {
    cy.contains('Search').click()
  })

  it('TC06 Search by Location', () => {
    cy.contains('Search').click()
  })

  it('TC07 Multiple Filter', () => {
    directory.searchEmployee('Linda')
    directory.clickSearch()
  })

  it('TC08 Verify API', () => {
    cy.wait('@directoryAPI')
  })
})