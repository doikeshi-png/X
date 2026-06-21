import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative base makes the static preview work on GitHub Pages project URLs,
  // local preview, and simple static hosting without knowing the final repo name.
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://backend:8000'
    }
  }
})
