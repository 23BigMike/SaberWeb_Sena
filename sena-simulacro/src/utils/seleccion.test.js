import { describe, it, expect } from 'vitest'
import questions from '../data/questions.js'
import { PRUEBAS, CONFIG_ESTANDAR } from '../data/pruebas.js'
import { seleccionarPreguntas, filtrarBanco, mezclarOpciones, mencionaLetras } from './seleccion.js'
import { preguntaA } from '../test/preguntasDePrueba.js'

const contarPorPrueba = (lista) => lista.reduce((c, q) => ({ ...c, [q.prueba]: (c[q.prueba] ?? 0) + 1 }), {})

describe('seleccionarPreguntas', () => {
  it('el simulacro estándar tiene 10 preguntas distintas, 2 de cada prueba', () => {
    for (let i = 0; i < 200; i++) {
      const s = seleccionarPreguntas(questions, CONFIG_ESTANDAR)
      expect(s).toHaveLength(10)
      expect(new Set(s.map(q => q.id)).size).toBe(10)
      const conteo = contarPorPrueba(s)
      expect(Object.keys(conteo)).toHaveLength(Object.keys(PRUEBAS).length)
      Object.values(conteo).forEach(n => expect(n).toBe(2))
    }
  })

  it('respeta la prueba y la dificultad elegidas', () => {
    const config = { ...CONFIG_ESTANDAR, pruebas: ['Matemáticas'], dificultad: 'Alta', cantidad: 5 }
    const s = seleccionarPreguntas(questions, config)
    expect(s).toHaveLength(5)
    s.forEach(q => {
      expect(q.prueba).toBe('Matemáticas')
      expect(q.dificultad).toBe('Alta')
    })
  })

  it('si se piden más preguntas de las que hay, entrega todas las disponibles', () => {
    const config = { ...CONFIG_ESTANDAR, pruebas: ['Inglés'], dificultad: 'Alta', cantidad: 30 }
    const disponibles = filtrarBanco(questions, config).length
    expect(disponibles).toBeLessThan(30)
    expect(seleccionarPreguntas(questions, config)).toHaveLength(disponibles)
  })

  it('con 20 preguntas de todas las pruebas, entrega 4 de cada una', () => {
    const s = seleccionarPreguntas(questions, { ...CONFIG_ESTANDAR, cantidad: 20 })
    expect(s).toHaveLength(20)
    Object.values(contarPorPrueba(s)).forEach(n => expect(n).toBe(4))
  })
})

describe('mezclarOpciones', () => {
  it('mantiene la respuesta correcta y las explicaciones de cada opción', () => {
    for (let i = 0; i < 50; i++) {
      const q = mezclarOpciones(preguntaA)
      expect(q.opciones.map(o => o.letra)).toEqual(['A', 'B', 'C', 'D'])
      const correcta = q.opciones.find(o => o.letra === q.respuestaCorrecta)
      expect(correcta.texto).toBe('Cuatro')
      // Cada explicación sigue acompañando al mismo texto de opción
      for (const [letra, explicacion] of Object.entries(q.explicacionOpciones)) {
        const texto = q.opciones.find(o => o.letra === letra).texto
        const original = preguntaA.opciones.find(o => o.texto === texto).letra
        expect(preguntaA.explicacionOpciones[original]).toBe(explicacion)
      }
    }
  })

  it('no mezcla preguntas cuya explicación menciona una letra', () => {
    const q = { ...preguntaA, explicacion: 'La opción B es correcta porque 2 + 2 = 4.' }
    expect(mencionaLetras(q)).toBe(true)
    expect(mezclarOpciones(q)).toBe(q)
  })

  it('funciona con todas las preguntas del banco', () => {
    for (const original of questions) {
      const q = mezclarOpciones(original)
      const textoCorrecto = original.opciones.find(o => o.letra === original.respuestaCorrecta).texto
      expect(q.opciones.find(o => o.letra === q.respuestaCorrecta).texto).toBe(textoCorrecto)
    }
  })
})
