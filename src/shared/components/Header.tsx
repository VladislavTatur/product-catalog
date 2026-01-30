import { Logo } from './Logo.tsx';
import { ShoppingCart } from './ShoppingCart.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

import { selectCartTotalQuantity } from '@store/selectors/cartSelectors.ts';
import { useAppSelector } from '@store/store.ts';

export const Header = () => {
  const cartCount = useAppSelector(selectCartTotalQuantity);

  return (
    <header className="sticky top-0 z-50 mb-3 rounded-md bg-white text-black shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <Logo />
        <div className="flex items-center justify-between">
          <ShoppingCart numberProducts={cartCount} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
