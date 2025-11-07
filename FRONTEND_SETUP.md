# 🚀 Conectando o Frontend ao Backend - Checklist Completo

## 📋 O QUE FAZER NO SEU REPO DO FRONT (FrontFinTech)

### Passo 1: Instalar Dependências
```bash
cd /caminho/do/seu/FrontFinTech
npm install axios
```

---

### Passo 2: Criar a Estrutura de Pastas

```bash
# Crie as pastas necessárias
mkdir -p src/services
mkdir -p src/types
mkdir -p src/pages/financings
```

---

### Passo 3: Criar os Arquivos (copie e cole cada um)

#### 📄 Arquivo 1: `src/types/financing.ts`
```typescript
export interface Financing {
  id: string;
  customer: string;
  amount: number;
  status: 'pending' | 'approved' | 'signed' | 'rejected';
  termMonths: number;
  createdAt: string;
}

export interface CreateFinancingDTO {
  customer: string;
  amount: number;
  status?: 'pending' | 'approved' | 'signed' | 'rejected';
  termMonths: number;
}

export interface UpdateFinancingDTO {
  customer?: string;
  amount?: number;
  status?: 'pending' | 'approved' | 'signed' | 'rejected';
  termMonths?: number;
}
```

---

#### 📄 Arquivo 2: `src/services/api.ts`
```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
```

---

#### 📄 Arquivo 3: `src/services/financingService.ts`
```typescript
import api from './api';
import { Financing, CreateFinancingDTO, UpdateFinancingDTO } from '../types/financing';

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
  update: async (id: string, data: UpdateFinancingDTO): Promise<Financing> => {
    const response = await api.put<Financing>(`/financings/${id}`, data);
    return response.data;
  },

  // Deletar financiamento
  delete: async (id: string): Promise<void> => {
    await api.delete(`/financings/${id}`);
  },
};
```

---

#### 📄 Arquivo 4: `src/pages/financings/FinancingList.tsx`
```typescript
import { useEffect, useState } from 'react';
import { financingService } from '../../services/financingService';
import { Financing } from '../../types/financing';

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
      setError(null);
      const data = await financingService.getAll();
      setFinancings(data);
    } catch (err) {
      setError('Erro ao carregar financiamentos');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Deseja realmente deletar este financiamento?')) {
      return;
    }

    try {
      await financingService.delete(id);
      await loadFinancings(); // Recarrega a lista
      alert('Financiamento deletado com sucesso!');
    } catch (err) {
      alert('Erro ao deletar financiamento');
      console.error('Erro:', err);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Carregando financiamentos...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h2>Erro: {error}</h2>
        <button onClick={loadFinancings}>Tentar Novamente</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>💰 Financiamentos</h1>
        <button
          onClick={() => window.location.href = '/financings/new'}
          style={{
            padding: '10px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          ➕ Novo Financiamento
        </button>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa' }}>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>ID</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Cliente</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Valor</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Prazo</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Status</th>
            <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {financings.map((financing) => (
            <tr key={financing.id} style={{ borderBottom: '1px solid #dee2e6' }}>
              <td style={{ padding: '12px' }}>{financing.id}</td>
              <td style={{ padding: '12px' }}>{financing.customer}</td>
              <td style={{ padding: '12px' }}>
                R$ {financing.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </td>
              <td style={{ padding: '12px' }}>{financing.termMonths} meses</td>
              <td style={{ padding: '12px' }}>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  backgroundColor: getStatusColor(financing.status),
                  color: 'white',
                }}>
                  {getStatusLabel(financing.status)}
                </span>
              </td>
              <td style={{ padding: '12px' }}>
                <button
                  onClick={() => handleDelete(financing.id)}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  🗑️ Deletar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {financings.length === 0 && (
        <p style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
          Nenhum financiamento encontrado.
        </p>
      )}
    </div>
  );
}

function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: '#ffc107',
    approved: '#28a745',
    signed: '#17a2b8',
    rejected: '#dc3545',
  };
  return colors[status] || '#6c757d';
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    pending: 'Pendente',
    approved: 'Aprovado',
    signed: 'Assinado',
    rejected: 'Rejeitado',
  };
  return labels[status] || status;
}
```

---

