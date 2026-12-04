describe('Feature de Login e Cadastro', () => {
 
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
    invalidLoginMessage: "[role='alert']",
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

  it('Deve fazer login com um usuário válido', () => {
    cy.visit (selectorsList.baseUrl)
    cy.get(selectorsList.userNameField).type("mario2")
    cy.get(selectorsList.registerPasswordField).type("mario2")
    cy.get(selectorsList.loginButton).click()
    cy.get(selectorsList.homeConfirmation).contains("Home")
    
  });

  it('Deve exibir uma mensagem de erro ao fazer login com credenciais inválidas', () => {
    cy.visit (selectorsList.baseUrl)
    cy.get(selectorsList.userNameField).type("mariox")
    cy.get(selectorsList.registerPasswordField).type("mariox")
    cy.get(selectorsList.loginButton).click()
    cy.get(selectorsList.invalidLoginMessage).contains("invalid")

  });

  it('Deve exibir mensagens de erro ao tentar registrar um novo usuário sem preencher todas as informações obrigatórias', () => {
    cy.visit (selectorsList.baseUrl)
    cy.get(selectorsList.signUpButton).click()
    cy.get(selectorsList.firstNameField).type("mario")
    cy.get(selectorsList.userNameField).type("mario2")
    cy.get(selectorsList.registerPasswordField).type("mario2")
    cy.get(selectorsList.registerPasswordConfirm).type("mario2")
    cy.get(selectorsList.registerButtonInvalid).should('be.disabled')
  });

});

