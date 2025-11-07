# 🔌 Guia de Integração Frontend

## 📡 Consumindo o Backend no seu Frontend React

### 1️⃣ Configuração Inicial

#### Backend (já está pronto!)
```bash
# No BackFinTech
npm run dev
# Servidor rodando em http://localhost:3001
```

#### Frontend
No seu projeto **FrontFinTech**, configure a URL base da API:

```typescript
// src/config/api.ts (ou onde você preferir)
export const API_BASE_URL = 'http://localhost:3001';
```

---

## 2️⃣ Estrutura dos Dados

### Financiamento (interface TypeScript para o frontend)

```typescript
// src/types/financing.ts
export interface Financing {
  _id: string;
  customer: string;
  amount: number;
  status: 'pending' | 'approved' | 'active' | 'completed' | 'rejected' | 'cancelled';
  termMonths: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFinancingDTO {
  customer: string;
  amount: number;
  status?: 'pending' | 'approved' | 'active' | 'completed' | 'rejected' | 'cancelled';
  termMonths: number;
}
```

---

## 3️⃣ Service/API para consumir o backend

### Opção 1: Com Axios

```bash
npm install axios
```

```typescript
// src/services/financingService.ts
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { Financing, CreateFinancingDTO } from '../types/financing';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const financingService = {
  // Listar todos os financiamentos
  getAll: async (): Promise<Financing[]> => {
    const response = await api.get<Financing[]>('/financings');
    return response.data;
  },

  // Buscar financiamento por ID
  getById: async (id: string): Promise<Financing> => {
    const response = await api.get<Financing>(`/financings/${id}`);
    return response.data;
  },

  // Criar novo financiamento
  create: async (data: CreateFinancingDTO): Promise<Financing> => {
    const response = await api.post<Financing>('/financings', data);
    return response.data;
  },

  // Atualizar financiamento
  update: async (id: string, data: Partial<CreateFinancingDTO>): Promise<Financing> => {
    const response = await api.put<Financing>(`/financings/${id}`, data);
    return response.data;
  },

  // Deletar financiamento
  delete: async (id: string): Promise<void> => {
    await api.delete(`/financings/${id}`);
  },
};
```

### Opção 2: Com Fetch (nativo)

```typescript
// src/services/financingService.ts
import { API_BASE_URL } from '../config/api';
import { Financing, CreateFinancingDTO } from '../types/financing';

export const financingService = {
  // Listar todos
  getAll: async (): Promise<Financing[]> => {
    const response = await fetch(`${API_BASE_URL}/financings`);
    if (!response.ok) throw new Error('Erro ao buscar financiamentos');
    return response.json();
  },

  // Buscar por ID
  getById: async (id: string): Promise<Financing> => {
    const response = await fetch(`${API_BASE_URL}/financings/${id}`);
    if (!response.ok) throw new Error('Financiamento não encontrado');
    return response.json();
  },

  // Criar
  create: async (data: CreateFinancingDTO): Promise<Financing> => {
    const response = await fetch(`${API_BASE_URL}/financings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Erro ao criar financiamento');
    return response.json();
  },

  // Atualizar
  update: async (id: string, data: Partial<CreateFinancingDTO>): Promise<Financing> => {
    const response = await fetch(`${API_BASE_URL}/financings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Erro ao atualizar financiamento');
    return response.json();
  },

  // Deletar
  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/financings/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Erro ao deletar financiamento');
  },
};
```

---

## 4️⃣ Exemplos de uso em componentes React

### Lista de Financiamentos

```typescript
// src/pages/FinancingList.tsx
import { useState, useEffect } from 'react';
import { financingService } from '../services/financingService';
import { Financing } from '../types/financing';

export function FinancingList() {
  const [financings, setFinancings] = useState<Financing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFinancings();
  }, []);

  const loadFinancings = async () => {
    try {
      setLoading(true);
      const data = await financingService.getAll();
      setFinancings(data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar financiamentos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente deletar este financiamento?')) return;
    
    try {
      await financingService.delete(id);
      loadFinancings(); // Recarrega a lista
    } catch (err) {
      alert('Erro ao deletar financiamento');
    }
  };

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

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

### Criar Novo Financiamento

```typescript
// src/pages/FinancingForm.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { financingService } from '../services/financingService';
import { CreateFinancingDTO } from '../types/financing';

export function FinancingForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateFinancingDTO>({
    customer: '',
    amount: 0,
    status: 'pending',
    termMonths: 12,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await financingService.create(formData);
      alert('Financiamento criado com sucesso!');
      navigate('/financings'); // Redireciona para lista
    } catch (err) {
      alert('Erro ao criar financiamento');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Novo Financiamento</h1>
      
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
          onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
        >
          <option value="pending">Pendente</option>
          <option value="approved">Aprovado</option>
          <option value="active">Ativo</option>
          <option value="completed">Concluído</option>
          <option value="rejected">Rejeitado</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </div>

      <button type="submit">Criar Financiamento</button>
    </form>
  );
}
```

---

## 5️⃣ Com React Query (Recomendado para apps maiores)

```bash
npm install @tanstack/react-query
```

```typescript
// src/hooks/useFinancings.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { financingService } from '../services/financingService';

export function useFinancings() {
  return useQuery({
    queryKey: ['financings'],
    queryFn: financingService.getAll,
  });
}

export function useCreateFinancing() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: financingService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['financings'] });
    },
  });
}

