import { AppError } from '../../middleware/errorHandler';
import { CreateSaleDTO, ISale, UpdateSaleDTO } from '../../types';

const calcTotal = (quantity: number, unitPrice: number, discountPercent: number): number => {
  const subtotal = quantity * unitPrice;
  return subtotal - subtotal * (discountPercent / 100);
};

export class MockSaleService {
  private static sales: ISale[] = [
    {
      id: 's-9001',
      productId: 'p-101',
      productName: 'SUV Elite 2025',
      customer: 'Marina Costa',
      channel: 'store',
      quantity: 1,
      unitPrice: 189900,
      discountPercent: 5,
      status: 'delivered',
      pointsEarned: 20000,
      pointsUsed: 5000,
      engagementStatus: 'synced',
      saleDate: '2025-11-05T10:35:00.000Z',
      totalValue: calcTotal(1, 189900, 5)
    },
    {
      id: 's-9002',
      productId: 'p-102',
      productName: 'Notebook VisionBook X14',
      customer: 'Felipe Martins',
      channel: 'online',
      quantity: 2,
      unitPrice: 7499,
      discountPercent: 10,
      status: 'paid',
      pointsEarned: 1500,
      pointsUsed: 0,
      engagementStatus: 'pending',
      saleDate: '2025-11-04T16:05:00.000Z',
      totalValue: calcTotal(2, 7499, 10)
    },
    {
      id: 's-9003',
      productId: 'p-104',
      productName: 'Smartphone Nova X Pro',
      customer: 'Julio Andrade',
      channel: 'marketplace',
      quantity: 3,
      unitPrice: 5899,
      discountPercent: 7,
      status: 'shipped',
      pointsEarned: 1800,
      pointsUsed: 400,
      engagementStatus: 'synced',
      saleDate: '2025-11-02T20:10:00.000Z',
      totalValue: calcTotal(3, 5899, 7)
    },
    {
      id: 's-9004',
      productId: 'p-103',
      productName: 'Apartamento Vista Parque',
      customer: 'Grupo Almeida',
      channel: 'store',
      quantity: 1,
      unitPrice: 890000,
      discountPercent: 2,
      status: 'processing',
      pointsEarned: 45000,
      pointsUsed: 10000,
      engagementStatus: 'pending',
      saleDate: '2025-10-28T11:45:00.000Z',
      totalValue: calcTotal(1, 890000, 2)
    }
  ];

  private static nextId = 9100;

  static async findAll(): Promise<ISale[]> {
    return [...this.sales];
  }

  static async findById(id: string): Promise<ISale> {
    const sale = this.sales.find(item => item.id === id);
    if (!sale) {
      throw new AppError('Venda não encontrada', 404);
    }
    return { ...sale };
  }

  static async create(data: CreateSaleDTO): Promise<ISale> {
    const newSale: ISale = {
      id: `s-${this.nextId++}`,
      productId: data.productId,
      productName: data.productName,
      customer: data.customer,
      channel: data.channel || 'online',
      quantity: data.quantity,
      unitPrice: data.unitPrice,
      discountPercent: data.discountPercent ?? 0,
      status: data.status || 'processing',
      pointsEarned: data.pointsEarned ?? 0,
      pointsUsed: data.pointsUsed ?? 0,
      engagementStatus: data.engagementStatus || 'pending',
      saleDate: data.saleDate || new Date().toISOString(),
      totalValue: calcTotal(data.quantity, data.unitPrice, data.discountPercent ?? 0)
    };
    this.sales.unshift(newSale);
    return { ...newSale };
  }

  static async update(id: string, data: UpdateSaleDTO): Promise<ISale> {
    const index = this.sales.findIndex(item => item.id === id);
    if (index === -1) {
      throw new AppError('Venda não encontrada', 404);
    }

    const updated = {
      ...this.sales[index],
      ...data
    };
    updated.totalValue = calcTotal(updated.quantity, updated.unitPrice, updated.discountPercent);

    this.sales[index] = updated;
    return { ...this.sales[index] };
  }

  static async delete(id: string): Promise<void> {
    const index = this.sales.findIndex(item => item.id === id);
    if (index === -1) {
      throw new AppError('Venda não encontrada', 404);
    }
    this.sales.splice(index, 1);
  }
}
