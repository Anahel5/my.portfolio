import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Use the root base path for the anahel.tech custom domain.
  base: '/',
  plugins: [react()],
})
