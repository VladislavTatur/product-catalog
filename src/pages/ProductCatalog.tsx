import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import { useGetProductsByCategoryQuery, useGetProductsQuery } from '../api/productsApi.ts';
import { Category } from '../shared/components/Category.tsx';
import { ProductCards } from '../shared/components/ProductCards.tsx';
import { ProductSort } from '../shared/components/ProductSort.tsx';
import { SearchField } from '../shared/components/SearchField.tsx';
import { SkeletonForCards } from '../shared/components/SkeletonForCards.tsx';
import { useSearch } from '../shared/hooks/useSearch.tsx';
import { useSort } from '../shared/hooks/useSort.ts';
import { Pagination } from '../shared/ui/pagination.tsx';
import { setSearch } from '../store/slices/searchSlice.ts';
import { useAppDispatch, useAppSelector } from '../store/store.ts';

export const ProductCatalog = () => {
  const selectedCategory = useAppSelector((state) => state.category.selectedCategory);
  const search = useAppSelector((state) => state.search.search);
  const dispatch = useAppDispatch();

  const {
    data: products,
    isLoading,
    isFetching,
  } = useGetProductsQuery(undefined, {
    skip: selectedCategory !== 'all',
  });
  const productsByCategory = useGetProductsByCategoryQuery(selectedCategory.toLowerCase(), {
    skip: selectedCategory === 'all',
  });

  const isCategoryLoading = productsByCategory.isLoading || productsByCategory.isFetching;
  const loading = isLoading || isCategoryLoading;
  const isFetchingData = isFetching || productsByCategory.isFetching;

  const data = selectedCategory === 'all' ? products : productsByCategory.data;
  const [selectionSorting, setSelectionSorting] = useState('');

  const prevCategoryRef = useRef(selectedCategory);

  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get('page') ?? '1');
  const page = Number.isFinite(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1;
  const perPage = 12;

  const sortProduct = useSort(data || [], selectionSorting);

  const find = useSearch(sortProduct, search);
  const forRendering = search.length >= 1 ? find : sortProduct;

  const { paged, totalPages, safePage } = useMemo(() => {
    const total = forRendering.length;
    const pages = Math.max(1, Math.ceil(total / perPage));
    const safePage = Math.min(pages, Math.max(1, page));
    const start = (safePage - 1) * perPage;
    const end = start + perPage;
    return {
      paged: forRendering.slice(start, end),
      totalPages: pages,
      safePage,
    };
  }, [forRendering, page, perPage]);

  const setPage = useCallback(
    (nextPage: number) => {
      const params = new URLSearchParams(searchParams);
      params.set('page', String(nextPage));
      setSearchParams(params, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const handleClearSearch = useCallback(() => {
    dispatch(setSearch(''));
  }, [dispatch]);

  const handleSearch = (searchValue: string) => {
    dispatch(setSearch(searchValue));
    setPage(1);
  };

  useEffect(() => {
    if (loading) return;
    if (page !== safePage) {
      setPage(safePage);
    }
  }, [loading, page, safePage, setPage]);

  useEffect(() => {
    if (prevCategoryRef.current !== selectedCategory) {
      prevCategoryRef.current = selectedCategory;
      setPage(1);
    }
  }, [selectedCategory, setPage]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [safePage]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 rounded-md bg-white p-4 shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
      <div className="flex flex-wrap items-center gap-2 pb-2">
        <h1 className="text-3xl font-semibold below-1080:w-full">Product Catalog</h1>
        <Category />
        <ProductSort value={selectionSorting} onChange={setSelectionSorting} />
        <SearchField onSearch={handleSearch} delay={1500} placeholder="Search products..." />
      </div>

      {search && find.length >= 1 && !loading && !isFetchingData ? (
        <p className="text-sm text-zinc-700 dark:text-zinc-300">{find.length} products found</p>
      ) : null}

      {loading && !isFetchingData ? (
        <div className="space-y-4">
          <SkeletonForCards />
        </div>
      ) : (
        <>
          {isFetchingData ? (
            <div className="space-y-4">
              <SkeletonForCards />
            </div>
          ) : (
            <>
              {forRendering.length > 0 ? (
                <>
                  <ProductCards
                    products={paged || []}
                    searchQuery={search}
                    categoryName={selectedCategory}
                    onClearSearch={handleClearSearch}
                  />
                  {totalPages > 1 && (
                    <div className="flex flex-col gap-2 pt-2">
                      <Pagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
                    </div>
                  )}
                </>
              ) : (
                <ProductCards
                  products={[]}
                  searchQuery={search}
                  categoryName={selectedCategory}
                  onClearSearch={handleClearSearch}
                />
              )}
            </>
          )}
        </>
      )}
    </main>
  );
};
