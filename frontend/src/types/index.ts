export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: string;
  stock: number;
  createdAt: string;
}

export interface ProductsResponse {
  data: Product[];
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface OrderItem {
  productId: number;
  quantity: number;
}

export interface OrderItemResponse {
  id: number;
  product: {
    id: number;
    name: string;
  };
  quantity: number;
  unitPrice: string;
  subtotal: string;
}

export interface Order {
  id: number;
  customerId: string;
  status: 'pending' | 'paid' | 'cancelled';
  total: string;
  items: OrderItemResponse[];
  createdAt: string;
}

export interface CreateOrderRequest {
  items: OrderItem[];
}

export interface PaymentData {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
}

export interface CheckoutRequest {
  payment: PaymentData;
}

export interface User {
  customerId: string;
  role: 'ADMIN' | 'CLIENT';
}

export interface CartItem {
  product: Product;
  quantity: number;
}
