type Props = {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const Pagination = ({ page, totalPages, onPageChange }: Props) => {
  if (totalPages <= 1) return null;

  const safePage = clamp(page, 1, totalPages);

  const pagesToShow = (() => {
    const set = new Set<number>([1, totalPages]);
    for (let p = safePage - 1; p <= safePage + 1; p += 1) {
      if (p >= 1 && p <= totalPages) set.add(p);
    }
    return Array.from(set).sort((a, b) => a - b);
  })();

  return (
    <nav className="flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, safePage - 1))}
        disabled={safePage <= 1}
        className="h-9 rounded-md border border-zinc-200 bg-white px-3 text-sm font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        aria-label="Previous page"
      >
        Prev
      </button>

      {pagesToShow.map((p, idx) => {
        const prev = pagesToShow[idx - 1];
        const gap = prev != null && p - prev > 1;

        return (
          <span key={p} className="flex items-center gap-2">
            {gap ? <span className="px-1 text-zinc-500 dark:text-zinc-400">…</span> : null}
            <button
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === safePage ? 'page' : undefined}
              className={`h-9 w-9 rounded-md border border-zinc-200 text-sm font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800 ${
                p === safePage
                  ? 'bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200'
                  : 'bg-white dark:bg-zinc-900'
              }`}
            >
              {p}
            </button>
          </span>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
        disabled={safePage >= totalPages}
        className="h-9 rounded-md border border-zinc-200 bg-white px-3 text-sm font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        aria-label="Next page"
      >
        Next
      </button>
    </nav>
  );
};
