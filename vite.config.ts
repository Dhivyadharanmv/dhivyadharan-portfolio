import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) return 'gsap';
            if (id.includes('react-icons')) return 'icons';
            if (id.includes('react-router') || id.includes('/react/') || id.includes('react-dom')) return 'vendor';
          }
        },
      },
    },
  },
});
