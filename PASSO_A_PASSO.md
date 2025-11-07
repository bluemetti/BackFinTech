# 🎯 Passo a Passo: Como Consumir a API no Frontend

## ⚡ Início Rápido (5 minutos)

### Passo 1: Inicie o Backend
```bash
cd /workspaces/BackFinTech
npm run dev
```

✅ Você verá:
```
📦 Using MOCK database
🚀 Server running on port 3001
🚀 Mock Mode: ON
```

---

### Passo 2: Teste se está funcionando

Abra o navegador em: **http://localhost:3001/financings**

Você deve ver um JSON com 8 financiamentos. Se ver isso, está funcionando! ✅

---

### Passo 3: No seu Frontend (FrontFinTech)

#### 3.1 - Crie a pasta de serviços
```bash
cd /caminho/do/seu/FrontFinTech
mkdir -p src/services
```

#### 3.2 - Crie o arquivo do serviço da API

Crie o arquivo: `src/services/api.ts`

```typescript
import axios from 'axios';

// Configure a URL base da API
const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export default api;
```

#### 3.3 - Crie o serviço de financiamentos

Crie o arquivo: `src/services/financingService.ts`

```typescript
import api from './api';

// Tipo do financiamento
export interface Financing {
  _id: string;
  customer: string;
  amount: number;
  status: 'pending' | 'approved' | 'active' | 'completed' | 'rejected' | 'cancelled';
  termMonths: number;
  createdAt: string;
  updatedAt: string;
}

// Tipo para criar financiamento
export interface CreateFinancing {
  customer: string;
  amount: number;
  status?: string;
  termMonths: number;
}

// Funções para consumir a API
export const financingService = {
  // Buscar todos os financiamentos
  getAll: async (): Promise<Financing[]> => {
    const response = await api.get('/financings');
    return response.data;
  },

  // Buscar um financiamento por ID
  getById: async (id: string): Promise<Financing> => {
    const response = await api.get(`/financings/${id}`);
    return response.data;
  },

  // Criar novo financiamento
  create: async (data: CreateFinancing): Promise<Financing> => {
    const response = await api.post('/financings', data);
    return response.data;
  },

  // Atualizar financiamento
  update: async (id: string, data: Partial<CreateFinancing>): Promise<Financing> => {
    const response = await api.put(`/financings/${id}`, data);
    return response.data;
  },

  // Deletar financiamento
  delete: async (id: string): Promise<void> => {
    await api.delete(`/financings/${id}`);
  },
};
```

---

### Passo 4: Use no seu componente React

Exemplo de componente para listar financiamentos:

Crie: `src/pages/Financings.tsx`

```typescript
import { useEffect, useState } from 'react';
import { financingService, Financing } from '../services/financingService';

export function Financings() {
  const [financings, setFinancings] = useState<Financing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFinancings();
  }, []);

  const loadFinancings = async () => {
    try {
      setLoading(true);
      const data = await financingService.getAll();
      setFinancings(data);
    } catch (error) {
      console.error('Erro ao carregar financiamentos:', error);
      alert('Erro ao carregar financiamentos!');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja deletar este financiamento?')) return;

    try {
      await financingService.delete(id);
      loadFinancings(); // Recarrega a lista
    } catch (error) {
      alert('Erro ao deletar!');
    }
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div>
      <h1>Financiamentos</h1>
      
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Valor</th>
            <th>Prazo</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {financings.map((financing) => (
            <tr key={financing._id}>
              <td>{financing.customer}</td>
              <td>R$ {financing.amount.toLocaleString('pt-BR')}</td>
              <td>{financing.termMonths} meses</td>
              <td>{financing.status}</td>
              <td>
                <button onClick={() => handleDelete(financing._id)}>
                  Deletar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

### Passo 5: Instale o Axios (se ainda não tiver)

```bash
npm install axios
```

---

### Passo 6: Adicione a rota no seu App

```typescript
import { Financings } from './pages/Financings';

// No seu router:
<Route path="/financings" element={<Financings />} />
```

---

## 🎨 Exemplo de Formulário para Criar Financiamento

Crie: `src/pages/NewFinancing.tsx`

```typescript
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { financingService } from '../services/financingService';

export function NewFinancing() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer: '',
    amount: 0,
    termMonths: 12,
    status: 'pending',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await financingService.create(formData);
      alert('Financiamento criado com sucesso!');
      navigate('/financings');
    } catch (error) {
      alert('Erro ao criar financiamento!');
    }
  };

  return (
    <div>
      <h1>Novo Financiamento</h1>
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Cliente:</label>
          <input
            type="text"
            value={formData.customer}
            onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
            required
          />
        </div>

        <div>
          <label>Valor:</label>
          <input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            required
          />
        </div>

        <div>
          <label>Prazo (meses):</label>
          <input
            type="number"
            value={formData.termMonths}
            onChange={(e) => setFormData({ ...formData, termMonths: Number(e.target.value) })}
            required
          />
        </div>

        <div>
          <label>Status:</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="pending">Pendente</option>
            <option value="approved">Aprovado</option>
            <option value="active">Ativo</option>
          </select>
        </div>

        <button type="submit">Criar Financiamento</button>
      </form>
    </div>
  );
}
```

---

## 📋 Resumo dos Arquivos que Você Vai Criar:

```
FrontFinTech/
└── src/
    ├── services/
    │   ├── api.ts                    # ← Configuração do axios
    │   └── financingService.ts       # ← Funções para consumir API
    └── pages/
        ├── Financings.tsx            # ← Lista de financiamentos
        └── NewFinancing.tsx          # ← Formulário criar novo
```

---

## 🔍 Testando

1. **Backend rodando**: `npm run dev` (porta 3001)
2. **Frontend rodando**: `npm run dev` (porta 5173 ou 3000)
3. **Acesse**: http://localhost:5173/financings

---

## 🐛 Problemas Comuns

### ❌ Erro de CORS
Se der erro de CORS, verifique se o backend está configurado:
- No arquivo `.env` do BackFinTech, deve ter:
  ```
  CORS_ORIGIN=http://localhost:5173
  ```
- Se seu frontend roda em outra porta, mude para ela (ex: 3000)

### ❌ Não conecta na API
- Verifique se o backend está rodando: http://localhost:3001/financings
- Verifique se o `baseURL` está correto no `api.ts`

### ❌ Erro ao criar financiamento
- Todos os campos são obrigatórios: `customer`, `amount`, `termMonths`
- `amount` e `termMonths` devem ser números

---

## ✅ Checklist Final

- [ ] Backend rodando na porta 3001
- [ ] Axios instalado no frontend (`npm install axios`)
- [ ] Arquivo `src/services/api.ts` criado
- [ ] Arquivo `src/services/financingService.ts` criado
- [ ] Componente de listagem criado
- [ ] Testado no navegador

---

## 🎯 Próximos Passos

Depois que estiver funcionando, você pode:
- ✨ Adicionar loading states
- 🎨 Melhorar o CSS/styling
- 📊 Adicionar filtros e busca
- 📈 Criar dashboard com estatísticas
- 🔄 Adicionar paginação

---

**Dúvidas?** Me chame que eu te ajudo! 🚀
