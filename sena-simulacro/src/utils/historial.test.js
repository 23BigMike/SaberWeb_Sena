import { describe, it, expect } from 'vitest'
import { guardarIntento, obtenerHistorial, resumirHistorial, borrarHistorial } from './historial.js'

const intento = (porcentaje, respuestas) => ({
  total: respuestas.length,
  correctas: respuestas.filter(r => r.correcta).length,
  porcentaje,
  respuestas,
})

describe('historial', () => {
  it('guarda intentos y calcula mejor puntaje, promedio y aciertos por prueba', () => {
    guardarIntento(intento(50, [{ prueba: 'Matemáticas', correcta: true }, { prueba: 'Inglés', correcta: false }]))
    guardarIntento(intento(100, [{ prueba: 'Matemáticas', correcta: true }, { prueba: 'Inglés', correcta: true }]))

    const r = resumirHistorial(obtenerHistorial())
    expect(r.intentos).toBe(2)
    expect(r.mejor).toBe(100)
    expect(r.promedio).toBe(75)
    expect(r.porPrueba['Matemáticas']).toEqual({ correctas: 2, total: 2 })
    expect(r.porPrueba['Inglés']).toEqual({ correctas: 1, total: 2 })
    expect(r.mejorGlobal).toBeNull() // no estaban las 5 pruebas
  })

  it('guarda como máximo 50 intentos', () => {
    for (let i = 0; i < 60; i++) guardarIntento(intento(100, [{ prueba: 'Inglés', correcta: true }]))
    expect(obtenerHistorial()).toHaveLength(50)
  })

  it('ignora datos dañados y se puede borrar', () => {
    localStorage.setItem('saber11.historial.v1', '{dañado')
    expect(obtenerHistorial()).toEqual([])
    guardarIntento(intento(100, [{ prueba: 'Inglés', correcta: true }]))
    borrarHistorial()
    expect(resumirHistorial(obtenerHistorial())).toBeNull()
  })
})
