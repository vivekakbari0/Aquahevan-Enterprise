import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isPreview, isSsrBuild }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  build: isSsrBuild ? {} : {
    manifest: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/lucide-react/') || id.endsWith('/src/start.jsx')) return 'shell';
          if (/\/src\/data\/(productsData|masterpiece|masterpieceCatalogue|showroomImages)\./.test(id)) return 'products-data';
        },
      },
      input: ['index.html', ...['Home', 'Products', 'About', 'Catalogue', 'Contact'].map(name => `src/entries/${name}.jsx`)],
    },
  },
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
}));
