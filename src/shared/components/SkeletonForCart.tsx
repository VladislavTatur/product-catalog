export const SkeletonForCart = () => (
  <>
    <div className="animate-pulse">
      <div className="h-9 w-56 rounded-lg bg-zinc-300 dark:bg-zinc-700 mb-2"></div>
      <div className="h-4 w-32 rounded bg-zinc-300 dark:bg-zinc-700"></div>
    </div>
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900/40 p-4">
      <div className="animate-pulse mb-4 last:mb-0">
        <div className="flex gap-4">
          <div className="h-24 w-24 flex-shrink-0 rounded-md bg-zinc-300 dark:bg-zinc-700"></div>
          <div className="flex-1">
            <div className="h-5 w-3/4 rounded bg-zinc-300 dark:bg-zinc-700 mb-3"></div>
            <div className="flex items-center justify-between gap-4">
              <div className="h-8 w-32 rounded bg-zinc-300 dark:bg-zinc-700"></div>
              <div className="h-6 w-20 rounded bg-zinc-300 dark:bg-zinc-700"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="animate-pulse">
      <div className="h-24 rounded-lg bg-zinc-300 dark:bg-zinc-700"></div>
    </div>
  </>
);
