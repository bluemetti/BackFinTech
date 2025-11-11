# Backoffice de Financiamentos (Backend)

API REST feita em Node.js/Express + TypeScript para o modulo administrativo de financiamentos. Todas as rotas de negocio agora estao protegidas por autenticacao JWT e so podem ser usadas por usuarios com perfil `admin`, garantindo que essa parte do projeto esteja completa dentro do escopo de BackOffice.

## Principais recursos
- CRUD completo de financiamentos com modo **Mock** (memoria) ou **MongoDB**.
- Documentacao Swagger em `/api-docs` com suporte a Bearer Token.
- Middleware de autenticacao/ autorizacao (JWT ou verificacao via servico de Cadastro/SSO).
- Camada de servicos tipada e separacao clara entre controllers, routes e models.
- Pronto para integrar com o frontend BackOffice (`FrontFinTech`).

## Requisitos
- Node.js 18+
- npm ou yarn
- MongoDB (apenas se `USE_MOCK_DB=false`; o time de Backoffice trabalha oficialmente em modo mock, então o banco real é opcional e fora do escopo do grupo)

## Setup rapido
1. Instale dependencias
   ```bash
   npm install
   ```
2. Copie o arquivo de ambiente
   ```bash
   cp .env.example .env
   ```
3. Ajuste as variaveis conforme necessidade (detalhes logo abaixo).
4. Suba o servidor
   ```bash
   npm run dev
   # ou build + start
   npm run build && npm start
   ```
5. Teste em `http://localhost:3001/health` e acesse a doc em `http://localhost:3001/api-docs`.

## Variaveis de ambiente importantes
```
# Server
PORT=3001
NODE_ENV=development

# Banco
MONGODB_URI=mongodb://localhost:27017/fintech_financing
USE_MOCK_DB=true                 # true = dados em memoria

# Autenticacao
JWT_SECRET=backoffice-local-secret   # obrigatorio se USE_MOCK_SERVICES=false
AUTH_SERVICE_URL=http://localhost:3000   # endpoint do time de Cadastro (opcional)
USE_MOCK_SERVICES=true              # true = aceita tokens mock

# CORS
CORS_ORIGIN=http://localhost:5173
```

> **Como funciona:**  
> - Em producao, defina `USE_MOCK_SERVICES=false` e garanta que `JWT_SECRET` seja o mesmo usado pelo servico de Cadastro (ou configure `AUTH_SERVICE_URL` para que a validacao seja feita remotamente em `/auth/verify`).  
> - Em desenvolvimento voce pode deixar `USE_MOCK_SERVICES=true` para usar tokens fixos sem depender de outro time.

### Tokens para desenvolvimento (mock)
Com `USE_MOCK_SERVICES=true` o middleware aceita os tokens abaixo:

| Perfil | Token                          | Permissoes                                   |
|--------|--------------------------------|----------------------------------------------|
| Admin  | `mock-admin-token`             | CRUD completo de financiamentos               |
| Client | `mock-client-token`            | Bloqueado no backoffice (retorna 403)         |

Envie o token no header:
```
Authorization: Bearer mock-admin-token
```

### Gerando um JWT real
Quando precisar testar com o mesmo segredo do time de Cadastro:
```bash
node -e "console.log(require('jsonwebtoken').sign(
  { sub: 'admin-123', name: 'Admin Backoffice', role: 'admin' },
  process.env.JWT_SECRET || 'backoffice-local-secret',
  { expiresIn: '1h' }
))"
```
Use o token gerado no header Authorization. Se estiver usando o servico oficial de Cadastro/SSO, basta consumir o endpoint de login do outro time e reutilizar o token devolvido.

## Seguranca e permissoes
- Toda rota ` /financings` agora exige **Bearer Token valido** e perfil `admin`.
- Tokens invalidos/ausentes retornam `401 Unauthorized`.
- Tokens validos com papel diferente de `admin` recebem `403 Forbidden`, alinhado a regra global do projeto (clientes nao acessam o BackOffice).
- O middleware `AuthService` aceita tres modos:
  1. **Mock** (`USE_MOCK_SERVICES=true`): tokens fixos para desenvolvimento rapido;
  2. **JWT local** (`JWT_SECRET` definido): validacao direta usando o mesmo segredo do servico de Cadastro;
  3. **Servico externo** (`AUTH_SERVICE_URL`): o token e verificado pelo endpoint `/auth/verify` do time de Cadastro.

## Endpoints principais
| Metodo | Rota               | Descricao                                  | Protegido |
|--------|-------------------|--------------------------------------------|-----------|
| GET    | `/health`         | Status do servico                          | nao       |
| GET    | `/financings`     | Lista financiamentos                       | sim (admin) |
| GET    | `/financings/:id` | Detalha um financiamento                    | sim (admin) |
| POST   | `/financings`     | Cria um financiamento                      | sim (admin) |
| PUT    | `/financings/:id` | Atualiza um financiamento                   | sim (admin) |
| DELETE | `/financings/:id` | Remove um financiamento                     | sim (admin) |

> A documentacao completa (com exemplos e schemas) fica em `/api-docs`.

## Estrutura do projeto
```
src/
  config/          # env, database e swagger
  controllers/     # camada HTTP
  middleware/      # auth, error handler
  models/          # schemas Mongoose
  routes/          # definicao das rotas
  services/        # regras de negocio + integracao mock/db
  types/           # DTOs e augmentations
  app.ts           # instancia o Express
  server.ts        # bootstrap
```

## Fluxo esperado no ecossistema
1. O usuario autentica no servico de Cadastro (SSO) e recebe um JWT.
2. O frontend do BackOffice envia esse token no header `Authorization: Bearer <token>`.
3. O backend valida o token (mock/JWT local/servico externo) e verifica o papel (`admin`).
4. So entao libera o acesso as rotas de financiamento.

## Dicas / proximos passos
- Configure `AUTH_SERVICE_URL` assim que o time de Cadastro publicar o endpoint `/auth/verify`.
- Integre com o servico de Engajamento via `ENGAGEMENT_SERVICE_URL` quando a API estiver disponivel (ja existe a env).
- Publique esta API na Render ou Vercel seguindo os scripts `npm run build && npm start`.

---
Qualquer duvida sobre credenciais, JWT ou integracao com outros times, consulte este README ou alinhe com o time de Cadastro - o BackOffice ja esta pronto para validar tokens reais.
