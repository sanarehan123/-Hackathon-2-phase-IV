import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // This makes the Vite development server accessible externally
    port: 5173,
    watch: {
      usePolling: true // Needed for Docker to detect file changes
    }
  }
})
