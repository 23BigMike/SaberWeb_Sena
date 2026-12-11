import { describe, it, expect } from 'vitest'
import questions from './questions.js'
import { HABILIDADES, habilidadDe, aciertosPorHabilidad, habilidadesAReforzar } from './habilidades.js'
import { filtrarBanco, seleccionarPreguntas } from '../utils/seleccion.js'
import { guardarIntento, obtenerHistorial, resumirHistorial } from '../utils/historial.js'

const r = (preguntaId, correcta) => ({ preguntaId, correcta })

describe('Habilidades', () => {
  it('todas las preguntas del banco tienen una habilidad de su misma prueba', () => {
    for (const q of questions) {
      const clave = habilidadDe(q.id)
      expect(clave, `pregunta ${q.id}`).toBeTruthy()
      expect(HABILIDADES[clave].prueba).toBe(q.prueba)
    }
  })

  it('suma aciertos por habilidad', () => {
    // 201 y 202: Matemáticas, resolver problemas · 6: Matemáticas, interpretar
    const res = aciertosPorHabilidad([r(201, true), r(202, false), r(6, false)])
    expect(res['mat-resolver']).toEqual({ correctas: 1, total: 2 })
    expect(res['mat-interpretar']).toEqual({ correctas: 0, total: 1 })
  })

  it('ordena de la más débil a la más fuerte y omite las que van bien', () => {
    const lista = habilidadesAReforzar({
      'mat-resolver':    { correctas: 1, total: 2 }, // 50 %
      'mat-interpretar': { correctas: 0, total: 1 }, // 0 %
      'ing-lectura':     { correctas: 3, total: 3 }, // 100 %: no se muestra
    })
    expect(lista.map(h => h.clave)).toEqual(['mat-interpretar', 'mat-resolver'])
    expect(lista[0]).toMatchObject({ porcentaje: 0, prueba: 'Matemáticas', nombre: expect.any(String), consejo: expect.any(String) })
  })

  it('respeta el mínimo de preguntas para opinar', () => {
    const lista = habilidadesAReforzar({ 'mat-resolver': { correctas: 0, total: 2 } }, { minimo: 3 })
    expect(lista).toEqual([])
  })

  it('se puede practicar solo una habilidad', () => {
    const config = { pruebas: ['Ciencias Naturales'], dificultad: 'Todas', cantidad: 10, habilidad: 'cn-quimica' }
    const disponibles = filtrarBanco(questions, config)
    expect(disponibles.length).toBe(HABILIDADES['cn-quimica'].ids.length)
    const elegidas = seleccionarPreguntas(questions, config)
    expect(elegidas.length).toBe(Math.min(10, disponibles.length))
    expect(elegidas.every(q => habilidadDe(q.id) === 'cn-quimica')).toBe(true)
  })

  it('el historial acumula las habilidades de varios intentos', () => {
    const intento = (respuestas) => ({
      total: respuestas.length,
      correctas: respuestas.filter(x => x.correcta).length,
      porcentaje: 0,
      respuestas: respuestas.map(x => ({ ...x, prueba: 'Matemáticas' })),
    })
    guardarIntento(intento([r(201, false), r(202, false)]))
    guardarIntento(intento([r(203, true)]))

    const resumen = resumirHistorial(obtenerHistorial())
    expect(resumen.porHabilidad['mat-resolver']).toEqual({ correctas: 1, total: 3 })
  })

  it('los intentos guardados antes de esta versión (sin habilidades) no causan errores', () => {
    localStorage.setItem('saber11.historial.v1', JSON.stringify([
      { fecha: new Date().toISOString(), total: 10, correctas: 5, porcentaje: 50, global: null, porPrueba: {} },
    ]))
    expect(resumirHistorial(obtenerHistorial()).porHabilidad).toEqual({})
  })
})
