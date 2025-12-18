export interface ProductItem {
  id: number;
  productId: string;
  price: number;
  quantity: number;
  product?: Product;
}

export interface Bill {
  id: number;
  billingDate: Date;
  customerId: number;
  productItems: ProductItem[];
  customer?: any;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  promotion: number;
}

