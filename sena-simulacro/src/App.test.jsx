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

  it('si sale a mitad del simulacro, puede continuarlo desde la portada', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Comenzar Simulacro/ }))
    responderYContinuar()
    responderYContinuar()
    responderYContinuar()
    const enunciado = screen.getByRole('heading', { level: 2 }).textContent

    fireEvent.click(screen.getByRole('button', { name: /^Salir/ }))
    expect(screen.getByText('Tienes un simulacro sin terminar')).toBeInTheDocument()
    expect(screen.getByText(/Vas en la pregunta 4 de 10/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Continuar/ }))
    expect(screen.getByText('4 / 10')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(enunciado)
  })

  it('se puede descartar el simulacro sin terminar', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Comenzar Simulacro/ }))
    responderYContinuar()
    fireEvent.click(screen.getByRole('button', { name: /^Salir/ }))

    fireEvent.click(screen.getByRole('button', { name: 'Descartar' }))
    expect(screen.queryByText('Tienes un simulacro sin terminar')).not.toBeInTheDocument()
    expect(localStorage.getItem('saber11.enCurso.v1')).toBeNull()
  })

  it('en modo examen, al final muestra las habilidades a reforzar y permite practicarlas', () => {
    render(<App />)
    const panel = screen.getByRole('region', { name: 'Practica a tu manera' })
    fireEvent.click(within(panel).getByRole('button', { name: /Examen/ }))
    fireEvent.click(within(panel).getByRole('button', { name: /Empezar práctica/ }))

    // Responde siempre una opción que no es la correcta en lo posible: la última
    for (let i = 0; i < 10; i++) {
      expect(screen.queryByText(/Respuesta correcta|Respuesta incorrecta/)).not.toBeInTheDocument()
      const opciones = screen.getAllByRole('button', { name: /^Opción [A-D]/ })
      fireEvent.click(opciones[opciones.length - 1])
      fireEvent.click(screen.getByRole('button', { name: /Siguiente pregunta|Ver resultados/ }))
    }

    expect(screen.getByText(/Modo examen/)).toBeInTheDocument()
    const practicar = screen.getAllByRole('button', { name: /Practicar esta habilidad/ })
    expect(practicar.length).toBeGreaterThan(0)

    fireEvent.click(practicar[0])
    expect(screen.getByText(/^1 \/ \d+$/)).toBeInTheDocument()
  })
})
