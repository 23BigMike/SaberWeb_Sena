import { describe, it, expect } from 'vitest'
import questions from '../data/questions.js'
import { PRUEBAS } from '../data/pruebas.js'
import { preguntasDelDia, guardarReto, retoDeHoy, rachaDeRetos, obtenerRetos, CLAVE_RETOS } from './retoDiario.js'
import { guardarNota, obtenerNotas, MAXIMO_CARACTERES } from './notas.js'
import { textoResultado } from './compartir.js'
import { textoParaLeer, idiomaDe } from './voz.js'

describe('reto del día', () => {
  it('trae una pregunta de cada prueba y es igual todo el día', () => {
    const manana = preguntasDelDia(questions, new Date(2026, 11, 21, 8))
    const noche = preguntasDelDia(questions, new Date(2026, 11, 21, 22))
    expect(manana.map(q => q.prueba)).toEqual(Object.keys(PRUEBAS))
    expect(noche.map(q => q.id)).toEqual(manana.map(q => q.id))
  })

  it('cambia de un día a otro', () => {
    const dias = [1, 2, 3, 4, 5].map(d => preguntasDelDia(questions, new Date(2026, 11, d)).map(q => q.id).join())
    expect(new Set(dias).size).toBeGreaterThan(1)
  })

  it('guarda el resultado de hoy y calcula la racha', () => {
    guardarReto(3, 5, new Date(2026, 11, 20, 10))
    guardarReto(4, 5, new Date(2026, 11, 21, 10))
    expect(retoDeHoy(obtenerRetos(), new Date(2026, 11, 21, 18))).toEqual({ correctas: 4, total: 5 })
    expect(rachaDeRetos(obtenerRetos(), new Date(2026, 11, 21, 18)).actual).toBe(2)
  })

  it('descarta registros dañados', () => {
    localStorage.setItem(CLAVE_RETOS, '{"2026-12-21":{"correctas":"x"}}')
    expect(obtenerRetos()).toEqual({})
  })
})

describe('notas personales', () => {
  it('guarda, recorta y borra la nota cuando queda vacía', () => {
    guardarNota(10, '  revisar fórmula  ')
    expect(obtenerNotas()[10]).toBe('revisar fórmula')
    guardarNota(11, 'x'.repeat(MAXIMO_CARACTERES + 50))
    expect(obtenerNotas()[11]).toHaveLength(MAXIMO_CARACTERES)
    guardarNota(10, '   ')
    expect(obtenerNotas()[10]).toBeUndefined()
  })
})

describe('compartir y voz', () => {
  it('arma el texto para compartir con o sin puntaje global', () => {
    expect(textoResultado({ porcentaje: 70, correctas: 7, total: 10, global: 350 })).toMatch(/70 % \(7 de 10 correctas\) y un puntaje global estimado de 350\/500/)
    expect(textoResultado({ porcentaje: 50, correctas: 1, total: 2, global: null })).not.toMatch(/puntaje global/)
  })

  it('lee contexto, enunciado y opciones, en inglés para la prueba de Inglés', () => {
    const q = { prueba: 'Inglés', contexto: 'Sign', enunciado: 'What?', opciones: [{ letra: 'A', texto: 'Yes' }] }
    expect(textoParaLeer(q)).toBe('Sign. What?. Opción A. Yes')
    expect(idiomaDe(q)).toBe('en-US')
    expect(idiomaDe({ prueba: 'Matemáticas' })).toBe('es-CO')
  })
})
