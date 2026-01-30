import type { RootState } from '../store.ts';

export const selectCartTotalQuantity = (state: RootState) =>
  Object.values(state.cart.items).reduce((sum, item) => sum + item.quantity, 0);
