import { describe, it, expect } from 'vitest'
import { crearRespaldo, leerRespaldo, combinarHistoriales, importarRespaldo, FORMATO } from './respaldo.js'
import { obtenerHistorial } from './historial.js'
import { AUTOR } from '../data/autor.js'

const intento = (fecha, porcentaje = 50) => ({ fecha, total: 10, correctas: porcentaje / 10, porcentaje, porPrueba: {} })

describe('respaldo del progreso', () => {
  it('crea un respaldo con el formato y el autor de la app', () => {
    const r = crearRespaldo([intento('2026-12-01T10:00:00.000Z')])
    expect(r.formato).toBe(FORMATO)
    expect(r.autor).toBe(AUTOR.nombre)
    expect(r.historial).toHaveLength(1)
  })

  it('rechaza archivos que no son respaldos', () => {
    expect(() => leerRespaldo('hola')).toThrow(/no es JSON/)
    expect(() => leerRespaldo('{"a":1}')).toThrow(/no es un respaldo/)
    expect(() => leerRespaldo(JSON.stringify({ formato: FORMATO, historial: [{ x: 1 }] }))).toThrow(/no tiene simulacros/)
  })

  it('descarta intentos con datos inválidos', () => {
    const texto = JSON.stringify(crearRespaldo([intento('2026-12-01T10:00:00.000Z'), { fecha: 'nada' }]))
    expect(leerRespaldo(texto)).toHaveLength(1)
  })

  it('combina sin duplicar y ordena del más reciente al más antiguo', () => {
    const a = [intento('2026-12-02T00:00:00.000Z'), intento('2026-12-01T00:00:00.000Z')]
    const b = [intento('2026-12-01T00:00:00.000Z'), intento('2026-12-03T00:00:00.000Z')]
    expect(combinarHistoriales(a, b).map(i => i.fecha.slice(0, 10))).toEqual(['2026-12-03', '2026-12-02', '2026-12-01'])
  })

  it('importa el respaldo al historial del navegador', () => {
    const texto = JSON.stringify(crearRespaldo([intento('2026-12-01T00:00:00.000Z', 80)]))
    const r = importarRespaldo(texto)
    expect(r.importados).toBe(1)
    expect(obtenerHistorial()[0].porcentaje).toBe(80)
  })
})

describe('respaldo versión 2', () => {
  it('incluye y restaura preguntas guardadas y seguimiento', async () => {
    const { guardarMarcadas, obtenerMarcadas } = await import('./marcadas.js')
    const { registrarRespuestas, obtenerSeguimiento } = await import('./seguimiento.js')
    guardarMarcadas([7, 9])
    registrarRespuestas([{ preguntaId: 7, correcta: false }])
    const texto = JSON.stringify(crearRespaldo([intento('2026-12-01T00:00:00.000Z')]))
    localStorage.clear()

    const r = importarRespaldo(texto)
    expect(r.marcadas).toBe(2)
    expect(obtenerMarcadas()).toEqual([7, 9])
    expect(obtenerSeguimiento()[7].f).toBe(1)
  })

  it('rechaza respaldos de una versión más nueva', () => {
    const texto = JSON.stringify({ ...crearRespaldo([intento('2026-12-01T00:00:00.000Z')]), version: 99 })
    expect(() => leerRespaldo(texto)).toThrow(/versión más nueva/)
  })
})
