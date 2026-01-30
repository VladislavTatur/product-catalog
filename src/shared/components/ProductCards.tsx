import { Search, ShoppingBag } from 'lucide-react';

import { ProductCard } from './ProductCard.tsx';

import type { ProductType } from '../types/productType.ts';

type Props = {
  products: ProductType[];
  searchQuery?: string;
  categoryName?: string;
  onClearSearch?: () => void;
};

export const ProductCards = ({ products, searchQuery = '', categoryName = '' }: Props) => {
  if (products.length === 0) {
    const hasSearch = searchQuery.trim().length > 0;
    const hasCategory = categoryName && categoryName.toLowerCase() !== 'all';

    return (
      <div className="flex flex-1 flex-col items-center justify-center rounded-md bg-white p-8 py-16 border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
          {hasSearch ? (
            <Search size={48} className="text-zinc-400 dark:text-zinc-500" />
          ) : (
            <ShoppingBag size={48} className="text-zinc-400 dark:text-zinc-500" />
          )}
        </div>

        <h2 className="mb-3 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          {hasSearch ? 'No products found' : 'No products available'}
        </h2>

        <p className="mb-8 max-w-md text-center text-zinc-600 dark:text-zinc-300">
          {hasSearch
            ? `No products match your search "${searchQuery}". Try different keywords.`
            : hasCategory
              ? `No products found in "${categoryName}" category. Try another category or view all products.`
              : 'There are currently no products available. Please check back later.'}
        </p>

        <div className="flex flex-wrap gap-3 justify-center"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4 rounded-md bg-zinc-100 dark:bg-zinc-800 p-4">
      {products.map((product) => (
        <ProductCard key={product.id} productCart={product} />
      ))}
    </div>
  );
};
