import { describe, it, expect } from 'vitest'
import { obtenerMarcadas, alternarMarcada, estaMarcada, guardarMarcadas, CLAVE_MARCADAS } from './marcadas.js'
import { obtenerPreferencias, guardarPreferencias, siguienteTamano, META_POR_DEFECTO, CLAVE_PREFERENCIAS } from './preferencias.js'
import { leer, escribir, EVENTO_DATOS } from './almacenamiento.js'

describe('preguntas guardadas', () => {
  it('marca y desmarca una pregunta', () => {
    expect(alternarMarcada(5)).toBe(true)
    expect(estaMarcada(5)).toBe(true)
    expect(alternarMarcada(5)).toBe(false)
    expect(obtenerMarcadas()).toEqual([])
  })

  it('no guarda repetidas ni valores inválidos', () => {
    guardarMarcadas([1, 1, 2, 'x', 3.5])
    expect(obtenerMarcadas()).toEqual([1, 2])
    localStorage.setItem(CLAVE_MARCADAS, '["a"]')
    expect(obtenerMarcadas()).toEqual([])
  })
})

describe('preferencias', () => {
  it('usa valores por defecto y corrige los inválidos', () => {
    expect(obtenerPreferencias()).toEqual({ meta: META_POR_DEFECTO, texto: 'normal', contraste: false, voz: true })
    localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify({ meta: 900, texto: 'gigante', contraste: 'si', voz: 3 }))
    expect(obtenerPreferencias()).toEqual({ meta: META_POR_DEFECTO, texto: 'normal', contraste: false, voz: true })
  })

  it('guarda la meta y rota el tamaño del texto', () => {
    guardarPreferencias({ meta: 350 })
    expect(obtenerPreferencias().meta).toBe(350)
    expect(siguienteTamano('normal')).toBe('grande')
    expect(siguienteTamano('muy-grande')).toBe('normal')
  })
})

describe('almacenamiento seguro', () => {
  it('valida lo que lee y avisa los cambios', () => {
    let avisos = 0
    const alAvisar = () => { avisos++ }
    window.addEventListener(EVENTO_DATOS, alAvisar)
    expect(escribir('saber11.prueba', [1])).toBe(true)
    window.removeEventListener(EVENTO_DATOS, alAvisar)
    expect(avisos).toBe(1)
    expect(leer('saber11.prueba', null, Array.isArray)).toEqual([1])
    expect(leer('saber11.prueba', 'defecto', d => typeof d === 'string')).toBe('defecto')
    expect(leer('saber11.no-existe', 7)).toBe(7)
  })
})
