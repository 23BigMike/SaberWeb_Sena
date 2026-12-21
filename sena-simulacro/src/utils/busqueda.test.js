import { describe, it, expect } from 'vitest'
import questions from '../data/questions.js'
import { buscarPreguntas, normalizar, paginar, contarPor } from './busqueda.js'

describe('búsqueda en el banco', () => {
  it('normaliza tildes y mayúsculas', () => {
    expect(normalizar('Matemáticas ÁRBOL')).toBe('matematicas arbol')
  })

  it('sin filtros devuelve todo el banco', () => {
    expect(buscarPreguntas(questions)).toHaveLength(questions.length)
  })

  it('filtra por prueba y dificultad', () => {
    const r = buscarPreguntas(questions, { prueba: 'Inglés', dificultad: 'Alta' })
    expect(r.length).toBeGreaterThan(0)
    expect(r.every(q => q.prueba === 'Inglés' && q.dificultad === 'Alta')).toBe(true)
  })

  it('busca por texto sin importar tildes', () => {
    const q = questions.find(p => /á|é|í|ó|ú/.test(p.enunciado))
    const palabra = q.enunciado.split(/\s+/).find(w => /á|é|í|ó|ú/.test(w)).replace(/[^\p{L}]/gu, '')
    const r = buscarPreguntas(questions, { texto: normalizar(palabra) })
    expect(r).toContain(q)
  })

  it('filtra las preguntas con gráfica', () => {
    const r = buscarPreguntas(questions, { recurso: 'grafica' })
    expect(r.length).toBeGreaterThan(0)
    expect(r.every(q => q.grafica)).toBe(true)
  })

  it('pagina los resultados y corrige páginas fuera de rango', () => {
    const lista = Array.from({ length: 31 }, (_, i) => i)
    expect(paginar(lista, 3, 15)).toEqual({ items: [30], pagina: 3, totalPaginas: 3 })
    expect(paginar(lista, 99, 15).pagina).toBe(3)
    expect(paginar([], 1, 15)).toEqual({ items: [], pagina: 1, totalPaginas: 1 })
  })

  it('cuenta por campo', () => {
    const conteo = contarPor(questions, 'prueba')
    expect(Object.values(conteo).reduce((a, b) => a + b, 0)).toBe(questions.length)
  })
})
