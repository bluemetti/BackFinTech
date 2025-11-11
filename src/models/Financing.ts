import mongoose, { Schema, Document } from 'mongoose';
import { IFinancing } from '../types';

export interface IFinancingDocument extends Document, Omit<IFinancing, '_id' | 'id'> {}

const FinancingSchema = new Schema<IFinancingDocument>(
  {
    customer: {
      type: String,
      required: [true, 'Nome do cliente e obrigatorio'],
      trim: true
    },
    amount: {
      type: Number,
      required: [true, 'Valor do financiamento e obrigatorio'],
      min: [0, 'Valor nao pode ser negativo']
    },
    termMonths: {
      type: Number,
      required: [true, 'Prazo em meses e obrigatorio'],
      min: [1, 'Prazo minimo e 1 mes']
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
      transform: (_doc, ret: Record<string, any>) => {
        ret.id = ret._id?.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

export const Financing = mongoose.model<IFinancingDocument>('Financing', FinancingSchema);
