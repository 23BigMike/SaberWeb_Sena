import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup, configure } from '@testing-library/react'

// Las páginas se cargan bajo demanda: en un equipo ocupado pueden tardar más de 1 s
configure({ asyncUtilTimeout: 4000 })

// jsdom no implementa el desplazamiento de la ventana
window.scrollTo = () => {}

// La bienvenida de la primera visita se prueba aparte (Version5.test.jsx)
beforeEach(() => {
  localStorage.setItem('saber11.bienvenida.v1', 'vista')
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  sessionStorage.clear()
  // Cada prueba empieza en la portada (la app guarda la página en la dirección)
  window.history.replaceState(null, '', '/')
  delete document.documentElement.dataset.texto
  delete document.documentElement.dataset.contraste
})
