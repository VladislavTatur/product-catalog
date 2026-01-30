import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';

import { ProductCard } from '@shared/components/ProductCard.tsx';
import { cartSlice } from '@store/slices/cartSlice.ts';

describe('ProductCard', () => {
  it('dispatches addToCart', () => {
    const store = configureStore({ reducer: { cart: cartSlice.reducer } });

    render(
      <Provider store={store}>
        <ProductCard
          productCart={{
            id: 1,
            title: 'Test product',
            price: 10,
            description: 'desc',
            category: 'c',
            image: 'img',
            rating: { rate: 4, count: 10 },
          }}
        />
      </Provider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    expect(store.getState().cart.items[1].quantity).toBe(1);
  });
});
