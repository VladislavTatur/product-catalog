import { Moon, Sun } from 'lucide-react';

import { toggleTheme } from '@store/slices/themeSlice.ts';
import { useAppDispatch, useAppSelector } from '@store/store.ts';

export const ThemeToggle = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);
  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      className="flex items-center justify-center h-10 w-10 rounded-3xl  hover:bg-zinc-200 dark:hover:bg-zinc-400 transition-colors"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      {theme === 'light' ? (
        <Moon size={20} className="text-zinc-700" />
      ) : (
        <Sun size={20} className="text-yellow-400" />
      )}
    </button>
  );
};
