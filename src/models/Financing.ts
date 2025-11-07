import mongoose, { Schema, Document } from 'mongoose';
import { IFinancing } from '../types';

export interface IFinancingDocument extends IFinancing, Document {}

const FinancingSchema = new Schema<IFinancingDocument>(
  {
    customer: {
      type: String,
      required: [true, 'Nome do cliente é obrigatório'],
      trim: true
    },
    amount: {
      type: Number,
      required: [true, 'Valor do financiamento é obrigatório'],
      min: [0, 'Valor não pode ser negativo']
    },
    termMonths: {
      type: Number,
      required: [true, 'Prazo em meses é obrigatório'],
      min: [1, 'Prazo mínimo é 1 mês']
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'approved', 'rejected', 'signed'],
      default: 'pending',
      index: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret.__v;
        return ret;
      }
    }
  }
);

export const Financing = mongoose.model<IFinancingDocument>('Financing', FinancingSchema);
