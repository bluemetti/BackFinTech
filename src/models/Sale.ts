import mongoose, { Schema, Document, Types } from 'mongoose';
import { ISale } from '../types';

export interface ISaleDocument extends Omit<ISale, '_id' | 'id'>, Document {
  _id: Types.ObjectId;
}

const SaleSchema = new Schema<ISaleDocument>(
  {
    productId: {
      type: String,
      required: true,
      index: true
    },
    productName: {
      type: String,
      required: true,
      trim: true
    },
    customer: {
      type: String,
      required: true,
      trim: true
    },
    channel: {
      type: String,
      enum: ['online', 'store', 'marketplace'],
      default: 'online'
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantidade mínima é 1']
    },
    unitPrice: {
      type: Number,
      required: true,
      min: [0, 'Preço unitário não pode ser negativo']
    },
    discountPercent: {
      type: Number,
      default: 0,
      min: [0, 'Desconto não pode ser negativo'],
      max: [100, 'Desconto não pode exceder 100%']
    },
    status: {
      type: String,
      enum: ['processing', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded'],
      default: 'processing'
    },
    pointsEarned: {
      type: Number,
      default: 0,
      min: [0, 'Pontos ganhos não podem ser negativos']
    },
    pointsUsed: {
      type: Number,
      default: 0,
      min: [0, 'Pontos utilizados não podem ser negativos']
    },
    engagementStatus: {
      type: String,
      enum: ['pending', 'synced', 'error'],
      default: 'pending'
    },
    saleDate: {
      type: Date,
      default: () => new Date()
    },
    totalValue: {
      type: Number,
      required: true,
      min: [0, 'Valor total não pode ser negativo']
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

export const Sale = mongoose.model<ISaleDocument>('Sale', SaleSchema);
