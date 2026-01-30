import { Search, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useDebouncedCallback } from 'use-debounce';

type SearchFieldProps = {
  onSearch: (query: string) => void;
  placeholder?: string;
  delay?: number;
};

type SearchFormData = {
  searchQuery: string;
};

export const SearchField = ({
  onSearch,
  placeholder = 'Enter the product name',
  delay = 300,
}: SearchFieldProps) => {
  const { register, handleSubmit, watch, reset } = useForm<SearchFormData>({
    defaultValues: {
      searchQuery: '',
    },
  });

  const searchQuery = watch('searchQuery');

  const debouncedSearch = useDebouncedCallback((value: string) => {
    onSearch(value);
  }, delay);

  const handleInputChange = (value: string) => {
    debouncedSearch(value);
  };

  const onSubmit = (data: SearchFormData) => {
    onSearch(data.searchQuery);
  };

  const handleClear = () => {
    reset({ searchQuery: '' });
    onSearch('');
    debouncedSearch.cancel();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex h-10 w-full max-w-[420px] items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
    >
      <input
        className="h-full w-full bg-transparent px-2 text-sm outline-none"
        placeholder={placeholder}
        {...register('searchQuery', { onChange: (e) => handleInputChange(e.target.value) })}
      />

      {searchQuery ? (
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
          aria-label="Clear"
        >
          <X size={16} />
        </button>
      ) : null}

      <button
        type="submit"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={!searchQuery?.trim()}
        aria-label="Search"
      >
        <Search size={16} />
      </button>
    </form>
  );
};
