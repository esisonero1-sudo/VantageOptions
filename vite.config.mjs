import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'wallet-dist',
    emptyOutDir: true,
    rollupOptions: {
      input: 'wallet-app/index.html',
      output: {
        entryFileNames: 'wallet-integration.js',
        chunkFileNames: 'wallet-chunk-[hash].js',
        assetFileNames: 'wallet-integration.[ext]',
      },
    },
  },
});
