import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Rutas relativas: la app funciona en localhost y publicada
  // (Vercel u otro hosting) sin cambiar nada.
  base: './',
  // Pruebas automáticas (npm test)
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
  },
})
