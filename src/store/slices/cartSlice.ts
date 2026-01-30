import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type CartItem = {
  id: number;
  quantity: number;
};

export type CartState = {
  items: Record<number, CartItem>;
};

const STORAGE_KEY = 'cart';

export const loadCartFromStorage = (): CartState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: {} };
    const parsed = JSON.parse(raw) as CartState | Record<number, CartItem>;
    if ('items' in (parsed as CartState)) return parsed as CartState;
    return { items: parsed as Record<number, CartItem> };
  } catch {
    return { items: {} };
  }
};

export const saveCartToStorage = (state: CartState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
};

const initialState: CartState = { items: {} };

type AddPayload = { id: number; quantity?: number };

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, { payload }: PayloadAction<AddPayload>) => {
      const quantity = Math.max(1, payload.quantity ?? 1);
      const existing = state.items[payload.id];
      state.items[payload.id] = {
        id: payload.id,
        quantity: (existing?.quantity ?? 0) + quantity,
      };
    },
    removeFromCart: (state, { payload }: PayloadAction<number>) => {
      delete state.items[payload];
    },
    setQuantity: (state, { payload }: PayloadAction<{ id: number; quantity: number }>) => {
      const quantity = Math.max(1, payload.quantity);
      if (!state.items[payload.id]) state.items[payload.id] = { id: payload.id, quantity };
      state.items[payload.id].quantity = quantity;
    },
    decrement: (state, { payload }: PayloadAction<number>) => {
      const item = state.items[payload];
      if (!item) return;
      item.quantity -= 1;
      if (item.quantity <= 0) delete state.items[payload];
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addToCart, removeFromCart, setQuantity, decrement, clearCart } = cartSlice.actions;
