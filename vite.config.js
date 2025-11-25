import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Allow overriding backend port via BACKEND_PORT or PORT env var
const backendPort = process.env.BACKEND_PORT || process.env.PORT || 4000;
const backendTarget = `http://localhost:${backendPort}`;

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Proxy API requests to backend during development
      '/api': {
        target: backendTarget,
        changeOrigin: true,
        secure: false
      }
    }
  }
});
