import { faker } from '@faker-js/faker';

describe('API - Listar todos os produtos', () => {

  const nome = faker.person.firstName();
  const sobrenome = faker.person.lastName();
  const email = faker.internet.email(nome, sobrenome);

  context('Criar usuário', () => {
    it('Com dados válidos', () => {
      cy.request({
        method: 'POST',
        url: 'api/createAccount',
        form: true,
        body: {
          name: nome,
          email: email,
          password: 'senha123',
          title: 'Mr',
          birth_date: '01',
          birth_month: 'Janeiro',
          birth_year: '1990',
          firstname:nome,
          lastname: sobrenome,
          company: 'Teste Ltda',
          address1: 'Rua Teste',
          address2: 'Apto 101',
          country: 'Canada',
          zipcode: '12345-678',
          state: 'SP',
          city: 'São Paulo',
          mobile_number: '11987654321'
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.include('User created!')
        cy.log(response.body);
      });
    });

    it('Pesquisar usuário', () => {
      cy.request({
        method: 'GET',
        url: `api/getUserDetailByEmail?email=${email}`,
        form: true,
      }).then((response) => {
        expect(response.status).to.eq(200);
        cy.log(response.body);
      });
    });
  })

  context('Verificar login', () => {
    it('Com email e senha validos', () => {
      cy.request({
        method: 'POST',
        url: 'api/verifyLogin',
        form: true,
        body: {
          email: email,
          password: 'senha123'
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.include('User exists!')
        cy.log(response.body);
      });
    });

    it('Sem parâmetros', () => {
      cy.request({
        method: 'POST',
        url: 'api/verifyLogin',
        form: true,

      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.include('Bad request, email or password parameter is missing in POST request.')
        cy.log(response.body);
      });
    });

    it('Com email e senha invalidos', () => {
      cy.request({
        method: 'POST',
        url: 'api/verifyLogin',
        form: true,
        body: {
          email: 'usuario@teste.com',
          password: 'senha123'
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.include('User not found!')
        cy.log(response.body);
      });
    });

    it('Deletar login', () => {
      cy.request({
        method: 'DELETE',
        url: 'api/verifyLogin',
        form: true,
 
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.include('This request method is not supported.')
        cy.log(response.body);
      });
    });

  })

  context('Listar Produtos', () => {
      it('Deve retornar todos os produtos', () => {
        cy.request({
          method: 'GET',
          url: 'api/productsList',
          headers: {
            Accept: 'application/json'
          }
        }).then((response) => {
          expect(response.status).to.eq(200)
          cy.log(response.body)
        })
      })

      it('Post na lista de produtos', () => {
        cy.request({
          method: 'POST',
          url: 'api/productsList',
          failOnStatusCode: false // Isso permite testar respostas de erro
        }).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.include('This request method is not supported.')
          cy.log(response.body)
        });

        
      });
        
      it('Listar Brands', () => {
        cy.request({
          method: 'GET',
          url: 'api/brandsList',
          headers: {
            Accept: 'application/json'
          }
        }).then((response) => {
          expect(response.status).to.eq(200);
          cy.log(response.body);
        });
      })

      it('PUT na Listar Brands', () => {
        cy.request({
          method: 'PUT',
          url: 'api/brandsList',
          headers: {
            Accept: 'application/json'
          }
        }).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.include('This request method is not supported.')
          cy.log(response.body);
        });
      })

  })

  context('Pesquisar Produtos', () => {

    const testCases = [
      { searchTerm: 'top', description: 'Produtos contendo "top"' },
      { searchTerm: 'tshirt', description: 'Produtos contendo "tshirt"' },
      { searchTerm: 'jeans', description: 'Produtos contendo "jeans"' }
    ];

    testCases.forEach(({ searchTerm, description }) => {
      it(description, () => {
          cy.request({
            method: 'POST',
            url: 'api/searchProduct',
            form: true, // Indica que estamos enviando dados de formulário
            body: {
              search_product: searchTerm
            }
          }).then((response) => {
            // Verifica o código de status
            expect(response.status).to.eq(200);
            cy.log(response.body);
          });
        });
    });
    
  })

  context('Pesquisar produtos sem parâmetros', () => {
    it('Sem parâmetros', () => {
      cy.request({
        method: 'POST',
        url: 'api/searchProduct',
        form: true, // Indica que estamos enviando dados de formulário
      }).then((response) => {
        // Verifica o código de status
        expect(response.status).to.eq(200);
        expect(response.body).to.include('Bad request, search_product parameter is missing in POST request.')
        cy.log(response.body);
      });
    });

  })







})