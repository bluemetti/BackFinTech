import { Request, Response, NextFunction } from 'express';
import { FinancingService } from '../services/financing.service';
import { CreateFinancingDTO, UpdateFinancingDTO } from '../types';
import { AppError } from '../middleware/errorHandler';

/**
 * Lista todos os financiamentos
 */
export const getAllFinancings = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const financings = await FinancingService.findAll();
    res.json(financings);
  } catch (error) {
    next(error);
  }
};

/**
 * Busca um financiamento por ID
 */
export const getFinancingById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const financing = await FinancingService.findById(id);
    res.json(financing);
  } catch (error) {
    next(error);
  }
};

/**
 * Cria um novo financiamento
 */
export const createFinancing = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data: CreateFinancingDTO = {
      customer: req.body.customer,
      amount: req.body.amount,
      status: req.body.status || 'pending',
      termMonths: req.body.termMonths
    };

    if (!data.customer || !data.amount || !data.termMonths) {
      throw new AppError('Campos obrigatórios: customer, amount, termMonths', 400);
    }

    const financing = await FinancingService.create(data);
    res.status(201).json(financing);
  } catch (error) {
    next(error);
  }
};

/**
 * Atualiza um financiamento
 */
export const updateFinancing = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const data: UpdateFinancingDTO = {
      customer: req.body.customer,
      amount: req.body.amount,
      status: req.body.status,
      termMonths: req.body.termMonths
    };

    // Remove campos undefined
    Object.keys(data).forEach(key => {
      if (data[key as keyof UpdateFinancingDTO] === undefined) {
        delete data[key as keyof UpdateFinancingDTO];
      }
    });

    const financing = await FinancingService.update(id, data);
    res.json(financing);
  } catch (error) {
    next(error);
  }
};

/**
 * Deleta um financiamento
 */
export const deleteFinancing = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    await FinancingService.delete(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
