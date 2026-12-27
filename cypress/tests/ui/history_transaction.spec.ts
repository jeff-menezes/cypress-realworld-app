describe('Feature de Visualizar Histórico de Transações', () => {
 
 const selectorsList = {  
    baseUrl: "http://localhost:3000",  
    userNameField: "[name='username']",
    registerPasswordField: "[name='password']",
    loginButton: "[type='submit']",
    homeConfirmation: "[data-test='sidenav-home']",
    nextButton: "[data-test='user-onboarding-next']",
    bankNameField: "[placeholder='Bank Name']",
    routingField: "[name='routingNumber']",
    accountNumberField:"[placeholder='Account Number']",
    doneButton: "[data-test='user-onboarding-next']",
    saveButton: "[type='submit']",
    historyButton: "[href='/personal']",
    historyConfirmation: ".MuiListSubheader-sticky"

  }

  it('Visualizar histórico de transações com sucesso', () => { 
    cy.visit (selectorsList.baseUrl)
    cy.get(selectorsList.userNameField).type("mario2")
    cy.get(selectorsList.registerPasswordField).type("mario2")
    cy.get(selectorsList.loginButton).click()
    cy.get(selectorsList.homeConfirmation).contains("Home")
    cy.get(selectorsList.historyButton).click()
    cy.get(selectorsList.historyConfirmation).contains("Personal")

  });


});

