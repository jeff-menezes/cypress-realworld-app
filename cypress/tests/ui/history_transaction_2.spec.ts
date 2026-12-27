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
    historyConfirmation: ".MuiListSubheader-sticky",
    noTransactionConfirmation: ".css-mpyo7s-MuiTypography-root"

  }

  it('Tentar visualizar o histórico de transações de um usuário sem transações anteriores', () => { 
    cy.visit (selectorsList.baseUrl)
    cy.get(selectorsList.userNameField).type("bili")
    cy.get(selectorsList.registerPasswordField).type("bili")
    cy.get(selectorsList.loginButton).click()
    cy.get(selectorsList.homeConfirmation).contains("Home")
    cy.get(selectorsList.historyButton).click()
    cy.get(selectorsList.historyConfirmation).contains("Personal")
    cy.get(selectorsList.noTransactionConfirmation).contains("No Transactions")

  });


});

