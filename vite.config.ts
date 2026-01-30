import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/product-catalog/',
  plugins: [react()],
  resolve: {
    alias: {
      '@pages': '/src/pages',
      '@api': '/src/api',
      '@shared': '/src/shared',
      '@store': '/src/store',
    },
  },
});