export function useDeleteFinancing() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: financingService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['financings'] });
    },
  });
}
```

Uso no componente:

```typescript
import { useFinancings, useDeleteFinancing } from '../hooks/useFinancings';

export function FinancingList() {
  const { data: financings, isLoading, error } = useFinancings();
  const deleteMutation = useDeleteFinancing();

  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro ao carregar</div>;

  return (
    <div>
      {financings?.map((financing) => (
        <div key={financing._id}>
          <p>{financing.customer} - R$ {financing.amount}</p>
          <button onClick={() => deleteMutation.mutate(financing._id)}>
            Deletar
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## 6️⃣ Dados Mock Disponíveis

O backend já vem com **8 financiamentos fictícios**:

1. **João Silva** - R$ 50.000 (Aprovado) - 24 meses
2. **Maria Souza** - R$ 75.000 (Ativo) - 36 meses
3. **Carlos Pereira** - R$ 120.000 (Pendente) - 48 meses
4. **Ana Costa** - R$ 35.000 (Concluído) - 12 meses
5. **Pedro Santos** - R$ 90.000 (Aprovado) - 30 meses
6. **Juliana Oliveira** - R$ 60.000 (Ativo) - 24 meses
7. **Roberto Lima** - R$ 45.000 (Rejeitado) - 18 meses
8. **Fernanda Alves** - R$ 85.000 (Pendente) - 36 meses

---

## 7️⃣ Testando a API

### Via Browser
Acesse: http://localhost:3001/financings

### Via cURL
```bash
# Listar todos
curl http://localhost:3001/financings

# Criar novo
curl -X POST http://localhost:3001/financings \
  -H "Content-Type: application/json" \
  -d '{
    "customer": "Teste Frontend",
    "amount": 100000,
    "status": "pending",
    "termMonths": 24
  }'
```

### Via Swagger
Acesse: http://localhost:3001/api-docs

---

## 8️⃣ Troubleshooting

### Erro de CORS
Se encontrar erro de CORS, verifique se o backend está com a URL correta do frontend no `.env`:
```env
CORS_ORIGIN=http://localhost:5173
```

### Porta diferente no frontend
Se seu frontend roda em outra porta (ex: 3000), atualize o `.env` do backend:
```env
CORS_ORIGIN=http://localhost:3000
```

---

## ✅ Resumo Rápido

```typescript
// 1. Instalar axios (opcional)
npm install axios

// 2. Criar service
// src/services/financingService.ts (código acima)

// 3. Usar no componente
import { financingService } from '../services/financingService';

const financings = await financingService.getAll();
```

**Backend:** http://localhost:3001  
**Swagger Docs:** http://localhost:3001/api-docs  
**Endpoint:** `/financings`

🎉 Pronto para integrar!
