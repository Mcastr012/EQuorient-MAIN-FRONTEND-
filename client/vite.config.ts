import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/v1': 'http://localhost:1337',
      '/health': 'http://localhost:1337',
      '/api-docs': 'http://localhost:1337',
    },
  },
});
