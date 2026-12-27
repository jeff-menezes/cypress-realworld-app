describe('Feature de enviar dinheiro', () => {
 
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
    transactionButtonNew: "[href='/transaction/new']",
    choosePerson: ".css-konndc-MuiListItemText-root", 
    amountField: "[name='amount']",
    noteField: "[placeholder='Add a note']",
    payButton: "[data-test='transaction-create-submit-payment']",
    paydConfirmation: ".MuiGrid-spacing-xs-3"


  }
//essa automação é relativa ao primeiro caso de teste, porém, para o segundo não é necessário executar pois o site envia dinheiro mesmo sem saldo em conta
  it('Deve enviar dinheiro com saldo suficiente com sucesso', () => { 
    cy.visit (selectorsList.baseUrl)
    cy.get(selectorsList.userNameField).type("mario2")
    cy.get(selectorsList.registerPasswordField).type("mario2")
    cy.get(selectorsList.loginButton).click()
    cy.get(selectorsList.homeConfirmation).contains("Home")
    cy.get(selectorsList.transactionButtonNew).click()
    cy.get(selectorsList.choosePerson).first().click()
    cy.get(selectorsList.amountField).type("200")
    cy.get(selectorsList.noteField).type("Pagando dívida")
    cy.get(selectorsList.payButton).click()
    cy.get(selectorsList.paydConfirmation).contains("Paid")

  });


});

