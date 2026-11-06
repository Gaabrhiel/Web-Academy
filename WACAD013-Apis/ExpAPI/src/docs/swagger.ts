
import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API da Loja Virtual - Web Academy",
      version: "1.0.0",
      description:
        "Documentação da API desenvolvida nos Labs 01, 02, 03 e 04."
    },
    servers: [
      {
        url: "http://127.0.0.1:3000",
        description: "Servidor local"
      }
    ],
    tags: [
      {
        name: "Auth",
        description: "Autenticação de usuários"
      },
      {
        name: "Users",
        description: "Gerenciamento de usuários"
      },
      {
        name: "Products",
        description: "Gerenciamento de produtos"
      },
      {
        name: "Cart",
        description: "Carrinho de compras"
      }
    ],
    components: {
      securitySchemes: {
        sessionAuth: {
          type: "apiKey",
          in: "cookie",
          name: "expapi.sid",
          description: "Cookie de sessão obtido após o login."
        }
      }
    }
  },
  apis: ["./src/docs/*.ts"]
};

export const swaggerSpec = swaggerJsdoc(options);
