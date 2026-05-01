import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

export default defineConfig({
  plugins: [
    react(),
    cssInjectedByJsPlugin(),
  ],
  build: {
    // Generate a single chat-assistant.js file in dist/
    rollupOptions: {
      input: 'src/index.jsx',
      output: {
        format: 'iife',
        entryFileNames: 'chat-assistant.js',
      },
    },
    // Don't extract CSS (plugin handles it, but this is safe)
    cssCodeSplit: false,
  },
  // Ensure we can access process.env if needed by dependencies
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development')
  }
});
