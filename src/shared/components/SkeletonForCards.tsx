export const SkeletonForCards = () => (
  <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4 rounded-md bg-zinc-100 p-4 dark:bg-zinc-800">
    {Array.from({ length: 8 }).map((_, index) => (
      <div key={index} className="animate-pulse">
        <div className="h-80 w-full rounded-md bg-zinc-300 dark:bg-zinc-700 mb-3"></div>
        <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded mb-2"></div>
        <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded w-3/4 mb-2"></div>
        <div className="h-6 bg-zinc-300 dark:bg-zinc-700 rounded w-1/2"></div>
      </div>
    ))}
  </div>
);
