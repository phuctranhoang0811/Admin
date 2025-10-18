import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Product } from '../../types';

interface ProductsState {
  products: Product[];
  selectedProduct: Product | null;
  categories: any[];
  materials: any[];
  loading: boolean;
  error: string | null;
  total: number;
}

const initialState: ProductsState = {
  products: [],
  selectedProduct: null,
  categories: [],
  materials: [],
  loading: false,
  error: null,
  total: 0,
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    // Mock data
    const products: Product[] = [];
    return { products, total: products.length };
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });
  },
});

export default productsSlice.reducer;