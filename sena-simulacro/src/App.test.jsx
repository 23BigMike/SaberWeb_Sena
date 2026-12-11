import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from './App.jsx'

beforeAll(() => {
  // jsdom no trae matchMedia
  window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
})

// Responde la pregunta visible (la primera opción) y pasa a la siguiente
function responderYContinuar() {
  fireEvent.click(screen.getAllByRole('button', { name: /^Opción A/ })[0])
  fireEvent.click(screen.getByRole('button', { name: /Siguiente pregunta|Ver resultados/ }))
}

describe('App completa', () => {
  it('muestra la portada sin errores', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Saber 11°')
    expect(screen.getByText('Practica a tu manera')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Activar modo oscuro/ })).toBeInTheDocument()
  })

  it('hace un simulacro estándar completo y muestra el puntaje estimado', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Comenzar Simulacro/ }))
    expect(screen.getByText('1 / 10')).toBeInTheDocument()

    for (let i = 0; i < 10; i++) responderYContinuar()

    expect(screen.getByText('Puntaje global estimado')).toBeInTheDocument()
    expect(screen.getByText('/ 500')).toBeInTheDocument()

    // Vuelve a la portada y aparece "Tu progreso"
    fireEvent.click(screen.getByRole('button', { name: /Inicio/ }))
    expect(screen.getByText('Tu progreso')).toBeInTheDocument()
  })

  it('permite practicar solo una prueba con 20 preguntas', () => {
    render(<App />)
    const panel = screen.getByRole('region', { name: 'Practica a tu manera' })
    // Dejar solo Matemáticas: quitar las otras cuatro
    for (const p of ['Lectura Crítica', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés']) {
      fireEvent.click(within(panel).getByRole('button', { name: new RegExp(p) }))
    }
    fireEvent.click(within(panel).getByRole('button', { name: '20' }))
    fireEvent.click(within(panel).getByRole('button', { name: /Empezar práctica/ }))

    expect(screen.getByText('1 / 20')).toBeInTheDocument()
    expect(screen.getAllByText('Matemáticas').length).toBeGreaterThan(0)
  })

  it('cambia a modo oscuro', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Activar modo oscuro/ }))
    expect(document.documentElement.dataset.tema).toBe('oscuro')
    expect(localStorage.getItem('saber11.tema')).toBe('oscuro')
  })
})
