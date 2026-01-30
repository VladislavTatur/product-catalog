import { configureStore } from '@reduxjs/toolkit';
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import { cartSlice, loadCartFromStorage, saveCartToStorage } from './slices/cartSlice.ts';
import { categorySlice } from './slices/categorySlice.ts';
import { searchSlice } from './slices/searchSlice.ts';
import { themeSlice } from './slices/themeSlice.ts';

import { productsApi } from '../api/productsApi.ts';

const preloadedCart = typeof window !== 'undefined' ? loadCartFromStorage() : { items: {} };

export const store = configureStore({
  reducer: {
    category: categorySlice.reducer,
    search: searchSlice.reducer,
    cart: cartSlice.reducer,
    theme: themeSlice.reducer,

    [productsApi.reducerPath]: productsApi.reducer,
  },
  preloadedState: {
    cart: preloadedCart,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(productsApi.middleware),
});

let lastSaved = '';
store.subscribe(() => {
  const state = store.getState();
  const serialized = JSON.stringify(state.cart);
  if (serialized === lastSaved) return;
  lastSaved = serialized;
  saveCartToStorage(state.cart);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();
