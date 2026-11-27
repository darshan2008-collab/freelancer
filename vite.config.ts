import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      'next/link': path.resolve(import.meta.dirname, './src/compat/Link.tsx'),
      'next/image': path.resolve(import.meta.dirname, './src/compat/Image.tsx'),
      'next/navigation': path.resolve(import.meta.dirname, './src/compat/navigation.ts')
    }
  },
  server: {
    host: '0.0.0.0',
    port: 3000
  }
});
