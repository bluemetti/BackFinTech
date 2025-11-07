import { IFinancing, CreateFinancingDTO, UpdateFinancingDTO } from '../../types';
import { AppError } from '../../middleware/errorHandler';

/**
 * Mock Service - Dados fictícios em memória
 * Use para desenvolvimento sem banco de dados
 */
export class MockFinancingService {
  private static financings: IFinancing[] = [
    {
      id: 'f-001',
      customer: 'João Silva',
      amount: 45000,
      status: 'pending',
      termMonths: 60,
      createdAt: '2025-11-01T10:00:00.000Z'
    },
    {
      id: 'f-002',
      customer: 'Maria Souza',
      amount: 120000,
      status: 'approved',
      termMonths: 84,
      createdAt: '2025-10-28T14:30:00.000Z'
    },
    {
      id: 'f-003',
      customer: 'Carlos Pereira',
      amount: 30000,
      status: 'signed',
      termMonths: 48,
      createdAt: '2025-10-20T09:15:00.000Z'
    },
    {
      id: 'f-004',
      customer: 'Ana Costa',
      amount: 85000,
      status: 'approved',
      termMonths: 72,
      createdAt: '2025-11-03T16:45:00.000Z'
    },
    {
      id: 'f-005',
      customer: 'Pedro Santos',
      amount: 15000,
      status: 'rejected',
      termMonths: 36,
      createdAt: '2025-10-20T11:20:00.000Z'
    },
    {
      id: 'f-006',
      customer: 'Juliana Oliveira',
      amount: 200000,
      status: 'signed',
      termMonths: 96,
      createdAt: '2025-11-05T13:00:00.000Z'
    },
    {
      id: 'f-007',
      customer: 'Roberto Lima',
      amount: 67000,
      status: 'pending',
      termMonths: 60,
      createdAt: '2025-11-06T08:30:00.000Z'
    },
    {
      id: 'f-008',
      customer: 'Fernanda Alves',
      amount: 95000,
      status: 'approved',
      termMonths: 72,
      createdAt: '2025-10-15T15:10:00.000Z'
    }
  ];

  private static nextId = 9;

  static async findAll(): Promise<IFinancing[]> {
    return [...this.financings];
  }

  static async findById(id: string): Promise<IFinancing> {
    const financing = this.financings.find(f => f.id === id);
    if (!financing) {
      throw new AppError('Financiamento não encontrado', 404);
    }
    return { ...financing };
  }

  static async create(data: CreateFinancingDTO): Promise<IFinancing> {
    const newFinancing: IFinancing = {
      id: `f-${String(this.nextId++).padStart(3, '0')}`,
      customer: data.customer,
      amount: data.amount,
      status: data.status || 'pending',
      termMonths: data.termMonths,
      createdAt: new Date().toISOString()
    };

    this.financings.unshift(newFinancing);
    return { ...newFinancing };
  }

  static async update(id: string, data: UpdateFinancingDTO): Promise<IFinancing> {
    const index = this.financings.findIndex(f => f.id === id);
    if (index === -1) {
      throw new AppError('Financiamento não encontrado', 404);
    }

    this.financings[index] = {
      ...this.financings[index],
      ...data
    };

    return { ...this.financings[index] };
  }

  static async delete(id: string): Promise<void> {
    const index = this.financings.findIndex(f => f.id === id);
    if (index === -1) {
      throw new AppError('Financiamento não encontrado', 404);
    }
    this.financings.splice(index, 1);
  }
}
