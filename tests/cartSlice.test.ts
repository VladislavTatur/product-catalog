import { describe, expect, it } from 'vitest';

import {
  addToCart,
  cartSlice,
  clearCart,
  decrement,
  removeFromCart,
  setQuantity,
} from '../src/store/slices/cartSlice';

describe('cartSlice', () => {
  it('adds items and accumulates quantity', () => {
    const s1 = cartSlice.reducer(undefined, addToCart({ id: 1, quantity: 2 }));
    const s2 = cartSlice.reducer(s1, addToCart({ id: 1, quantity: 3 }));
    expect(s2.items[1].quantity).toBe(5);
  });

  it('decrements and removes when reaching zero', () => {
    const s1 = cartSlice.reducer(undefined, addToCart({ id: 2, quantity: 1 }));
    const s2 = cartSlice.reducer(s1, decrement(2));
    expect(s2.items[2]).toBeUndefined();
  });

  it('sets quantity with minimum 1', () => {
    const s1 = cartSlice.reducer(undefined, setQuantity({ id: 3, quantity: 0 }));
    expect(s1.items[3].quantity).toBe(1);
  });

  it('removes item', () => {
    const s1 = cartSlice.reducer(undefined, addToCart({ id: 4 }));
    const s2 = cartSlice.reducer(s1, removeFromCart(4));
    expect(s2.items[4]).toBeUndefined();
  });

  it('clears cart', () => {
    const s1 = cartSlice.reducer(undefined, addToCart({ id: 1 }));
    const s2 = cartSlice.reducer(s1, clearCart());
    expect(Object.keys(s2.items)).toHaveLength(0);
  });
});
