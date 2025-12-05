import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/71f3e846-928b-4119-92c4-36af8836b5f6/preview',
  plugins: [react()],
  css: {
    // Ensure CSS is processed and injected correctly
    devSourcemap: true,
  },
  server: {
    port: 5242,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5242,
    },
  },
})
