import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   server: {
    watch: {
      usePolling: true, // file change detect karne ke liye polling
    },
    hmr: true, // Hot Module Replacement force enable
    port: 5173, // port fix kar do
  },
})
