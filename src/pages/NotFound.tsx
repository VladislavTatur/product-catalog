import { Home, Frown } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="mx-auto flex max-w-6xl flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <Frown size={72} className="text-zinc-400 dark:text-zinc-500" />

      <div className="text-[120px] font-bold leading-none">404</div>

      <h1 className="text-2xl font-semibold">Page not found</h1>

      <p className="max-w-[520px] text-sm text-zinc-600 dark:text-zinc-300">
        The page you are looking for might have been removed, had its name changed, or is
        temporarily unavailable.
      </p>

      <Link
        to="/"
        className="inline-flex h-11 items-center gap-2 rounded-md bg-zinc-900 px-4 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        <Home size={18} />
        Back to Home
      </Link>
    </div>
  );
};
