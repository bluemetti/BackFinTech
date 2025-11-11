import mongoose, { Schema, Document, Types } from 'mongoose';
import { IProduct } from '../types';

export interface IProductDocument extends Omit<IProduct, '_id' | 'id'>, Document {
  _id: Types.ObjectId;
}

const ProductSchema = new Schema<IProductDocument>(
  {
    name: {
      type: String,
      required: [true, 'Nome do produto é obrigatório'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Categoria é obrigatória'],
      trim: true,
      index: true
    },
    sku: {
      type: String,
      required: [true, 'SKU é obrigatório'],
      unique: true,
      uppercase: true,
      trim: true
    },
    status: {
      type: String,
      enum: ['available', 'out_of_stock', 'inactive'],
      default: 'available',
      required: true
    },
    price: {
      type: Number,
      required: [true, 'Preço é obrigatório'],
      min: [0, 'Preço não pode ser negativo']
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Estoque não pode ser negativo'],
      default: 0
    },
    vendor: {
      type: String,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    imageUrl: {
      type: String,
      trim: true
    },
    engagementRewardPoints: {
      type: Number,
      min: [0, 'Pontos não podem ser negativos'],
      default: 0
    },
    lastSaleDate: {
      type: Date
    },
    totalSales: {
      type: Number,
      default: 0,
      min: [0, 'Total de vendas não pode ser negativo']
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        const result = ret as Record<string, any>;
        result.id = result._id.toString();
        delete result._id;
        delete result.__v;
        return result;
      }
    }
  }
);

export const Product = mongoose.model<IProductDocument>('Product', ProductSchema);
