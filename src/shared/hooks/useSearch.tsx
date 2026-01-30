import type { ProductType } from '../types/productType.ts';

export const useSearch = (products: ProductType[], search: string) => {
  return products.filter((product) => {
    return (
      product.title.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase())
    );
  });
};
