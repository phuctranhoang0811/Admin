import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DashboardMetrics, RevenueData } from '../../types';

interface DashboardState {
  metrics: DashboardMetrics | null;
  revenueData: RevenueData[];
  recentOrders: any[];
  topProducts: any[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  metrics: null,
  revenueData: [],
  recentOrders: [],
  topProducts: [],
  loading: false,
  error: null,
};

export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async () => {
    // Mock data for now
    const metrics: DashboardMetrics = {
      todayRevenue: 15420,
      weekRevenue: 87650,
      monthRevenue: 342100,
      todayOrders: 24,
      monthOrders: 486,
      newCustomers: 18,
      conversionRate: 3.2,
    };

    const revenueData: RevenueData[] = [
      { date: '2025-10-11', revenue: 12000, orders: 25 },
      { date: '2025-10-12', revenue: 15000, orders: 28 },
      { date: '2025-10-13', revenue: 18000, orders: 32 },
      { date: '2025-10-14', revenue: 14000, orders: 22 },
      { date: '2025-10-15', revenue: 16000, orders: 29 },
      { date: '2025-10-16', revenue: 20000, orders: 35 },
      { date: '2025-10-17', revenue: 22000, orders: 38 },
    ];

    return { metrics, revenueData };
  }
);

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.metrics = action.payload.metrics;
        state.revenueData = action.payload.revenueData;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch dashboard data';
      });
  },
});

export const { clearError } = dashboardSlice.actions;
export default dashboardSlice.reducer;