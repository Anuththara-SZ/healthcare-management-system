import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // npm run dev: send /api requests to the backend on port 5000 (in Docker, nginx.conf does this).
    proxy: { '/api': 'http://localhost:5000' },
  },
})
