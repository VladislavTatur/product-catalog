import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { ProductCategoryType, ProductType } from '../shared/types/productType.ts';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com/' }),
  tagTypes: ['Products', 'Categories'],
  endpoints: (build) => ({
    getProducts: build.query<ProductType[], void>({
      query: () => `products`,
      providesTags: ['Products'],
    }),
    getProductsCategory: build.query<ProductCategoryType[], void>({
      query: () => `products/categories`,
      providesTags: ['Categories'],
    }),
    getProductsByCategory: build.query<ProductType[], string>({
      query: (category) => `products/category/${category}`,
      providesTags: ['Products'],
    }),
  }),
});
export const { useGetProductsQuery, useGetProductsCategoryQuery, useGetProductsByCategoryQuery } =
  productsApi;
