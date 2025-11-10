import { Request, Response, NextFunction } from 'express';
import { SaleService } from '../services/sale.service';
import { CreateSaleDTO, UpdateSaleDTO } from '../types';
import { AppError } from '../middleware/errorHandler';

export const getAllSales = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const sales = await SaleService.findAll();
    res.json(sales);
  } catch (error) {
    next(error);
  }
};

export const getSaleById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const sale = await SaleService.findById(id);
    res.json(sale);
  } catch (error) {
    next(error);
  }
};

export const createSale = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data: CreateSaleDTO = {
      productId: req.body.productId,
      productName: req.body.productName,
      customer: req.body.customer,
      channel: req.body.channel,
      quantity: req.body.quantity,
      unitPrice: req.body.unitPrice,
      discountPercent: req.body.discountPercent,
      status: req.body.status,
      pointsEarned: req.body.pointsEarned,
      pointsUsed: req.body.pointsUsed,
      engagementStatus: req.body.engagementStatus,
      saleDate: req.body.saleDate
    };

    if (!data.productId || !data.productName || !data.customer || !data.quantity || !data.unitPrice) {
      throw new AppError('Campos obrigatórios: productId, productName, customer, quantity, unitPrice', 400);
    }

    const sale = await SaleService.create(data);
    res.status(201).json(sale);
  } catch (error) {
    next(error);
  }
};

export const updateSale = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const data: UpdateSaleDTO = {
      productId: req.body.productId,
      productName: req.body.productName,
      customer: req.body.customer,
      channel: req.body.channel,
      quantity: req.body.quantity,
      unitPrice: req.body.unitPrice,
      discountPercent: req.body.discountPercent,
      status: req.body.status,
      pointsEarned: req.body.pointsEarned,
      pointsUsed: req.body.pointsUsed,
      engagementStatus: req.body.engagementStatus,
      saleDate: req.body.saleDate,
      totalValue: req.body.totalValue
    };

    const sale = await SaleService.update(id, data);
    res.json(sale);
  } catch (error) {
    next(error);
  }
};

export const deleteSale = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    await SaleService.delete(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
