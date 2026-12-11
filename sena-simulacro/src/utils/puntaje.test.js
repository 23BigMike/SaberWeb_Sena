import { describe, it, expect } from 'vitest'
import { puntajeGlobal, puntajesPorPrueba, aciertosPorPrueba } from './puntaje.js'

const todas = (aciertos) => ({
  'Lectura Crítica':       { correctas: aciertos[0], total: 2 },
  'Matemáticas':           { correctas: aciertos[1], total: 2 },
  'Sociales y Ciudadanas': { correctas: aciertos[2], total: 2 },
  'Ciencias Naturales':    { correctas: aciertos[3], total: 2 },
  'Inglés':                { correctas: aciertos[4], total: 2 },
})

describe('puntaje estimado', () => {
  it('todo correcto da 500 y todo incorrecto da 0', () => {
    expect(puntajeGlobal(todas([2, 2, 2, 2, 2]))).toBe(500)
    expect(puntajeGlobal(todas([0, 0, 0, 0, 0]))).toBe(0)
  })

  it('aplica los pesos del ICFES (Inglés pesa 1, las demás 3)', () => {
    // 50, 100, 0, 50, 100 → (150 + 300 + 0 + 150 + 100) / 13 × 5 = 269,2
    expect(puntajeGlobal(todas([1, 2, 0, 1, 2]))).toBe(269)
    // Solo Inglés perfecto pesa poco: 100 × 1 / 13 × 5 = 38,5
    expect(puntajeGlobal(todas([0, 0, 0, 0, 2]))).toBe(38)
  })

  it('no calcula el global si falta alguna prueba', () => {
    const sinIngles = todas([2, 2, 2, 2, 2])
    delete sinIngles['Inglés']
    expect(puntajeGlobal(sinIngles)).toBeNull()
  })

  it('calcula el puntaje de 0 a 100 por prueba', () => {
    const porPrueba = aciertosPorPrueba([
      { prueba: 'Matemáticas', correcta: true },
      { prueba: 'Matemáticas', correcta: false },
      { prueba: 'Matemáticas', correcta: true },
      { prueba: 'Inglés', correcta: false },
    ])
    expect(puntajesPorPrueba(porPrueba)).toEqual({ 'Matemáticas': 67, 'Inglés': 0 })
  })
})
