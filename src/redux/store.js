import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

const middlewareConfig = {
  serializableCheck: false,
  immutableCheck: false,
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware(middlewareConfig),
  devTools: __DEV__,
});