import { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/product.service';
import { CreateProductDTO, UpdateProductDTO } from '../types';
import { AppError } from '../middleware/errorHandler';

export const getAllProducts = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const products = await ProductService.findAll();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await ProductService.findById(id);
    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data: CreateProductDTO = {
      name: req.body.name,
      category: req.body.category,
      sku: req.body.sku,
      status: req.body.status,
      price: req.body.price,
      stock: req.body.stock,
      vendor: req.body.vendor,
      description: req.body.description,
      imageUrl: req.body.imageUrl,
      engagementRewardPoints: req.body.engagementRewardPoints
    };

    if (!data.name || !data.category || !data.sku || data.price === undefined || data.stock === undefined) {
      throw new AppError('Campos obrigatórios: name, category, sku, price, stock', 400);
    }

    const product = await ProductService.create(data);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const data: UpdateProductDTO = {
      name: req.body.name,
      category: req.body.category,
      sku: req.body.sku,
      status: req.body.status,
      price: req.body.price,
      stock: req.body.stock,
      vendor: req.body.vendor,
      description: req.body.description,
      imageUrl: req.body.imageUrl,
      engagementRewardPoints: req.body.engagementRewardPoints,
      lastSaleDate: req.body.lastSaleDate,
      totalSales: req.body.totalSales
    };

    const product = await ProductService.update(id, data);
    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    await ProductService.delete(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
