import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

// Las mismas cabeceras de seguridad que usa Vercel (vercel.json), para probarlas con npm run preview
const vercel = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'))
const cabeceras = Object.fromEntries(vercel.headers.find(h => h.source === '/(.*)').headers.map(h => [h.key, h.value]))

// SaberWeb SENA · Autor: MIGUEL ANGEL NARVAEZ MONTUFAR
export default defineConfig({
  plugins: [react()],
  // Rutas relativas: la app funciona en localhost y publicada
  // (Vercel u otro hosting) sin cambiar nada.
  base: './',
  preview: { headers: cabeceras },
  build: {
    rolldownOptions: {
      output: {
        // Archivos separados para que el navegador los guarde en caché por su cuenta:
        // el banco de preguntas cambia poco y React casi nunca.
        codeSplitting: {
          groups: [
            { name: 'banco-preguntas', test: /src[\/]data[\/]/, maxSize: 300 * 1024 },
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
  // Pruebas automáticas (npm test)
  test: {
    projects: [
      // La aplicación, en un navegador simulado
      { extends: true, test: { name: 'app', environment: 'jsdom', include: ['src/**/*.test.{js,jsx}'], setupFiles: ['./src/test/setup.js'] } },
      // La base de datos (PostgreSQL real con PGlite) y los scripts
      { extends: true, test: { name: 'backend', environment: 'node', include: ['supabase/**/*.test.js', 'scripts/**/*.test.js'] } },
    ],
    // Cobertura de pruebas (npm run cobertura): informe en consola y en coverage/index.html
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/**/*.test.{js,jsx}', 'src/test/**', 'src/data/banco/**', 'src/main.jsx'],
      reporter: ['text-summary', 'html'],
    },
  },
})
