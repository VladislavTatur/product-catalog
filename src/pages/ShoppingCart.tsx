import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useGetProductsQuery } from '../api/productsApi.ts';
import { SkeletonForCart } from '../shared/components/SkeletonForCart.tsx';
import { ROUTES } from '../shared/constants/links.ts';
import { clearCart, decrement, removeFromCart, setQuantity } from '../store/slices/cartSlice.ts';
import { useAppDispatch, useAppSelector } from '../store/store.ts';

const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

export const ShoppingCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.cart.items);
  const itemIds = Object.keys(items).map(Number);
  const { data: products, isLoading, isError } = useGetProductsQuery();
  const byId = new Map((products ?? []).map((p) => [p.id, p] as const));

  const rows = itemIds
    .map((id) => {
      const product = byId.get(id);
      return {
        id,
        quantity: items[id]?.quantity ?? 0,
        title: product?.title ?? 'Unknown product',
        price: product?.price ?? 0,
        image: product?.image,
      };
    })
    .filter((r) => r.quantity > 0);

  const total = rows.reduce((sum, r) => sum + r.price * r.quantity, 0);
  const totalItems = rows.reduce((sum, r) => sum + r.quantity, 0);

  if (isLoading) {
    return (
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 rounded-md bg-white p-4 shadow-sm border border-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 ">
        <SkeletonForCart />
      </main>
    );
  }

  if (!isLoading && rows.length === 0 && !isError) {
    return (
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
            <ShoppingBag size={48} className="text-zinc-400" />
          </div>

          <h1 className="mb-3 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Your cart is empty
          </h1>

          <p className="mb-8 max-w-md text-lg text-zinc-600 dark:text-zinc-300">
            Looks like you haven&apos;t added any products to your cart yet. Start shopping to fill
            it up!
          </p>

          <Link
            to={ROUTES.main}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-6 py-3 text-white hover:bg-zinc-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <ShoppingBag size={20} />
            <span className="font-semibold">Start Shopping</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 rounded-md bg-white p-4 shadow-sm border border-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 ">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Shopping Cart</h1>
          {rows.length > 0 && (
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </p>
          )}
        </div>

        {rows.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch(clearCart())}
            className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors"
          >
            <Trash2 size={16} />
            Clear cart
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/40 p-8 text-center">
          <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-zinc-900 dark:border-zinc-100 border-t-transparent"></div>
          <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">Loading your cart...</p>
        </div>
      ) : null}

      {isError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-semibold text-red-700">Failed to load cart items</p>
          <p className="mt-1 text-sm text-red-600">Please refresh the page or try again later.</p>
        </div>
      ) : null}

      {rows.length > 0 ? (
        <>
          <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
            <ul className="divide-y divide-zinc-200">
              {rows.map((r) => (
                <li
                  key={r.id}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center dark:bg-zinc-800/40/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-[3] min-w-0">
                    {r.image ? (
                      <img
                        src={r.image}
                        alt={r.title}
                        className="h-20 w-20 rounded-md object-contain border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                      />
                    ) : (
                      <div className="h-20 w-20 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700" />
                    )}
                    <div className=" overflow-hidden flex-1">
                      <p className=" truncate font-medium  text-zinc-900 dark:text-zinc-100">
                        {r.title}
                      </p>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                        {formatCurrency(r.price)} each
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-1 items-end justify-between gap-0 sm:gap-4 sm:items-center">
                    <div className=" inline-flex h-10 items-center rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900">
                      <button
                        type="button"
                        onClick={() => dispatch(decrement(r.id))}
                        className="h-10 w-10 rounded-l-lg hover:bg-zinc-100 dark:hover:bg-zinc-600 dark:bg-zinc-800 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <span className="text-lg">−</span>
                      </button>
                      <input
                        value={r.quantity}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (Number.isNaN(v) || v < 1) return;
                          dispatch(setQuantity({ id: r.id, quantity: v }));
                        }}
                        inputMode="numeric"
                        className="h-10 w-14 border-x border-zinc-300 dark:border-zinc-700  dark:bg-zinc-800 px-2 text-center text-sm font-medium focus:outline-none focus:ring-0 focus:bg-transparent"
                        aria-label="Quantity"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(setQuantity({ id: r.id, quantity: r.quantity + 1 }))
                        }
                        className="h-10 w-10 rounded-r-lg hover:bg-zinc-100 dark:hover:bg-zinc-600 dark:bg-zinc-800 transition-colors "
                        aria-label="Increase quantity"
                      >
                        <span className="text-lg">+</span>
                      </button>
                    </div>
                    <div className="flex gap-4 flex-wrap items-center justify-end">
                      <div className="min-w-28 text-right">
                        <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {formatCurrency(r.price * r.quantity)}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {r.quantity} × {formatCurrency(r.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => dispatch(removeFromCart(r.id))}
                        className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 px-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-600 dark:bg-zinc-800 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className=" rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/40 p-6">
            <div className="flex flex-wrap gap-5 items-center justify-between">
              <div>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Subtotal</p>
                <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  {formatCurrency(total)}
                </p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  Shipping and taxes calculated at checkout
                </p>
              </div>

              <div className="flex flex-wrap gap-3 justify-end  w-full md:w-auto">
                <Link
                  to={ROUTES.main}
                  className="inline-flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-600 dark:bg-zinc-800 transition-colors"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-400"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </main>
  );
};
