class DirectoryPage {

  menuDirectory = 'a[href*="directory"]'
  employeeName = 'input[placeholder="Type for hints..."]'
  searchButton = 'button[type="submit"]'
  resetButton = 'button[type="button"]'

  openDirectory() {
    cy.get(this.menuDirectory).click()
  }

  searchEmployee(name) {
    cy.get(this.employeeName).first().clear().type(name)
  }

  clickSearch() {
    cy.get(this.searchButton).click()
  }

  clickReset() {
    cy.contains('button', 'Reset').click()
  }
}

export default DirectoryPage