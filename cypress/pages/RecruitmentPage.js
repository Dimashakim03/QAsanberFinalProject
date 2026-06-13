class RecruitmentPage {

  recruitmentMenu = 'a[href*="recruitment"]'

  openRecruitment() {
    cy.get(this.recruitmentMenu).click()
  }

  searchCandidate(name) {
    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .clear()
      .type(name)
  }

  clickSearch() {
    cy.contains('button', 'Search').click()
  }

  clickReset() {
    cy.contains('button', 'Reset').click()
  }
}

export default RecruitmentPage