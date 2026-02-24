import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: false,
    hmr: {
      // Use same port for WebSocket connection
      port: 3000,
      // Fallback to polling if WebSocket fails
      overlay: true
    },
    // Allow connections from any host (useful for development)
    host: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
