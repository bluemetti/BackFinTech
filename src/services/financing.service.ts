import { Financing, IFinancingDocument } from '../models/Financing';
import { CreateFinancingDTO, UpdateFinancingDTO, IFinancing } from '../types';
import { AppError } from '../middleware/errorHandler';
import config from '../config';
import { MockFinancingService } from './mock/mockFinancing.service';

/**
 * Service de Financiamento
 * Gerencia financiamentos com suporte a Mock e MongoDB
 */
export class FinancingService {
  /**
   * Lista todos os financiamentos
   */
  static async findAll(): Promise<IFinancing[]> {
    if (config.useMockDb) {
      return MockFinancingService.findAll();
    }

    const financings = await Financing.find().sort({ createdAt: -1 });
    return financings.map(financing => this.serialize(financing));
  }

  /**
   * Busca um financiamento por ID
   */
  static async findById(id: string): Promise<IFinancing> {
    if (config.useMockDb) {
      return MockFinancingService.findById(id);
    }

    const financing = await Financing.findById(id);
    if (!financing) {
      throw new AppError('Financiamento nao encontrado', 404);
    }

    return this.serialize(financing);
  }

  /**
   * Cria um novo financiamento
   */
  static async create(data: CreateFinancingDTO): Promise<IFinancing> {
    if (config.useMockDb) {
      return MockFinancingService.create(data);
    }

    const financing = new Financing(data);
    await financing.save();
    return this.serialize(financing);
  }

  /**
   * Atualiza um financiamento
   */
  static async update(id: string, data: UpdateFinancingDTO): Promise<IFinancing> {
    if (config.useMockDb) {
      return MockFinancingService.update(id, data);
    }

    const financing = await Financing.findById(id);
    if (!financing) {
      throw new AppError('Financiamento nao encontrado', 404);
    }

    Object.assign(financing, data);
    await financing.save();
    return this.serialize(financing);
  }

  /**
   * Deleta um financiamento
   */
  static async delete(id: string): Promise<void> {
    if (config.useMockDb) {
      return MockFinancingService.delete(id);
    }

    const financing = await Financing.findById(id);
    if (!financing) {
      throw new AppError('Financiamento nao encontrado', 404);
    }

    await financing.deleteOne();
  }

  private static serialize(financing: IFinancingDocument): IFinancing {
    return financing.toJSON() as unknown as IFinancing;
  }
}
