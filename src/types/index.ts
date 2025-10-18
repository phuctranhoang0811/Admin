// Core Data Types for E-commerce Admin Dashboard

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'staff';
  avatar?: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address: Address[];
  totalOrders: number;
  totalSpent: number;
  createdAt: string;
  city?: string;
  state?: string;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  sku: string;
  price: number;
  salePrice?: number;
  images: string[];
  videos?: string[];
  category: Category;
  materials: Material[];
  inventory: number;
  variants: ProductVariant[];
  customFields: CustomField[];
  isCustomMade: boolean;
  measurementFields?: MeasurementField[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  sku: string;
  price?: number;
  inventory: number;
  attributes: { [key: string]: string }; // e.g., { color: 'red', size: 'M' }
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  parentId?: string;
}

export interface Material {
  id: string;
  name: string;
  description?: string;
}

export interface CustomField {
  id: string;
  name: string;
  type: 'text' | 'number' | 'boolean' | 'select';
  value: any;
  options?: string[]; // for select type
}

export interface MeasurementField {
  id: string;
  name: string;
  label: string;
  unit: 'inches' | 'cm';
  required: boolean;
  description?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: Customer;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress: Address;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  paymentMethod: string;
  shippingMethod: string;
  trackingNumber?: string;
  carrier?: 'USPS' | 'UPS' | 'FedEx';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  price: number;
  customMeasurements?: { [key: string]: number };
  notes?: string;
}

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';
export type FulfillmentStatus = 'unfulfilled' | 'processing' | 'shipped' | 'delivered' | 'canceled' | 'returned';

export interface DiscountCode {
  id: string;
  code: string;
  description?: string;
  type: 'percentage' | 'fixed_amount' | 'free_shipping';
  value: number; // percentage (1-100) or fixed amount
  conditions: DiscountConditions;
  usageLimit?: number;
  usedCount: number;
  startDate: string;
  endDate?: string;
  isActive: boolean;
  applicableProducts?: string[]; // product IDs
  applicableCategories?: string[]; // category IDs
}

export interface DiscountConditions {
  minimumOrderValue?: number;
  firstTimeCustomer?: boolean;
  maxUsesPerCustomer?: number;
}

// Analytics & Reports
export interface DashboardMetrics {
  todayRevenue: number;
  weekRevenue: number;
  monthRevenue: number;
  todayOrders: number;
  monthOrders: number;
  newCustomers: number;
  conversionRate: number;
}

export interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
}

export interface ProductAnalytics {
  productId: string;
  productName: string;
  totalSold: number;
  revenue: number;
  viewCount: number;
}

export interface CustomerAnalytics {
  customerId: string;
  customerName: string;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
}

// UI State Types
export interface FilterState {
  search?: string;
  status?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  category?: string;
  page: number;
  limit: number;
}

export interface TableColumn {
  id: string;
  label: string;
  minWidth?: number;
  align?: 'left' | 'right' | 'center';
  format?: (value: any) => string;
}

export interface ActionMenuItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}