#### 📄 Arquivo 5: `src/pages/financings/NewFinancing.tsx`
```typescript
import { useState } from 'react';
import { financingService } from '../../services/financingService';
import { CreateFinancingDTO } from '../../types/financing';

export function NewFinancing() {
  const [formData, setFormData] = useState<CreateFinancingDTO>({
    customer: '',
    amount: 0,
    termMonths: 12,
    status: 'pending',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customer || formData.amount <= 0 || formData.termMonths <= 0) {
      alert('Por favor, preencha todos os campos corretamente!');
      return;
    }

    try {
      setLoading(true);
      await financingService.create(formData);
      alert('✅ Financiamento criado com sucesso!');
      window.location.href = '/financings';
    } catch (error) {
      console.error('Erro:', error);
      alert('❌ Erro ao criar financiamento!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>➕ Novo Financiamento</h1>

      <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Cliente:
          </label>
          <input
            type="text"
            value={formData.customer}
            onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
            placeholder="Nome do cliente"
            required
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Valor (R$):
          </label>
          <input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            placeholder="Ex: 50000"
            required
            min="0"
            step="0.01"
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Prazo (meses):
          </label>
          <input
            type="number"
            value={formData.termMonths}
            onChange={(e) => setFormData({ ...formData, termMonths: Number(e.target.value) })}
            placeholder="Ex: 24"
            required
            min="1"
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Status:
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          >
            <option value="pending">Pendente</option>
            <option value="approved">Aprovado</option>
            <option value="signed">Assinado</option>
            <option value="rejected">Rejeitado</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: loading ? '#ccc' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? 'Criando...' : '✅ Criar Financiamento'}
          </button>

          <button
            type="button"
            onClick={() => window.location.href = '/financings'}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            ❌ Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
```

---

### Passo 4: Configurar as Rotas

Se você usa **React Router**, adicione no seu arquivo de rotas (ex: `App.tsx` ou `routes.tsx`):

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FinancingList } from './pages/financings/FinancingList';
import { NewFinancing } from './pages/financings/NewFinancing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/financings" element={<FinancingList />} />
        <Route path="/financings/new" element={<NewFinancing />} />
        {/* suas outras rotas */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

Se você **NÃO** usa React Router ainda, instale:
```bash
npm install react-router-dom
```

---

### Passo 5: Testar!

1. **Certifique-se que o backend está rodando:**
   ```bash
   # No terminal do BackFinTech
   npm run dev
   # Deve estar na porta 3001
   ```

2. **Inicie seu frontend:**
   ```bash
   # No terminal do FrontFinTech
   npm run dev
   # Geralmente roda na porta 5173 ou 3000
   ```

3. **Acesse no navegador:**
   ```
   http://localhost:5173/financings
   ```

4. **Você deve ver:**
   - Lista com os 8 financiamentos mock
   - Botão "Novo Financiamento"
   - Botão "Deletar" em cada linha

---

## 🎯 Estrutura Final do Frontend:

```
FrontFinTech/
├── src/
│   ├── types/
│   │   └── financing.ts           ← Interfaces TypeScript
│   ├── services/
│   │   ├── api.ts                 ← Config axios
│   │   └── financingService.ts    ← Chamadas à API
│   ├── pages/
│   │   └── financings/
│   │       ├── FinancingList.tsx  ← Lista de financiamentos
│   │       └── NewFinancing.tsx   ← Formulário criar novo
│   └── App.tsx                    ← Rotas
└── package.json
```

---

## ✅ Checklist Final:

- [ ] `npm install axios` executado
- [ ] Arquivo `src/types/financing.ts` criado
- [ ] Arquivo `src/services/api.ts` criado
- [ ] Arquivo `src/services/financingService.ts` criado
- [ ] Arquivo `src/pages/financings/FinancingList.tsx` criado
- [ ] Arquivo `src/pages/financings/NewFinancing.tsx` criado
- [ ] Rotas configuradas no `App.tsx`
- [ ] Backend rodando na porta 3001
- [ ] Frontend rodando (porta 5173 ou 3000)
- [ ] Acessou `http://localhost:5173/financings` e viu os dados!

---

## 🐛 Problemas Comuns:

### ❌ Erro de CORS
Se der erro de CORS, verifique:
1. Backend está rodando?
2. No arquivo `.env` do **BackFinTech**, tem: `CORS_ORIGIN=http://localhost:5173`
3. Se seu frontend roda em outra porta, mude no `.env`

### ❌ Não carrega os dados
1. Verifique se o backend está respondendo: `http://localhost:3001/financings`
2. Abra o Console do navegador (F12) e veja os erros
3. Verifique se a `baseURL` em `api.ts` está correta

### ❌ Erro ao compilar TypeScript
Se der erro de tipos, instale:
```bash
npm install -D @types/react @types/react-dom
```

---

## 🚀 Próximos Passos:

Depois que estiver funcionando, você pode:
- ✨ Melhorar o CSS (usar Tailwind, Material-UI, etc)
- 🔍 Adicionar filtros e busca
- 📊 Criar dashboard com gráficos
- 📄 Adicionar paginação
- ✏️ Implementar edição inline

---

**Tem alguma dúvida ou erro?** Me avise que eu te ajudo! 🎉
