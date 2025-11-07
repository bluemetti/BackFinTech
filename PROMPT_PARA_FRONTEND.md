# 📋 Informações para Integração com o Frontend

**Copie e cole isto no chat do Copilot do repositório FrontFinTech:**

---

## Preciso integrar com a API de financiamentos

A API já está rodando em `http://localhost:3001`

### Endpoints disponíveis:

```
GET    /financings       - Lista todos os financiamentos
GET    /financings/:id   - Busca um financiamento por ID (ex: /financings/f-001)
POST   /financings       - Cria novo financiamento
PUT    /financings/:id   - Atualiza um financiamento
DELETE /financings/:id   - Remove um financiamento
```

### Interface TypeScript:

```typescript
interface Financing {
  id: string;
  customer: string;
  amount: number;
  status: 'pending' | 'approved' | 'signed' | 'rejected';
  termMonths: number;
  createdAt: string;
}
```

### Para criar um novo financiamento (POST /financings):

```json
{
  "customer": "Nome do Cliente",
  "amount": 50000,
  "termMonths": 24,
  "status": "pending"
}
```

Campos obrigatórios: `customer`, `amount`, `termMonths`
Campo opcional: `status` (padrão é "pending")

### Exemplo de resposta da API (GET /financings):

```json
[
  {
    "id": "f-001",
    "customer": "João Silva",
    "amount": 45000,
    "status": "pending",
    "termMonths": 60,
    "createdAt": "2025-11-01T10:00:00.000Z"
  },
  {
    "id": "f-002",
    "customer": "Maria Souza",
    "amount": 120000,
    "status": "approved",
    "termMonths": 84,
    "createdAt": "2025-10-28T14:30:00.000Z"
  }
]
```

### Status possíveis:
- `pending` - Pendente
- `approved` - Aprovado
- `signed` - Assinado
- `rejected` - Rejeitado

### Requisitos técnicos:

1. Instalar axios: `npm install axios`
2. CORS já está configurado no backend (aceita qualquer origem)
3. A API retorna 8 financiamentos mock por padrão
4. Criar service layer com axios para as chamadas
5. Criar páginas para listar e criar financiamentos

### Estrutura sugerida:

```
src/
├── types/
│   └── financing.ts           # Interface Financing
├── services/
│   ├── api.ts                 # Config axios (baseURL: http://localhost:3001)
│   └── financingService.ts    # Funções getAll, create, update, delete
└── pages/
    └── financings/
        ├── FinancingList.tsx  # Lista com tabela
        └── NewFinancing.tsx   # Formulário criar novo
```

### Exemplo de service:

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export const financingService = {
  getAll: async () => {
    const response = await api.get('/financings');
    return response.data;
  },
  // ... outros métodos
};
```

---

**Por favor, crie a integração com esta API seguindo as especificações acima.**
