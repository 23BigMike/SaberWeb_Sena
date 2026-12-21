import { describe, it, expect, vi, beforeAll, afterEach } from 'vitest'
import { render, screen, fireEvent, act, within } from '@testing-library/react'
import App from '../App.jsx'
import Quiz from './Quiz.jsx'
import BancoPreguntas from './BancoPreguntas.jsx'
import { CONFIG_COMPLETO } from '../data/pruebas.js'
import { preguntaA, preguntaB } from '../test/preguntasDePrueba.js'
import { obtenerRetos } from '../utils/retoDiario.js'
import { obtenerNotas } from '../utils/notas.js'

beforeAll(() => {
  window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} })
})
afterEach(() => { vi.useRealTimers() })

const avanzar = (segundos) => {
  for (let i = 0; i < segundos; i++) act(() => { vi.advanceTimersByTime(1000) })
}

describe('simulacro completo (reloj general)', () => {
  it('muestra un solo reloj y, al acabarse, guarda lo marcado y deja el resto sin responder', () => {
    vi.useFakeTimers()
    const onFinalizar = vi.fn()
    const config = { ...CONFIG_COMPLETO, tiempoTotal: 5 }
    render(<Quiz config={config} preguntasFijas={[preguntaA, preguntaB]} onFinalizar={onFinalizar} onSalir={() => {}} />)
    expect(screen.getByLabelText(/Tiempo restante del simulacro: 0 minutos y 5 segundos/)).toBeInTheDocument()

    fireEvent.click(screen.getAllByRole('button', { name: /^Opción/ })[0])
    avanzar(5)
    expect(screen.getByText(/Se acabó el tiempo del simulacro/)).toBeInTheDocument()
    avanzar(2)
    expect(onFinalizar).toHaveBeenCalledTimes(1)
    const { respuestas, total } = onFinalizar.mock.calls[0][0]
    expect(total).toBe(2)
    expect(respuestas).toHaveLength(2)
    expect(respuestas[0].seleccionada).not.toBeNull()
    expect(respuestas[1].seleccionada).toBeNull()
  })

  it('se abre desde la portada con 50 preguntas en modo examen', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Simulacro completo tipo ICFES/ }))
    expect(screen.getByText('1 / 50')).toBeInTheDocument()
    expect(screen.getByText('📝 Examen')).toBeInTheDocument()
    expect(screen.getByLabelText(/Tiempo restante del simulacro: 50 minutos/)).toBeInTheDocument()
  })
})

describe('reto del día', () => {
  it('se completa desde la portada y queda registrado', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Empezar reto' }))
    expect(screen.getByText('1 / 5')).toBeInTheDocument()
    for (let i = 0; i < 5; i++) {
      fireEvent.click(screen.getAllByRole('button', { name: /^Opción A/ })[0])
      fireEvent.click(screen.getByRole('button', { name: /Siguiente pregunta|Ver resultados/ }))
    }
    expect(Object.values(obtenerRetos())).toHaveLength(1)
    fireEvent.click(screen.getByRole('button', { name: /Inicio/ }))
    expect(screen.getByText(/¡Completado!/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Repetir reto' })).toBeInTheDocument()
  })
})

describe('ventanas y accesibilidad', () => {
  it('muestra la bienvenida en la primera visita y no vuelve a aparecer', () => {
    localStorage.removeItem('saber11.bienvenida.v1')
    const { unmount } = render(<App />)
    const dialogo = screen.getByRole('dialog')
    expect(within(dialogo).getByText(/Desarrollado por MIGUEL ANGEL NARVAEZ MONTUFAR/)).toBeInTheDocument()
    fireEvent.click(within(dialogo).getByRole('button', { name: /Siguiente/ }))
    fireEvent.click(within(dialogo).getByRole('button', { name: /Siguiente/ }))
    fireEvent.click(within(dialogo).getByRole('button', { name: /Empezar a practicar/ }))
    expect(screen.queryByRole('dialog')).toBeNull()
    unmount()
    render(<App />)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('la tecla ? abre la ayuda de atajos y Escape la cierra', () => {
    render(<App />)
    fireEvent.keyDown(window, { key: '?' })
    expect(screen.getByRole('dialog', { name: /Atajos de teclado/ })).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('activa el alto contraste desde los ajustes', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Ajustes de accesibilidad' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Alto contraste' }))
    expect(document.documentElement.dataset.contraste).toBe('alto')
  })

  it('avisa cuando no hay conexión', () => {
    render(<App />)
    act(() => { window.dispatchEvent(new Event('offline')) })
    expect(screen.getByText(/Sin conexión: puedes seguir practicando/)).toBeInTheDocument()
    act(() => { window.dispatchEvent(new Event('online')) })
    expect(screen.queryByText(/Sin conexión/)).toBeNull()
  })

  it('abre la guía del examen desde la portada', async () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: /Guía del examen/ })[0])
    expect(await screen.findByRole('heading', { name: /Guía del examen Saber 11/ })).toBeInTheDocument()
    expect(screen.getByText(/Lista para el día del examen/)).toBeInTheDocument()
  })
})

describe('notas y compartir', () => {
  it('agrega una nota a una pregunta del banco y la filtra', () => {
    render(<BancoPreguntas onVolver={() => {}} />)
    fireEvent.click(screen.getAllByRole('button', { expanded: false })[0])
    fireEvent.click(screen.getByRole('button', { name: /Agregar nota/ }))
    fireEvent.change(screen.getByLabelText('📝 Mi nota'), { target: { value: 'Repasar sinónimos' } })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar nota' }))
    expect(Object.values(obtenerNotas())).toEqual(['Repasar sinónimos'])
    expect(screen.getByText('Repasar sinónimos')).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Estado'), { target: { value: 'connota' } })
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('copia el resultado para compartir cuando no hay menú de compartir', async () => {
    const escribir = vi.fn().mockResolvedValue()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: escribir }, configurable: true })
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Comenzar Simulacro/ }))
    for (let i = 0; i < 10; i++) {
      fireEvent.click(screen.getAllByRole('button', { name: /^Opción A/ })[0])
      fireEvent.click(screen.getByRole('button', { name: /Siguiente pregunta|Ver resultados/ }))
    }
    fireEvent.click(screen.getByRole('button', { name: /Compartir/ }))
    expect(await screen.findByText(/Resultado copiado/)).toBeInTheDocument()
    expect(escribir.mock.calls[0][0]).toMatch(/SaberWeb SENA/)
  })
})
