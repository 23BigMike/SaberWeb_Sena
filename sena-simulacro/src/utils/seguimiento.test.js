import { describe, it, expect } from 'vitest'
import questions from '../data/questions.js'
import {
  obtenerSeguimiento, registrarRespuestas, estadoPregunta, combinarSeguimientos,
  coberturaBanco, aciertosPorDificultad, seleccionInteligente, CLAVE_SEGUIMIENTO,
} from './seguimiento.js'

describe('seguimiento por pregunta', () => {
  it('registra vistas, aciertos, fallos y el resultado de la última vez', () => {
    registrarRespuestas([{ preguntaId: 1, correcta: true }, { preguntaId: 2, correcta: false }], '2026-12-01T00:00:00.000Z')
    registrarRespuestas([{ preguntaId: 1, correcta: false }], '2026-12-02T00:00:00.000Z')
    const s = obtenerSeguimiento()
    expect(s[1]).toEqual({ v: 2, a: 1, f: 1, u: '2026-12-02T00:00:00.000Z', c: false })
    expect(estadoPregunta(s, 1)).toBe('fallada')
    expect(estadoPregunta(s, 3)).toBe('nueva')
  })

  it('descarta datos dañados', () => {
    localStorage.setItem(CLAVE_SEGUIMIENTO, '{"1":{"v":"x"}}')
    expect(obtenerSeguimiento()).toEqual({})
    localStorage.setItem(CLAVE_SEGUIMIENTO, 'no es json')
    expect(obtenerSeguimiento()).toEqual({})
  })

  it('al combinar gana el registro más reciente', () => {
    const a = { 1: { v: 1, a: 1, f: 0, u: '2026-12-01', c: true } }
    const b = { 1: { v: 3, a: 1, f: 2, u: '2026-12-05', c: false }, 2: { v: 1, a: 0, f: 1, u: '2026-12-05', c: false } }
    const c = combinarSeguimientos(a, b)
    expect(c[1].v).toBe(3)
    expect(Object.keys(c)).toHaveLength(2)
  })

  it('calcula la cobertura del banco y los aciertos por dificultad', () => {
    const q = questions[0]
    const s = { [q.id]: { v: 2, a: 1, f: 1, u: 'x', c: true } }
    const c = coberturaBanco(questions, s)
    expect(c.vistas).toBe(1)
    expect(c.total).toBe(questions.length)
    expect(c.porPrueba[q.prueba].vistas).toBe(1)
    expect(aciertosPorDificultad(questions, s)[q.dificultad]).toEqual({ correctas: 1, total: 2 })
  })

  it('el repaso inteligente pone primero las falladas y luego las nuevas', () => {
    const banco = questions.slice(0, 40)
    const s = {}
    banco.slice(0, 30).forEach((q, i) => { s[q.id] = { v: 1, a: i < 27 ? 1 : 0, f: i < 27 ? 0 : 1, u: new Date().toISOString(), c: i < 27 } })
    const elegidas = seleccionInteligente(banco, s, 13).map(q => q.id)
    const falladas = banco.slice(27, 30).map(q => q.id)
    const nuevas = banco.slice(30).map(q => q.id)
    expect(elegidas).toHaveLength(13)
    expect(elegidas).toEqual(expect.arrayContaining([...falladas, ...nuevas]))
  })
})
