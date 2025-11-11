import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Backend de Financiamento e Produtos- Backoffice',
      version: '1.0.0',
      description: 'API simples para gerenciamento de financiamentos e produtos com dados mock ou MongoDB',
      contact: {
        name: 'Equipe de Backoffice - Financiamento e Produtos',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Servidor de desenvolvimento',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Token gerado pelo servico de Cadastro (SSO)'
        }
      },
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
              example: 'Joao Silva',
            },
            amount: {
              type: 'number',
              description: 'Valor do financiamento',
              example: 50000,
            },
            status: {
              type: 'string',
              enum: ['pending', 'approved', 'rejected', 'signed'],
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
              description: 'Data de criacao',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de atualizacao',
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
              enum: ['pending', 'approved', 'rejected', 'signed'],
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
        Product: {
          type: 'object',
          required: ['name', 'category', 'sku', 'price', 'stock'],
          properties: {
            id: { type: 'string', example: 'p-101' },
            name: { type: 'string', example: 'SUV Elite 2025' },
            category: { type: 'string', example: 'veiculos' },
            sku: { type: 'string', example: 'CAR-SUV-ELT-25' },
            status: {
              type: 'string',
              enum: ['available', 'out_of_stock', 'inactive'],
              example: 'available'
            },
            price: { type: 'number', example: 189900 },
            stock: { type: 'number', example: 12 },
            vendor: { type: 'string', example: 'AutoPrime Motors' },
            engagementRewardPoints: { type: 'number', example: 18000 },
            lastSaleDate: { type: 'string', format: 'date-time' },
            totalSales: { type: 'number', example: 37 },
            description: { type: 'string', example: 'SUV híbrido premium' }
          }
        },
        ProductInput: {
          type: 'object',
          required: ['name', 'category', 'sku', 'price', 'stock'],
          properties: {
            name: { type: 'string' },
            category: { type: 'string' },
            sku: { type: 'string' },
            status: { type: 'string', enum: ['available', 'out_of_stock', 'inactive'] },
            price: { type: 'number' },
            stock: { type: 'number' },
            vendor: { type: 'string' },
            description: { type: 'string' },
            imageUrl: { type: 'string' },
            engagementRewardPoints: { type: 'number' }
          }
        },
        Sale: {
          type: 'object',
          required: ['productId', 'productName', 'customer', 'quantity', 'unitPrice'],
          properties: {
            id: { type: 'string', example: 's-9001' },
            productId: { type: 'string', example: 'p-101' },
            productName: { type: 'string', example: 'SUV Elite 2025' },
            customer: { type: 'string', example: 'Marina Costa' },
            channel: { type: 'string', enum: ['online', 'store', 'marketplace'], example: 'store' },
            quantity: { type: 'number', example: 1 },
            unitPrice: { type: 'number', example: 189900 },
            discountPercent: { type: 'number', example: 5 },
            status: {
              type: 'string',
              enum: ['processing', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded'],
              example: 'delivered'
            },
            pointsEarned: { type: 'number', example: 20000 },
            pointsUsed: { type: 'number', example: 5000 },
            engagementStatus: { type: 'string', enum: ['pending', 'synced', 'error'] },
            saleDate: { type: 'string', format: 'date-time' },
            totalValue: { type: 'number', example: 180405 }
          }
        },
        SaleInput: {
          type: 'object',
          required: ['productId', 'productName', 'customer', 'quantity', 'unitPrice'],
          properties: {
            productId: { type: 'string' },
            productName: { type: 'string' },
            customer: { type: 'string' },
            channel: { type: 'string', enum: ['online', 'store', 'marketplace'] },
            quantity: { type: 'number' },
            unitPrice: { type: 'number' },
            discountPercent: { type: 'number' },
            status: { type: 'string' },
            pointsEarned: { type: 'number' },
            pointsUsed: { type: 'number' },
            engagementStatus: { type: 'string' },
            saleDate: { type: 'string', format: 'date-time' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Mensagem de erro',
              example: 'Financiamento nao encontrado',
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Financings',
        description: 'Operacoes CRUD de financiamentos',
      },
      {
        name: 'Products',
        description: 'Gestão de catálogo de produtos',
      },
      {
        name: 'Sales',
        description: 'Monitoramento de vendas e integração com pontos',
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
