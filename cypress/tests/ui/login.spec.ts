describe('Login com sucesso', () => {
 
 const selectorsList = {
    baseUrl: "http://localhost:3000",
    loginScreenConfirm: ".MuiTypography-h5",
    signUpButton: "[data-test='signup']",
    firstNameField: "[name='firstName']",
    lastNameField: "[name='lastName']",
    userNameField: "[name='username']",
    registerPasswordField: "[name='password']",
    registerPasswordConfirm: "[name='confirmPassword']",
    registerButton: "[type='submit']",
    loginButton: "[type='submit']",
    homeConfirmation: "[data-test='sidenav-home']",
    invalidLoginMessage: ".MuiAlert-message",
    registerButtonInvalid: "[type='submit']"

  }

  it('Deve registrar um novo usuário com informações válidas', () => {

    cy.visit (selectorsList.baseUrl)
    cy.get(selectorsList.loginScreenConfirm).contains("Sign in")//confirma que está na tela de login
    cy.get(selectorsList.signUpButton).click()
    cy.get(selectorsList.firstNameField).type("mario")
    cy.get(selectorsList.lastNameField).type("bigode")
    cy.get(selectorsList.userNameField).type("mario2")
    cy.get(selectorsList.registerPasswordField).type("mario2")
    cy.get(selectorsList.registerPasswordConfirm).type("mario2")
    cy.get(selectorsList.registerButton).click()
    cy.get(selectorsList.loginScreenConfirm).contains("Sign in")//confirma que cadastrou e voltou para tela de login
    
  })

  