import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 3001, // Frontend chạy ở cổng 3001
    proxy: {
      "/api": {
        target: "http://localhost:3000/", // Proxy chuyển API sang Backend ở cổng 3000
        changeOrigin: true,
      },
    },
  },
});