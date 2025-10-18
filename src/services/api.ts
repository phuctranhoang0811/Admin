import axios from 'axios';
import { User, Order, Product, Customer, DiscountCode } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// Dashboard API
export const dashboardAPI = {
  getMetrics: () => api.get('/dashboard/metrics'),
  getRevenueData: (period: string) => api.get(`/dashboard/revenue?period=${period}`),
  getRecentOrders: () => api.get('/dashboard/recent-orders'),
  getTopProducts: () => api.get('/dashboard/top-products'),
};

// Orders API
export const ordersAPI = {
  getOrders: (params: any) => api.get('/orders', { params }),
  getOrder: (id: string) => api.get(`/orders/${id}`),
  updateOrder: (id: string, data: Partial<Order>) => 
    api.put(`/orders/${id}`, data),
  updateOrderStatus: (id: string, status: string, trackingInfo?: any) =>
    api.patch(`/orders/${id}/status`, { status, ...trackingInfo }),
  generateInvoice: (id: string) => api.get(`/orders/${id}/invoice`),
  generatePackingSlip: (id: string) => api.get(`/orders/${id}/packing-slip`),
};

// Products API
export const productsAPI = {
  getProducts: (params: any) => api.get('/products', { params }),
  getProduct: (id: string) => api.get(`/products/${id}`),
  createProduct: (data: Partial<Product>) => api.post('/products', data),
  updateProduct: (id: string, data: Partial<Product>) => 
    api.put(`/products/${id}`, data),
  deleteProduct: (id: string) => api.delete(`/products/${id}`),
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/products/upload-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getCategories: () => api.get('/products/categories'),
  getMaterials: () => api.get('/products/materials'),
};

// Customers API
export const customersAPI = {
  getCustomers: (params: any) => api.get('/customers', { params }),
  getCustomer: (id: string) => api.get(`/customers/${id}`),
  updateCustomer: (id: string, data: Partial<Customer>) =>
    api.put(`/customers/${id}`, data),
  getCustomerOrders: (id: string) => api.get(`/customers/${id}/orders`),
};

// Marketing API
export const marketingAPI = {
  getDiscountCodes: () => api.get('/marketing/discount-codes'),
  createDiscountCode: (data: Partial<DiscountCode>) =>
    api.post('/marketing/discount-codes', data),
  updateDiscountCode: (id: string, data: Partial<DiscountCode>) =>
    api.put(`/marketing/discount-codes/${id}`, data),
  deleteDiscountCode: (id: string) =>
    api.delete(`/marketing/discount-codes/${id}`),
  validateDiscountCode: (code: string) =>
    api.get(`/marketing/discount-codes/validate/${code}`),
};

// Analytics API
export const analyticsAPI = {
  getRevenue: (params: any) => api.get('/analytics/revenue', { params }),
  getProductAnalytics: (params: any) => api.get('/analytics/products', { params }),
  getCustomerAnalytics: (params: any) => api.get('/analytics/customers', { params }),
  getSalesReport: (params: any) => api.get('/analytics/sales-report', { params }),
};

export default api;