export interface CartItem {
  id: number;
  quantity: number;
}

export type Cart = Record<number, CartItem>;
