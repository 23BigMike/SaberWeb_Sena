import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import Quiz from './Quiz.jsx'
import { CONFIG_ESTANDAR } from '../data/pruebas.js'
import { preguntaA, preguntaB } from '../test/preguntasDePrueba.js'

// El reloj avanza segundo a segundo (cada segundo programa el siguiente)
const avanzar = (segundos) => {
  for (let i = 0; i < segundos; i++) act(() => { vi.advanceTimersByTime(1000) })
}
const opcion = (texto) => screen.getByRole('button', { name: new RegExp(texto) })

describe('Quiz: temporizador', () => {
  beforeEach(() => { vi.useFakeTimers() })
  afterEach(() => { vi.useRealTimers() })

  it('el tiempo se detiene al responder y no marca como incorrecta una respuesta correcta', () => {
    const onFinalizar = vi.fn()
    render(<Quiz config={CONFIG_ESTANDAR} preguntasFijas={[preguntaA]} onFinalizar={onFinalizar} onSalir={() => {}} />)

    avanzar(5)
    fireEvent.click(opcion('Cuatro'))
    expect(screen.getByText('✅ ¡Respuesta correcta!')).toBeInTheDocument()

    // Aunque pasen más de 60 segundos leyendo la explicación, no avanza solo
    avanzar(120)
    expect(onFinalizar).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Tiempo restante: 55 segundos')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Ver resultados/ }))
    expect(onFinalizar).toHaveBeenCalledTimes(1)
    expect(onFinalizar.mock.calls[0][0]).toMatchObject({ correctas: 1, total: 1, porcentaje: 100 })
  })

  it('si el tiempo se agota sin responder, cuenta como incorrecta y avanza', () => {
    const onFinalizar = vi.fn()
    render(<Quiz config={CONFIG_ESTANDAR} preguntasFijas={[preguntaA]} onFinalizar={onFinalizar} onSalir={() => {}} />)

    avanzar(60)
    expect(screen.getByText(/Tiempo agotado! Pasando/)).toBeInTheDocument()
    expect(opcion('Cuatro')).toBeDisabled()

    avanzar(2)
    expect(onFinalizar).toHaveBeenCalledTimes(1)
    expect(onFinalizar.mock.calls[0][0]).toMatchObject({ correctas: 0, incorrectas: 1 })
    expect(onFinalizar.mock.calls[0][0].respuestas[0].seleccionada).toBeNull()
  })

  it('en modo sin tiempo nunca se agota', () => {
    const onFinalizar = vi.fn()
    render(<Quiz config={{ ...CONFIG_ESTANDAR, conTiempo: false }} preguntasFijas={[preguntaA]} onFinalizar={onFinalizar} onSalir={() => {}} />)

    expect(screen.getByText(/Sin tiempo/)).toBeInTheDocument()
    avanzar(300)
    expect(onFinalizar).not.toHaveBeenCalled()
    expect(opcion('Cuatro')).toBeEnabled()
  })
})

describe('Quiz: navegación', () => {
  it('un doble clic en "Siguiente" no se salta preguntas', () => {
    const onFinalizar = vi.fn()
    render(<Quiz config={CONFIG_ESTANDAR} preguntasFijas={[preguntaA, preguntaB]} onFinalizar={onFinalizar} onSalir={() => {}} />)

    fireEvent.click(screen.getAllByRole('button', { name: /^Opción A/ })[0])
    const siguiente = screen.getByRole('button', { name: /Siguiente pregunta/ })
    fireEvent.click(siguiente)
    fireEvent.click(siguiente)

    expect(screen.getByText('2 / 2')).toBeInTheDocument()
    expect(onFinalizar).not.toHaveBeenCalled()
  })

  it('se puede responder con el teclado', () => {
    const onFinalizar = vi.fn()
    render(<Quiz config={CONFIG_ESTANDAR} preguntasFijas={[preguntaB]} onFinalizar={onFinalizar} onSalir={() => {}} />)

    const letraBlue = screen.getByRole('button', { name: /Blue/ }).getAttribute('aria-label').match(/Opción (\w)/)[1]
    fireEvent.keyDown(window, { key: letraBlue.toLowerCase() })
    expect(screen.getByText('✅ ¡Respuesta correcta!')).toBeInTheDocument()
  })
})
