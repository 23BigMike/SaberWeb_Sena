// Integridad de lo que se guarda en el navegador: todo o nada, sin perder datos y
// avisando cuando falla.
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { act } from 'react'
import { escribir, escribirVarios, leer } from './almacenamiento.js'
import { crearRespaldo, importarRespaldo } from './respaldo.js'
import { obtenerHistorial, esIntentoValido, CLAVE_HISTORIAL } from './historial.js'
import { obtenerNotas, CLAVE_NOTAS } from './notas.js'
import { obtenerRetos } from './retoDiario.js'
import { obtenerPreferencias } from './preferencias.js'
import { obtenerEnCurso } from './enCurso.js'
import AvisoAlmacenamiento from '../components/AvisoAlmacenamiento.jsx'

const intento = (extra = {}) => ({ fecha: '2026-12-01T10:00:00.000Z', total: 10, correctas: 5, porcentaje: 50, global: null, porPrueba: {}, ...extra })

// Simula que el navegador se queda sin espacio al guardar una clave
const sinEspacioEn = (clave) => {
  const original = Storage.prototype.setItem
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (c, v) {
    if (c === clave) throw new DOMException('lleno', 'QuotaExceededError')
    return original.call(this, c, v)
  })
}
afterEach(() => vi.restoreAllMocks())

describe('escrituras', () => {
  it('escribirVarios guarda todo o deja lo que había', () => {
    escribir('a', 1)
    sinEspacioEn('b')
    expect(escribirVarios({ a: 2, b: 3 })).toBe(false)
    expect(leer('a', null)).toBe(1)
    expect(leer('b', null)).toBeNull()
  })

  it('si no cabe un respaldo, el progreso queda como estaba', () => {
    escribir(CLAVE_HISTORIAL, [intento()])
    const texto = JSON.stringify(crearRespaldo([intento({ fecha: '2026-12-02T10:00:00.000Z' })]))
    sinEspacioEn(CLAVE_NOTAS)
    expect(() => importarRespaldo(texto)).toThrow(/No se cambió nada/)
    expect(obtenerHistorial().map(i => i.fecha)).toEqual(['2026-12-01T10:00:00.000Z'])
  })

  it('avisa al estudiante cuando el navegador no guarda', () => {
    render(<AvisoAlmacenamiento />)
    sinEspacioEn('x')
    act(() => { escribir('x', 1) })
    expect(screen.getByRole('alert')).toHaveTextContent(/no permitió guardar tu progreso/)
  })
})

describe('datos alterados', () => {
  it.each([
    ['más correctas que preguntas', { correctas: 11 }],
    ['porcentaje imposible', { porcentaje: 900 }],
    ['puntaje global imposible', { global: 9999 }],
    ['total negativo', { total: -1, correctas: -5 }],
    ['aciertos por prueba dañados', { porPrueba: { Inglés: { correctas: 5, total: 2 } } }],
    ['fecha inválida', { fecha: 'ayer' }],
  ])('descarta un intento con %s', (_c, extra) => {
    expect(esIntentoValido(intento())).toBe(true)
    expect(esIntentoValido(intento(extra))).toBe(false)
  })

  it('del respaldo solo entran notas, retos y meta válidos', () => {
    importarRespaldo(JSON.stringify({
      ...crearRespaldo([intento()]),
      notas: { 12: 'x'.repeat(900), abc: 'no', 13: 5 },
      retos: { '2026-12-01': { correctas: 3, total: 5 }, hoy: { correctas: 1, total: 5 }, '2026-12-02': { correctas: 9, total: 5 } },
      preferencias: { meta: 99999 },
    }))
    expect(Object.keys(obtenerNotas())).toEqual(['12'])
    expect(obtenerNotas()[12]).toHaveLength(500)
    expect(obtenerRetos()).toEqual({ '2026-12-01': { correctas: 3, total: 5 } })
    expect(obtenerPreferencias().meta).toBe(300)
  })

  it('un simulacro en curso dañado se descarta sin romper la app', () => {
    const base = { preguntas: [{ id: 1, enunciado: 'x', opciones: [] }], respuestas: [], indice: 0, config: {}, fecha: new Date().toISOString() }
    escribir('saber11.enCurso.v1', base)
    expect(obtenerEnCurso()).not.toBeNull()
    for (const malo of [{ ...base, config: null }, { ...base, preguntas: [null] }, 'texto']) {
      escribir('saber11.enCurso.v1', malo)
      expect(obtenerEnCurso()).toBeNull()
    }
  })
})
