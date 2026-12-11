import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import Quiz from './Quiz.jsx'
import { CONFIG_ESTANDAR } from '../data/pruebas.js'
import { preguntaA } from '../test/preguntasDePrueba.js'

const EXAMEN = { ...CONFIG_ESTANDAR, modo: 'examen' }
const opcion = (texto) => screen.getByRole('button', { name: new RegExp(texto) })
const avanzar = (segundos) => {
  for (let i = 0; i < segundos; i++) act(() => { vi.advanceTimersByTime(1000) })
}

describe('Modo examen', () => {
  it('no muestra si la respuesta es correcta ni los aciertos durante el simulacro', () => {
    render(<Quiz config={EXAMEN} preguntasFijas={[preguntaA]} onFinalizar={() => {}} onSalir={() => {}} />)

    expect(screen.getByText('📝 Examen')).toBeInTheDocument()
    expect(screen.queryByLabelText(/respuestas correctas/)).not.toBeInTheDocument()

    fireEvent.click(opcion('Cuatro'))
    expect(screen.queryByText(/Respuesta correcta|Respuesta incorrecta/)).not.toBeInTheDocument()
    expect(opcion('Cuatro')).toHaveAttribute('aria-pressed', 'true')
  })

  it('permite cambiar la respuesta antes de continuar y guarda la última', () => {
    const onFinalizar = vi.fn()
    render(<Quiz config={EXAMEN} preguntasFijas={[preguntaA]} onFinalizar={onFinalizar} onSalir={() => {}} />)

    fireEvent.click(opcion('Tres'))
    fireEvent.click(opcion('Cuatro'))   // cambia de opinión
    expect(opcion('Tres')).toHaveAttribute('aria-pressed', 'false')
    expect(opcion('Cuatro')).toBeEnabled()

    fireEvent.click(screen.getByRole('button', { name: /Ver resultados/ }))
    expect(onFinalizar.mock.calls[0][0]).toMatchObject({ correctas: 1, total: 1 })
    expect(onFinalizar.mock.calls[0][0].config.modo).toBe('examen')
  })

  describe('con tiempo', () => {
    beforeEach(() => { vi.useFakeTimers() })
    afterEach(() => { vi.useRealTimers() })

    it('el reloj sigue corriendo después de marcar, y al agotarse guarda la opción marcada', () => {
      const onFinalizar = vi.fn()
      render(<Quiz config={EXAMEN} preguntasFijas={[preguntaA]} onFinalizar={onFinalizar} onSalir={() => {}} />)

      fireEvent.click(opcion('Cuatro'))
      avanzar(10)
      expect(screen.getByLabelText('Tiempo restante: 50 segundos')).toBeInTheDocument()

      avanzar(50)
      expect(screen.getByText(/Se guarda la opción que marcaste/)).toBeInTheDocument()
      avanzar(2)
      expect(onFinalizar).toHaveBeenCalledTimes(1)
      expect(onFinalizar.mock.calls[0][0].respuestas[0]).toMatchObject({ correcta: true })
    })
  })
})
