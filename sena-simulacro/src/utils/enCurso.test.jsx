import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Quiz from '../components/Quiz.jsx'
import { obtenerEnCurso, guardarEnCurso, borrarEnCurso } from './enCurso.js'
import { CONFIG_ESTANDAR } from '../data/pruebas.js'
import { preguntaA, preguntaB } from '../test/preguntasDePrueba.js'

const CLAVE = 'saber11.enCurso.v1'
const base = { config: CONFIG_ESTANDAR, esRepaso: false, preguntas: [preguntaA, preguntaB], indice: 0, respuestas: [], seleccion: null }

describe('enCurso (guardar y continuar)', () => {
  it('guarda y recupera el simulacro sin terminar', () => {
    guardarEnCurso(base)
    expect(obtenerEnCurso()).toMatchObject({ indice: 0, preguntas: [{ id: preguntaA.id }, { id: preguntaB.id }] })
    borrarEnCurso()
    expect(obtenerEnCurso()).toBeNull()
  })

  it('descarta datos dañados, incoherentes o muy antiguos', () => {
    localStorage.setItem(CLAVE, '{esto no es json')
    expect(obtenerEnCurso()).toBeNull()

    guardarEnCurso({ ...base, indice: 1, respuestas: [] }) // falta la respuesta de la primera
    expect(obtenerEnCurso()).toBeNull()

    localStorage.setItem(CLAVE, JSON.stringify({ ...base, fecha: '2020-01-01T00:00:00Z' }))
    expect(obtenerEnCurso()).toBeNull()
    expect(localStorage.getItem(CLAVE)).toBeNull()
  })

  it('el simulacro guarda su avance en cada paso y lo borra al terminar', () => {
    const onFinalizar = () => {}
    render(<Quiz config={CONFIG_ESTANDAR} preguntasFijas={[preguntaA, preguntaB]} onFinalizar={onFinalizar} onSalir={() => {}} />)
    expect(obtenerEnCurso()).toMatchObject({ indice: 0, seleccion: null })

    fireEvent.click(screen.getAllByRole('button', { name: /^Opción A/ })[0])
    expect(obtenerEnCurso().seleccion).toBe('A')

    fireEvent.click(screen.getByRole('button', { name: /Siguiente pregunta/ }))
    expect(obtenerEnCurso()).toMatchObject({ indice: 1, seleccion: null })
    expect(obtenerEnCurso().respuestas).toHaveLength(1)

    fireEvent.click(screen.getAllByRole('button', { name: /^Opción A/ })[0])
    fireEvent.click(screen.getByRole('button', { name: /Ver resultados/ }))
    expect(obtenerEnCurso()).toBeNull()
  })

  it('al continuar, una pregunta ya respondida en modo estudio sigue respondida (no se puede cambiar)', () => {
    const guardado = { ...base, seleccion: preguntaA.respuestaCorrecta, fecha: new Date().toISOString() }
    render(<Quiz guardado={guardado} onFinalizar={() => {}} onSalir={() => {}} />)

    expect(screen.getByText('1 / 2')).toBeInTheDocument()
    expect(screen.getByText('✅ ¡Respuesta correcta!')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Cuatro/ })).toBeDisabled()
  })

  it('al continuar, sigue desde la pregunta guardada con las mismas preguntas', () => {
    const respuestaPrevia = { preguntaId: preguntaA.id, prueba: preguntaA.prueba, correcta: true, seleccionada: 'B', respuestaCorrecta: 'B' }
    const guardado = { ...base, indice: 1, respuestas: [respuestaPrevia], fecha: new Date().toISOString() }
    render(<Quiz guardado={guardado} onFinalizar={() => {}} onSalir={() => {}} />)

    expect(screen.getByText('2 / 2')).toBeInTheDocument()
    expect(screen.getByText(preguntaB.enunciado)).toBeInTheDocument()
    expect(screen.getByLabelText('1 respuestas correctas')).toBeInTheDocument()
  })
})
