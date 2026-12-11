import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Rutas relativas: la app funciona en localhost y en GitHub Pages
  // (https://23bigmike.github.io/SaberWeb_Sena/) sin cambiar nada.
  base: './',
})
