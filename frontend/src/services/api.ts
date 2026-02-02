import axios from 'axios';
import {
  Product,
  ProductsResponse,
  Order,
  CreateOrderRequest,
  CheckoutRequest,
} from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user) {
    const { customerId, role } = JSON.parse(user);
    config.headers['X-Customer-Id'] = customerId;
    config.headers['X-User-Role'] = role;
  }
  return config;
});

export const productAPI = {
  getProducts: async (params?: {
    search?: string;
    page?: number;
    limit?: number;
    sort?: string;
  }): Promise<ProductsResponse> => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  getProduct: async (id: number): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  createProduct: async (data: {
    name: string;
    description?: string;
    price: string;
    stock: number;
  }): Promise<Product> => {
    const response = await api.post('/products', data);
    return response.data;
  },
};

export const orderAPI = {
  createOrder: async (data: CreateOrderRequest): Promise<Order> => {
    const response = await api.post('/orders', data);
    return response.data;
  },

  getOrder: async (id: number): Promise<Order> => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  checkout: async (orderId: number, data: CheckoutRequest): Promise<Order> => {
    const response = await api.post(`/orders/${orderId}/checkout`, data);
    return response.data.order;
  },
};

export default api;
