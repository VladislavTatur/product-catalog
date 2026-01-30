import { useMemo } from 'react';

import type { ProductType } from '../types/productType.ts';

export const useSort = (products: ProductType[], sortType: string) => {
  return useMemo(() => {
    if (!products || !sortType) return products || [];

    const sorted = [...products];

    switch (sortType) {
      case 'price_asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price_desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'title_A-Z':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'title_Z-A':
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      case '':
        return sorted;
      default:
        return sorted;
    }
  }, [products, sortType]);
};
