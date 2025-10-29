import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    // Force CORS headers during development
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    // Watch for changes in these file types
    watch: {
      usePolling: true,
      interval: 100
    }
  }
})