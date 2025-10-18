import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { DiscountCode } from '../../types';

interface MarketingState {
  discountCodes: DiscountCode[];
  loading: boolean;
  error: string | null;
}

const initialState: MarketingState = {
  discountCodes: [],
  loading: false,
  error: null,
};

export const fetchDiscountCodes = createAsyncThunk(
  'marketing/fetchDiscountCodes',
  async () => {
    // Mock data
    const discountCodes: DiscountCode[] = [];
    return discountCodes;
  }
);

const marketingSlice = createSlice({
  name: 'marketing',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDiscountCodes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDiscountCodes.fulfilled, (state, action) => {
        state.loading = false;
        state.discountCodes = action.payload;
      })
      .addCase(fetchDiscountCodes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch discount codes';
      });
  },
});

export default marketingSlice.reducer;