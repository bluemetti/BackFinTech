import { AppError } from '../../middleware/errorHandler';
import { CreateProductDTO, IProduct, UpdateProductDTO } from '../../types';

export class MockProductService {
  private static products: IProduct[] = [
    {
      id: 'p-101',
      name: 'SUV Elite 2025',
      category: 'veiculos',
      sku: 'CAR-SUV-ELT-25',
      status: 'available',
      price: 189900,
      stock: 12,
      vendor: 'AutoPrime Motors',
      description: 'SUV híbrido premium com pacote ADAS completo',
      imageUrl: 'https://source.unsplash.com/random/800x600?car',
      engagementRewardPoints: 18000,
      lastSaleDate: '2025-11-05T10:30:00.000Z',
      totalSales: 37
    },
    {
      id: 'p-102',
      name: 'Notebook VisionBook X14',
      category: 'tecnologia',
      sku: 'TEC-NB-VBX14',
      status: 'available',
      price: 7499,
      stock: 48,
      vendor: 'VisionTech',
      description: 'Notebook ultrafino com processador M3 e 24GB RAM',
      imageUrl: 'https://source.unsplash.com/random/800x600?laptop',
      engagementRewardPoints: 750,
      lastSaleDate: '2025-11-04T15:15:00.000Z',
      totalSales: 152
    },
    {
      id: 'p-103',
      name: 'Apartamento Vista Parque',
      category: 'imoveis',
      sku: 'HOUSE-VISTA-PAR',
      status: 'out_of_stock',
      price: 890000,
      stock: 0,
      vendor: 'Construtora Horizonte',
      description: 'Apartamento 120m² com 3 suítes e varanda gourmet',
      imageUrl: 'https://source.unsplash.com/random/800x600?house',
      engagementRewardPoints: 30000,
      lastSaleDate: '2025-10-21T11:00:00.000Z',
      totalSales: 9
    },
    {
      id: 'p-104',
      name: 'Smartphone Nova X Pro',
      category: 'tecnologia',
      sku: 'TEC-SP-NVXPRO',
      status: 'available',
      price: 5899,
      stock: 76,
      vendor: 'Nova Mobile',
      description: 'Smartphone flagship com câmera tripla 108MP',
      imageUrl: 'https://source.unsplash.com/random/800x600?smartphone',
      engagementRewardPoints: 590,
      lastSaleDate: '2025-11-02T19:20:00.000Z',
      totalSales: 210
    }
  ];

  private static nextId = 200;

  static async findAll(): Promise<IProduct[]> {
    return [...this.products];
  }

  static async findById(id: string): Promise<IProduct> {
    const product = this.products.find(item => item.id === id);
    if (!product) {
      throw new AppError('Produto não encontrado', 404);
    }
    return { ...product };
  }

  static async create(data: CreateProductDTO): Promise<IProduct> {
    const newProduct: IProduct = {
      id: `p-${this.nextId++}`,
      name: data.name,
      category: data.category,
      sku: data.sku,
      status: data.status || 'available',
      price: data.price,
      stock: data.stock,
      vendor: data.vendor,
      description: data.description,
      imageUrl: data.imageUrl,
      engagementRewardPoints: data.engagementRewardPoints ?? 0,
      totalSales: 0,
      lastSaleDate: undefined
    };
    this.products.unshift(newProduct);
    return { ...newProduct };
  }

  static async update(id: string, data: UpdateProductDTO): Promise<IProduct> {
    const index = this.products.findIndex(item => item.id === id);
    if (index === -1) {
      throw new AppError('Produto não encontrado', 404);
    }

    this.products[index] = {
      ...this.products[index],
      ...data
    };
    return { ...this.products[index] };
  }

  static async delete(id: string): Promise<void> {
    const index = this.products.findIndex(item => item.id === id);
    if (index === -1) {
      throw new AppError('Produto não encontrado', 404);
    }
    this.products.splice(index, 1);
  }
}
