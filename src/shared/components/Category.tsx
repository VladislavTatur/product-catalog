import { useGetProductsCategoryQuery } from '@api/productsApi.ts';

import { setSelectedCategory } from '@store/slices/categorySlice.ts';
import { useAppDispatch, useAppSelector } from '@store/store.ts';

import { RadixSelect } from '../ui/select.tsx';

export const Category = () => {
  const dispatch = useAppDispatch();
  const selectedCategory = useAppSelector((state) => state.category.selectedCategory);
  const { data: categories } = useGetProductsCategoryQuery();

  const formatCategory = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const options = [
    { value: 'all', label: 'All Products' },
    ...(categories?.map((c) => ({ value: String(c), label: formatCategory(String(c)) })) ?? []),
  ];

  return (
    <RadixSelect
      value={selectedCategory}
      onValueChange={(value) => dispatch(setSelectedCategory(value))}
      options={options}
    />
  );
};
