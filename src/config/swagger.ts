import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Backend de Financiamento - Backoffice',
      version: '1.0.0',
      description: 'API simples para gerenciamento de financiamentos com dados mock ou MongoDB',
      contact: {
        name: 'Equipe de Backoffice - Financiamento',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Servidor de desenvolvimento',
      },
    ],
    components: {
      schemas: {
        Financing: {
          type: 'object',
          required: ['customer', 'amount', 'status', 'termMonths'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID do financiamento',
              example: '1',
            },
            customer: {
              type: 'string',
              description: 'Nome do cliente',
              example: 'João Silva',
            },
            amount: {
              type: 'number',
              description: 'Valor do financiamento',
              example: 50000,
            },
            status: {
              type: 'string',
              enum: ['pending', 'approved', 'active', 'completed', 'rejected', 'cancelled'],
              description: 'Status do financiamento',
              example: 'approved',
            },
            termMonths: {
              type: 'number',
              description: 'Prazo em meses',
              example: 24,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de criação',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de atualização',
            },
          },
        },
        FinancingInput: {
          type: 'object',
          required: ['customer', 'amount', 'status', 'termMonths'],
          properties: {
            customer: {
              type: 'string',
              description: 'Nome do cliente',
              example: 'Maria Souza',
            },
            amount: {
              type: 'number',
              description: 'Valor do financiamento',
              example: 75000,
            },
            status: {
              type: 'string',
              enum: ['pending', 'approved', 'active', 'completed', 'rejected', 'cancelled'],
              description: 'Status do financiamento',
              example: 'pending',
            },
            termMonths: {
              type: 'number',
              description: 'Prazo em meses',
              example: 36,
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Mensagem de erro',
              example: 'Financiamento não encontrado',
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Financings',
        description: 'Operações CRUD de financiamentos',
      },
      {
        name: 'Health',
        description: 'Status do servidor',
      },
    ],
  },
  apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
