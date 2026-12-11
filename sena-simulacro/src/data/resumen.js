// resumen.js - Números calculados a partir del banco de preguntas
import questions from './questions.js'
import { PRUEBAS, PREGUNTAS_POR_SIMULACRO } from './pruebas.js'

export const TOTAL_PREGUNTAS = questions.length

// [{ nombre, icono, color, bg, preguntas }]
export const RESUMEN_PRUEBAS = Object.entries(PRUEBAS).map(([nombre, cfg]) => ({
  nombre,
  ...cfg,
  preguntas: questions.filter(q => q.prueba === nombre).length,
}))

export const TOTAL_PRUEBAS = RESUMEN_PRUEBAS.length

export const PREGUNTAS_EN_SIMULACRO = Math.min(PREGUNTAS_POR_SIMULACRO, TOTAL_PREGUNTAS)
