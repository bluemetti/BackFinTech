import { Sale } from '../models/Sale';
import { CreateSaleDTO, ISale, UpdateSaleDTO } from '../types';
import { AppError } from '../middleware/errorHandler';
import config from '../config';
import { MockSaleService } from './mock/mockSale.service';

const calculateTotalValue = (quantity: number, unitPrice: number, discountPercent = 0): number => {
  const subtotal = quantity * unitPrice;
  const discount = subtotal * (discountPercent / 100);
  return Math.max(subtotal - discount, 0);
};

export class SaleService {
  static async findAll(): Promise<ISale[]> {
    if (config.useMockDb) {
      return MockSaleService.findAll();
    }

    const sales = await Sale.find().sort({ saleDate: -1 });
    return sales.map(sale => sale.toJSON() as unknown as ISale);
  }

  static async findById(id: string): Promise<ISale> {
    if (config.useMockDb) {
      return MockSaleService.findById(id);
    }

    const sale = await Sale.findById(id);
    if (!sale) {
      throw new AppError('Venda não encontrada', 404);
    }
    return sale.toJSON() as unknown as ISale;
  }

  static async create(data: CreateSaleDTO): Promise<ISale> {
    if (config.useMockDb) {
      return MockSaleService.create(data);
    }

    const sale = new Sale({
      ...data,
      totalValue: calculateTotalValue(data.quantity, data.unitPrice, data.discountPercent),
      saleDate: data.saleDate ?? new Date(),
      status: data.status ?? 'processing',
      channel: data.channel ?? 'online',
      pointsEarned: data.pointsEarned ?? 0,
      pointsUsed: data.pointsUsed ?? 0,
      engagementStatus: data.engagementStatus ?? 'pending'
    });
    await sale.save();
    return sale.toJSON() as unknown as ISale;
  }

  static async update(id: string, data: UpdateSaleDTO): Promise<ISale> {
    if (config.useMockDb) {
      return MockSaleService.update(id, data);
    }

    const sale = await Sale.findById(id);
    if (!sale) {
      throw new AppError('Venda não encontrada', 404);
    }

    const merged = {
      ...sale.toObject(),
      ...data
    };

    sale.set({
      ...data,
      totalValue: calculateTotalValue(
        merged.quantity,
        merged.unitPrice,
        merged.discountPercent
      )
    });

    await sale.save();
    return sale.toJSON() as unknown as ISale;
  }

  static async delete(id: string): Promise<void> {
    if (config.useMockDb) {
      return MockSaleService.delete(id);
    }

    const sale = await Sale.findById(id);
    if (!sale) {
      throw new AppError('Venda não encontrada', 404);
    }

    await sale.deleteOne();
  }
}
