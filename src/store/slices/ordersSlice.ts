import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Order, FilterState } from '../../types';

interface OrdersState {
  orders: Order[];
  selectedOrder: Order | null;
  filters: FilterState;
  loading: boolean;
  error: string | null;
  total: number;
}

const initialState: OrdersState = {
  orders: [],
  selectedOrder: null,
  filters: {
    page: 1,
    limit: 25,
  },
  loading: false,
  error: null,
  total: 0,
};

export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (filters: FilterState) => {
    // Mock API call - replace with actual API
    const mockOrders: Order[] = [
      {
        id: '1',
        orderNumber: 'ORD-001',
        customer: {
          id: '1',
          firstName: 'Sarah',
          lastName: 'Johnson',
          email: 'sarah.johnson@email.com',
          address: [],
          totalOrders: 3,
          totalSpent: 1250,
          createdAt: '2025-10-15T10:00:00Z',
        },
        items: [],
        shippingAddress: {
          id: '1',
          firstName: 'Sarah',
          lastName: 'Johnson',
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'US',
          isDefault: true,
        },
        billingAddress: {
          id: '1',
          firstName: 'Sarah',
          lastName: 'Johnson',
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'US',
          isDefault: true,
        },
        subtotal: 450,
        tax: 36,
        shipping: 15,
        discount: 0,
        total: 501,
        paymentStatus: 'paid',
        fulfillmentStatus: 'processing',
        paymentMethod: 'Credit Card',
        shippingMethod: 'Standard',
        createdAt: '2025-10-17T14:30:00Z',
        updatedAt: '2025-10-17T14:30:00Z',
      },
    ];

    return { orders: mockOrders, total: mockOrders.length };
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ orderId, status, trackingNumber, carrier }: {
    orderId: string;
    status: string;
    trackingNumber?: string;
    carrier?: string;
  }) => {
    // Mock API call
    return { orderId, status, trackingNumber, carrier };
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<FilterState>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
    },
    setSelectedOrder: (state, action: PayloadAction<Order>) => {
      state.selectedOrder = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.orders;
        state.total = action.payload.total;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch orders';
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const { orderId, status } = action.payload;
        const orderIndex = state.orders.findIndex(order => order.id === orderId);
        if (orderIndex !== -1) {
          state.orders[orderIndex].fulfillmentStatus = status as any;
        }
      });
  },
});

export const { setFilters, clearSelectedOrder, setSelectedOrder } = ordersSlice.actions;
export default ordersSlice.reducer;