import { ShoppingCart as ShoppingCartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../constants/links.ts';

type Props = { numberProducts?: number };

export const ShoppingCart = ({ numberProducts = 0 }: Props) => {
  return (
    <Link to={ROUTES.shopping_cart}>
      <button
        type="button"
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800"
        aria-label="Shopping cart"
      >
        <ShoppingCartIcon size={18} />
        {numberProducts > 0 && (
          <span className="absolute -right-1 -top-1 inline-flex min-w-[18px] items-center justify-center rounded-full bg-zinc-900 px-1.5 py-0.5 text-[11px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
            {numberProducts}
          </span>
        )}
      </button>
    </Link>
  );
};
