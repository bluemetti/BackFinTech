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

export interface IProduct {
  _id?: string;
  id?: string;
  name: string;
  category: string;
  sku: string;
  status: 'available' | 'out_of_stock' | 'inactive';
  price: number;
  stock: number;
  vendor?: string;
  description?: string;
  imageUrl?: string;
  engagementRewardPoints: number;
  lastSaleDate?: Date | string;
  totalSales: number;
  createdAt?: Date | string;
}

export interface CreateProductDTO {
  name: string;
  category: string;
  sku: string;
  status?: 'available' | 'out_of_stock' | 'inactive';
  price: number;
  stock: number;
  vendor?: string;
  description?: string;
  imageUrl?: string;
  engagementRewardPoints?: number;
}

export interface UpdateProductDTO extends Partial<CreateProductDTO> {
  lastSaleDate?: Date | string;
  totalSales?: number;
}

export interface ISale {
  _id?: string;
  id?: string;
  productId: string;
  productName: string;
  customer: string;
  channel: 'online' | 'store' | 'marketplace';
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  status: 'processing' | 'paid' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  pointsEarned: number;
  pointsUsed: number;
  engagementStatus: 'pending' | 'synced' | 'error';
  saleDate: Date | string;
  totalValue: number;
  createdAt?: Date | string;
}

export interface CreateSaleDTO {
  productId: string;
  productName: string;
  customer: string;
  channel?: 'online' | 'store' | 'marketplace';
  quantity: number;
  unitPrice: number;
  discountPercent?: number;
  status?: 'processing' | 'paid' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  pointsEarned?: number;
  pointsUsed?: number;
  engagementStatus?: 'pending' | 'synced' | 'error';
  saleDate?: Date | string;
}

export interface UpdateSaleDTO extends Partial<CreateSaleDTO> {
  totalValue?: number;
}
