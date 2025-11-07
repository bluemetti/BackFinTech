// ============================================
// 🎯 EXEMPLO COMPLETO - COPIE E COLE
// ============================================

// ============================================
// 1️⃣ ARQUIVO: src/services/api.ts
// ============================================
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

export default api;


// ============================================
// 2️⃣ ARQUIVO: src/services/financingService.ts
// ============================================
import api from './api';

export interface Financing {
  _id: string;
  customer: string;
  amount: number;
  status: 'pending' | 'approved' | 'active' | 'completed' | 'rejected' | 'cancelled';
  termMonths: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFinancing {
  customer: string;
  amount: number;
  status?: string;
  termMonths: number;
}

export const financingService = {
  getAll: async (): Promise<Financing[]> => {
    const response = await api.get('/financings');
    return response.data;
  },

  getById: async (id: string): Promise<Financing> => {
    const response = await api.get(`/financings/${id}`);
    return response.data;
  },

  create: async (data: CreateFinancing): Promise<Financing> => {
    const response = await api.post('/financings', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateFinancing>): Promise<Financing> => {
    const response = await api.put(`/financings/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/financings/${id}`);
  },
};


// ============================================
// 3️⃣ ARQUIVO: src/pages/FinancingsList.tsx
// ============================================
import { useEffect, useState } from 'react';
import { financingService, Financing } from '../services/financingService';

export function FinancingsList() {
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
      console.error('Erro:', error);
      alert('Erro ao carregar financiamentos!');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deletar este financiamento?')) return;
    
    try {
      await financingService.delete(id);
      loadFinancings();
      alert('Deletado com sucesso!');
    } catch (error) {
      alert('Erro ao deletar!');
    }
  };

  if (loading) return <div>Carregando...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>💰 Financiamentos</h1>
      
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Cliente</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Valor</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Prazo</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {financings.map((financing) => (
            <tr key={financing._id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{financing.customer}</td>
              <td style={{ padding: '10px' }}>
                R$ {financing.amount.toLocaleString('pt-BR')}
              </td>
              <td style={{ padding: '10px' }}>{financing.termMonths} meses</td>
              <td style={{ padding: '10px' }}>
                <span style={{
                  padding: '4px 8px',
                  borderRadius: '4px',
                  backgroundColor: getStatusColor(financing.status),
                  color: 'white',
                  fontSize: '12px'
                }}>
                  {financing.status}
                </span>
              </td>
              <td style={{ padding: '10px' }}>
                <button
                  onClick={() => handleDelete(financing._id)}
                  style={{
                    padding: '5px 10px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  🗑️ Deletar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function getStatusColor(status: string): string {
  const colors = {
    pending: '#ffc107',
    approved: '#28a745',
    active: '#17a2b8',
    completed: '#6c757d',
    rejected: '#dc3545',
    cancelled: '#6c757d',
  };
  return colors[status as keyof typeof colors] || '#6c757d';
}


// ============================================
// 4️⃣ ARQUIVO: src/pages/NewFinancing.tsx
// ============================================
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

    if (!formData.customer || formData.amount <= 0 || formData.termMonths <= 0) {
      alert('Preencha todos os campos corretamente!');
      return;
    }

    try {
      await financingService.create(formData);
      alert('✅ Financiamento criado com sucesso!');
      navigate('/financings');
    } catch (error) {
      console.error('Erro:', error);
      alert('❌ Erro ao criar financiamento!');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>➕ Novo Financiamento</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Cliente:
          </label>
          <input
            type="text"
            value={formData.customer}
            onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
            placeholder="Ex: João Silva"
            required
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Valor (R$):
          </label>
          <input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            placeholder="Ex: 50000"
            required
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Prazo (meses):
          </label>
          <input
            type="number"
            value={formData.termMonths}
            onChange={(e) => setFormData({ ...formData, termMonths: Number(e.target.value) })}
            placeholder="Ex: 24"
            required
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Status:
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          >
            <option value="pending">Pendente</option>
            <option value="approved">Aprovado</option>
            <option value="active">Ativo</option>
            <option value="completed">Concluído</option>
            <option value="rejected">Rejeitado</option>
            <option value="cancelled">Cancelado</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            ✅ Criar Financiamento
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/financings')}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            ❌ Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}


// ============================================
// 5️⃣ CONFIGURAR ROTAS - App.tsx
// ============================================
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FinancingsList } from './pages/FinancingsList';
import { NewFinancing } from './pages/NewFinancing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/financings" element={<FinancingsList />} />
        <Route path="/financings/new" element={<NewFinancing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


// ============================================
// ✅ INSTALAÇÃO
// ============================================
// No terminal do seu frontend, execute:
// npm install axios react-router-dom


// ============================================
// 🎯 TESTANDO
// ============================================
// 1. Backend rodando: npm run dev (porta 3001)
// 2. Frontend rodando: npm run dev (porta 5173)
// 3. Acesse: http://localhost:5173/financings
