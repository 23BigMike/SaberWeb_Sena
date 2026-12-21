import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom no implementa el desplazamiento de la ventana
window.scrollTo = () => {}

// La bienvenida de la primera visita se prueba aparte (Version5.test.jsx)
beforeEach(() => {
  localStorage.setItem('saber11.bienvenida.v1', 'vista')
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  // Cada prueba empieza en la portada (la app guarda la página en la dirección)
  window.history.replaceState(null, '', '/')
  delete document.documentElement.dataset.texto
  delete document.documentElement.dataset.contraste
})
