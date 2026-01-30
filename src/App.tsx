import { useEffect } from 'react';

import { HashRouter, Route, Routes } from 'react-router-dom';

import { NotFound } from './pages/NotFound.tsx';
import { ProductCatalog } from './pages/ProductCatalog.tsx';
import { ShoppingCart } from './pages/ShoppingCart.tsx';
import { ErrorBoundary } from './shared/components/ErrorBoundary.tsx';
import { Header } from './shared/components/Header.tsx';
import { ROUTES } from './shared/constants/links.ts';
import { Toaster } from './shared/ui/toast.tsx';
import { useAppSelector } from './store/store.ts';

function App() {
  const theme = useAppSelector((state) => state.theme.mode);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  return (
    <HashRouter>
      <div className="flex min-h-screen flex-col bg-zinc-200 p-3 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Header />
        <ErrorBoundary>
          <Routes>
            <Route path={ROUTES.main} element={<ProductCatalog />} />
            <Route path={ROUTES.shopping_cart} element={<ShoppingCart />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </div>
      <Toaster />
    </HashRouter>
  );
}

export default App;
