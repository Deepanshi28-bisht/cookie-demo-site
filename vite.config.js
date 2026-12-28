import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Always 5175, so the cookie policy URL saved in the dashboard keeps working.
  server: { port: 5175, strictPort: true },
})
