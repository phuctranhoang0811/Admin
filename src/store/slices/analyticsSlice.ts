import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ProductAnalytics, CustomerAnalytics } from '../../types';

interface AnalyticsState {
  productAnalytics: ProductAnalytics[];
  customerAnalytics: CustomerAnalytics[];
  loading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  productAnalytics: [],
  customerAnalytics: [],
  loading: false,
  error: null,
};

export const fetchAnalytics = createAsyncThunk(
  'analytics/fetchAnalytics',
  async () => {
    // Mock data
    const productAnalytics: ProductAnalytics[] = [];
    const customerAnalytics: CustomerAnalytics[] = [];
    return { productAnalytics, customerAnalytics };
  }
);

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.loading = false;
        state.productAnalytics = action.payload.productAnalytics;
        state.customerAnalytics = action.payload.customerAnalytics;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch analytics';
      });
  },
});

export default analyticsSlice.reducer;