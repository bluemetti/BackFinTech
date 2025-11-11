import { Product } from '../models/Product';
import { CreateProductDTO, IProduct, UpdateProductDTO } from '../types';
import { AppError } from '../middleware/errorHandler';
import config from '../config';
import { MockProductService } from './mock/mockProduct.service';

export class ProductService {
  static async findAll(): Promise<IProduct[]> {
    if (config.useMockDb) {
      return MockProductService.findAll();
    }

    const products = await Product.find().sort({ createdAt: -1 });
    return products.map(product => product.toJSON() as unknown as IProduct);
  }

  static async findById(id: string): Promise<IProduct> {
    if (config.useMockDb) {
      return MockProductService.findById(id);
    }

    const product = await Product.findById(id);
    if (!product) {
      throw new AppError('Produto não encontrado', 404);
    }
    return product.toJSON() as unknown as IProduct;
  }

  static async create(data: CreateProductDTO): Promise<IProduct> {
    if (config.useMockDb) {
      return MockProductService.create(data);
    }

    const product = new Product({
      ...data,
      engagementRewardPoints: data.engagementRewardPoints ?? 0
    });
    await product.save();
    return product.toJSON() as unknown as IProduct;
  }

  static async update(id: string, data: UpdateProductDTO): Promise<IProduct> {
    if (config.useMockDb) {
      return MockProductService.update(id, data);
    }

    const product = await Product.findById(id);
    if (!product) {
      throw new AppError('Produto não encontrado', 404);
    }

    Object.assign(product, data);
    await product.save();
    return product.toJSON() as unknown as IProduct;
  }

  static async delete(id: string): Promise<void> {
    if (config.useMockDb) {
      return MockProductService.delete(id);
    }

    const product = await Product.findById(id);
    if (!product) {
      throw new AppError('Produto não encontrado', 404);
    }

    await product.deleteOne();
  }
}
