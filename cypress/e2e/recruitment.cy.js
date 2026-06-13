import LoginPage from '../pages/LoginPage'
import RecruitmentPage from '../pages/RecruitmentPage'

describe('Recruitment Feature', () => {

  const login = new LoginPage()
  const recruitment = new RecruitmentPage()

  beforeEach(() => {
    login.visit()
    login.login('Admin', 'admin123')

    cy.intercept('GET', '**/recruitment/**').as('recruitmentAPI')

    recruitment.openRecruitment()
  })

  it('TC01 Open Recruitment', () => {
    cy.url().should('include', 'recruitment')
  })

  it('TC02 Search Candidate', () => {
    recruitment.searchCandidate('John')
    recruitment.clickSearch()
  })

  it('TC03 Search Invalid Candidate', () => {
    recruitment.searchCandidate('ZZZZZZ')
    recruitment.clickSearch()
  })

  it('TC04 Filter Vacancy', () => {
    cy.contains('Search').click()
  })

  it('TC05 Filter Hiring Manager', () => {
    cy.contains('Search').click()
  })

  it('TC06 Filter Status', () => {
    cy.contains('Search').click()
  })

  it('TC07 Reset Filter', () => {
    recruitment.clickReset()
  })

  it('TC08 Verify Recruitment API', () => {
    cy.wait('@recruitmentAPI')
  })
})