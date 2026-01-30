import { useState } from 'react';

import { selectCartTotalQuantity } from '@store/selectors/cartSelectors.ts';
import { addToCart } from '@store/slices/cartSlice.ts';
import { useAppDispatch, useAppSelector } from '@store/store.ts';
import type { ProductType } from '../types/productType.ts';
import { toast } from '../ui/toast.tsx';

type Props = {
  productCart: ProductType;
  quantityInStock?: number;
};

export const ProductCard = ({ productCart, quantityInStock = 1 }: Props) => {
  const { image, price, title, description, id } = productCart;
  const [count, setCount] = useState(1);
  const dispatch = useAppDispatch();
  const totalQuantity = useAppSelector(selectCartTotalQuantity);

  const addToCartHandler = () => {
    const newTotalQuantity = totalQuantity + count;
    dispatch(addToCart({ id, quantity: count }));
    toast({
      title: 'Added to cart',
      description: `${count} item(s) added. Total in cart: ${newTotalQuantity}`,
      duration: 3000,
    });
    setCount(1);
  };

  return (
    <div className="flex flex-col rounded-md bg-white p-4 shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
      <div className="flex items-center justify-center pb-3">
        <img src={image} alt={title} className="h-[200px] w-full max-w-[170px] object-contain" />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3">
        <h3 className="truncate text-sm font-semibold" title={title}>
          {title}
        </h3>

        <div>
          <p
            className="max-h-[5.5rem] overflow-hidden text-sm line-clamp-4 mb-2 text-zinc-700 dark:text-zinc-300"
            title={description}
          >
            {description}
          </p>

          <div className="mt-2 text-right text-sm">
            {quantityInStock > 0 ? (
              <span className="font-medium text-emerald-600">In Stock</span>
            ) : (
              <span className="font-medium text-rose-600">Out of stock</span>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="font-semibold">$ {price.toFixed(2)}</span>
            <div className="flex items-center gap-2">
              <div className="inline-flex h-9 items-center rounded-md border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setCount((v) => Math.max(1, v - 1))}
                  className="h-9 w-9 rounded-l-md hover:bg-zinc-100 dark:hover:bg-zinc-600 disabled:opacity-40 disabled:cursor-not-allowed "
                  aria-label="Decrease quantity"
                  disabled={count === 1}
                >
                  −
                </button>
                <span
                  className="min-w-8 px-2 text-center text-sm font-semibold"
                  aria-label="Quantity"
                >
                  {count}
                </span>
                <button
                  type="button"
                  onClick={() => setCount((v) => v + 1)}
                  className="h-9 w-9 rounded-r-md hover:bg-zinc-100 dark:hover:bg-zinc-600"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={addToCartHandler}
                disabled={quantityInStock <= 0}
                className="inline-flex h-9 items-center justify-center rounded-md bg-zinc-900 px-3 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
