export interface Product {
  id: string;
  code: string;
  name: string;
  description: string;
  category: 'Anéis' | 'Colares' | 'Brincos' | 'Pulseiras' | 'Relógios';
  price: number;
  discountPercent?: number;
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  material: string;
  weight?: string;
}

export interface OrderRequest {
  productId: string;
  productName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  message?: string;
}
