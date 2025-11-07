# 🏦 Backend de Financiamento - Backoffice FinTech

API RESTful simples para gerenciamento de financiamentos no backoffice de uma plataforma FinTech.

## 📋 Funcionalidades

- **CRUD completo de financiamentos**: Criar, listar, atualizar e deletar financiamentos
- **Modo Mock**: Dados fictícios em memória para desenvolvimento sem banco de dados
- **Modo Database**: Integração com MongoDB pronta para uso
- **Documentação Swagger**: Interface interativa para testar a API
- **TypeScript**: Tipagem completa para maior segurança
- **CORS configurado**: Pronto para integração com frontend

## 🚀 Como usar

### 1. Instalação

```bash
npm install
```

### 2. Configuração

O arquivo `.env` já está configurado com valores padrão:

```env
# Modo Mock (dados em memória - padrão)
USE_MOCK_DB=true

# Ou modo Database (MongoDB)
# USE_MOCK_DB=false
# MONGODB_URI=mongodb://localhost:27017/fintech_financing

PORT=3001
CORS_ORIGIN=http://localhost:5173
```

### 3. Iniciar o servidor

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3001`

## 📚 Documentação da API

Acesse `http://localhost:3001/api-docs` para ver a documentação interativa Swagger.

### Endpoints disponíveis

- **GET** `/financings` - Lista todos os financiamentos
- **GET** `/financings/:id` - Busca um financiamento específico
- **POST** `/financings` - Cria um novo financiamento
- **PUT** `/financings/:id` - Atualiza um financiamento
- **DELETE** `/financings/:id` - Remove um financiamento
- **GET** `/health` - Status do servidor

### Exemplo de Financiamento

```json
{
  "_id": "1",
  "customer": "João Silva",
  "amount": 50000,
  "status": "approved",
  "termMonths": 24,
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

### Status possíveis

- `pending` - Aguardando aprovação
- `approved` - Aprovado
- `active` - Ativo
- `completed` - Concluído
- `rejected` - Rejeitado
- `cancelled` - Cancelado

## 🔧 Modo Mock vs Database

### Modo Mock (USE_MOCK_DB=true)

- 8 financiamentos fictícios pré-carregados
- Dados em memória (perdidos ao reiniciar)
- Ideal para desenvolvimento e testes
- Não precisa de MongoDB instalado

### Modo Database (USE_MOCK_DB=false)

- Conecta ao MongoDB
- Dados persistentes
- Pronto para produção
- Requer MongoDB rodando

## 🗂️ Estrutura do Projeto

```
src/
├── config/          # Configurações (swagger, env)
├── controllers/     # Controladores de rotas
├── models/          # Modelos do MongoDB
├── routes/          # Definição de rotas
├── services/        # Lógica de negócio
│   └── mock/        # Serviço de dados mock
├── middleware/      # Middlewares (error handler)
├── types/           # Tipos TypeScript
├── app.ts           # Configuração do Express
└── server.ts        # Inicialização do servidor
```

## ��️ Scripts disponíveis

```bash
npm run dev      # Inicia em modo desenvolvimento com hot-reload
npm run build    # Compila TypeScript para JavaScript
npm start        # Inicia servidor em produção (após build)
```

## 🔗 Integração com Frontend

Este backend está pronto para integração com o frontend: https://github.com/bluemetti/FrontFinTech

Configure o CORS_ORIGIN no `.env` para o endereço do seu frontend.

## 📝 Dados Mock

O modo mock inclui 8 financiamentos de exemplo:

1. João Silva - R$ 50.000 (Aprovado)
2. Maria Souza - R$ 75.000 (Ativo)
3. Carlos Pereira - R$ 120.000 (Pendente)
4. Ana Costa - R$ 35.000 (Concluído)
5. Pedro Santos - R$ 90.000 (Aprovado)
6. Juliana Oliveira - R$ 60.000 (Ativo)
7. Roberto Lima - R$ 45.000 (Rejeitado)
8. Fernanda Alves - R$ 85.000 (Pendente)

## 📦 Tecnologias

- **Node.js** + **TypeScript**
- **Express.js** - Framework web
- **MongoDB** + **Mongoose** - Banco de dados (opcional)
- **Swagger** - Documentação da API
- **tsx** - Execução TypeScript em desenvolvimento

---

**Equipe**: Backoffice - Subequipe de Financiamento
