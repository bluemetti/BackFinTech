export interface IFinancing {
  _id?: string;
  id?: string;
  customer: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'signed';
  termMonths: number;
  createdAt?: Date | string;
}

export interface CreateFinancingDTO {
  customer: string;
  amount: number;
  status?: 'pending' | 'approved' | 'rejected' | 'signed';
  termMonths: number;
}

export interface UpdateFinancingDTO {
  customer?: string;
  amount?: number;
  status?: 'pending' | 'approved' | 'rejected' | 'signed';
  termMonths?: number;
}
