import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from '../App.jsx'
import BancoPreguntas from './BancoPreguntas.jsx'
import { obtenerMarcadas } from '../utils/marcadas.js'
import { obtenerSeguimiento } from '../utils/seguimiento.js'
import { obtenerHistorial } from '../utils/historial.js'

beforeAll(() => {
  window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
})

function hacerSimulacro() {
  fireEvent.click(screen.getByRole('button', { name: /Comenzar Simulacro/ }))
  for (let i = 0; i < 10; i++) {
    fireEvent.click(screen.getAllByRole('button', { name: /^Opción A/ })[0])
    fireEvent.click(screen.getByRole('button', { name: /Siguiente pregunta|Ver resultados/ }))
  }
}

describe('versión 4', () => {
  it('guarda una pregunta con ⭐ durante el simulacro', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Comenzar Simulacro/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Guardar pregunta para repasar' }))
    expect(obtenerMarcadas()).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Quitar de preguntas guardadas' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('registra cada respuesta, el tiempo y abre las estadísticas', async () => {
    render(<App />)
    hacerSimulacro()
    expect(Object.keys(obtenerSeguimiento())).toHaveLength(10)
    expect(Number.isFinite(obtenerHistorial()[0].segundos)).toBe(true)

    fireEvent.click(screen.getByRole('button', { name: /Inicio/ }))
    fireEvent.click(screen.getByRole('button', { name: /Ver estadísticas completas/ }))
    expect(await screen.findByRole('heading', { name: /Mis estadísticas/ })).toBeInTheDocument()
    expect(screen.getByText('Preguntas respondidas')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Evolución de 1 simulacros/ })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Ver datos en tabla' }))
    expect(screen.getByRole('columnheader', { name: 'Global' })).toBeInTheDocument()
  })

  it('el repaso inteligente abre un repaso de 10 preguntas', () => {
    render(<App />)
    hacerSimulacro()
    fireEvent.click(screen.getByRole('button', { name: /Inicio/ }))
    fireEvent.click(screen.getByRole('button', { name: /Repaso inteligente/ }))
    expect(screen.getByText('1 / 10')).toBeInTheDocument()
    expect(screen.getByText(/Repaso/)).toBeInTheDocument()
  })

  it('las estadísticas sin datos invitan a hacer el primer simulacro', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Mis estadísticas' })[0])
    expect(await screen.findByText(/Aún no tienes simulacros/)).toBeInTheDocument()
  })

  it('el botón atrás del navegador vuelve a la página anterior', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Acerca del proyecto' })[0])
    expect(await screen.findByRole('heading', { name: 'Autor del proyecto' })).toBeInTheDocument()
    expect(window.location.search).toBe('?pagina=acerca')

    window.history.back()
    await new Promise(r => setTimeout(r, 50))
    expect(await screen.findByText('Practica a tu manera')).toBeInTheDocument()
  })

  it('cambia el tamaño del texto y lo recuerda', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Ajustes de accesibilidad' }))
    fireEvent.click(screen.getByRole('button', { name: 'Texto grande' }))
    expect(document.documentElement.dataset.texto).toBe('grande')
    expect(JSON.parse(localStorage.getItem('saber11.preferencias.v1')).texto).toBe('grande')
  })

  it('el banco filtra las preguntas guardadas y permite practicarlas', () => {
    let practicadas = null
    render(<BancoPreguntas onVolver={() => {}} onPracticarPreguntas={p => { practicadas = p }} />)
    const lista = screen.getByRole('list')
    fireEvent.click(within(lista).getAllByRole('button', { name: 'Guardar pregunta para repasar' })[0])
    fireEvent.change(screen.getByLabelText('Estado'), { target: { value: 'guardadas' } })
    expect(screen.getByText('1')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Practicar estas \(1\)/ }))
    expect(practicadas).toHaveLength(1)
  })
})
