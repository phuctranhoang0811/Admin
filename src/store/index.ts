import { configureStore } from '@reduxjs/toolkit';
import dashboardSlice from './slices/dashboardSlice';
import ordersSlice from './slices/ordersSlice';
import productsSlice from './slices/productsSlice';
import customersSlice from './slices/customersSlice';
import marketingSlice from './slices/marketingSlice';
import analyticsSlice from './slices/analyticsSlice';
import authSlice from './slices/authSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    dashboard: dashboardSlice,
    orders: ordersSlice,
    products: productsSlice,
    customers: customersSlice,
    marketing: marketingSlice,
    analytics: analyticsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;