import { faker } from '@faker-js/faker';

describe('Suite de testes Automation Exercise', () => {

  const nome = faker.person.firstName();
  const sobrenome = faker.person.lastName();
  const email = faker.internet.email(nome, sobrenome);
  const empresa = faker.company.name();
  const endereco1 = faker.location.streetAddress();
  const endereco2 = faker.location.secondaryAddress();
  
  it('Registrar Usuário', () => {
    cy.visit('login')

    cy.get('[data-qa="signup-name"]').click().type(nome + ' ' + sobrenome)
    cy.get('[data-qa="signup-email"]').click().type(email)
    cy.get('[data-qa="signup-button"]').click()

    // radio button Title
    cy.get('#uniform-id_gender1').click()

    cy.get('[data-qa="password"]').click().type('SenhaSegura123')
    cy.get('[data-qa="days"]').select('1')
    cy.get('[data-qa="months"]').select('January')
    cy.get('[data-qa="years"]').select('2000')

    // Address Information
    cy.get('#first_name').click().type(nome)
    cy.get('#last_name').click().type(sobrenome)
    cy.get('#company').click().type(empresa)
    cy.get('#address1').click().type(endereco1)
    cy.get('#address2').click().type(endereco2)
    cy.get('#country').select('Canada')
    cy.get('#state').click().type('São Paulo')
    cy.get('#city').click().type('São Paulo')
    cy.get('#zipcode').click().type('12345-678')
    cy.get('#mobile_number').click().type('11987654321')

    // Criar conta
    cy.get('[data-qa="create-account"]')
      .should('have.text', 'Create Account')
      .click()

    // Valida se está na página /account_created e se o texto está correto
    cy.url().should('include', '/account_created')
    cy.get('[data-qa="account-created"]')
      .should('be.visible')
      .and('have.text', 'Account Created!')

    cy.contains('.btn-primary', 'Continue').click();

  })

  it('Realizar Login', () => {

    cy.visit('login')

    cy.get('[data-qa="login-email"]').type(email)
    cy.get('[data-qa="login-password"]').type('SenhaSegura123')
    cy.get('[data-qa="login-button"]').click()

    cy.wait(2000)

    cy.get('a')
      .invoke('text')
      .should('include', nome + ' ' + sobrenome);


  });


})