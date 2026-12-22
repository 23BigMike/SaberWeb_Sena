// puntaje.js — Puntaje estimado al estilo del reporte Saber 11.
//
// En el examen real cada prueba se califica de 0 a 100 y el puntaje global
// (0 a 500) es un promedio ponderado: Lectura Crítica, Matemáticas, Sociales
// y Ciencias pesan 3 y Inglés pesa 1. Se suman, se dividen entre 13 y se
// multiplican por 5.
//
// El ICFES calcula los puntajes con un modelo estadístico (teoría de respuesta
// al ítem), así que aquí solo se hace una ESTIMACIÓN a partir del porcentaje
// de aciertos de cada prueba.

export const PESOS = {
  'Lectura Crítica': 3,
  'Matemáticas': 3,
  'Sociales y Ciudadanas': 3,
  'Ciencias Naturales': 3,
  'Inglés': 1,
}

// Aciertos por prueba a partir de las respuestas del simulacro
export function aciertosPorPrueba(respuestas) {
  const porPrueba = {}
  for (const r of respuestas) {
    porPrueba[r.prueba] ??= { correctas: 0, total: 0 }
    porPrueba[r.prueba].total++
    if (r.correcta) porPrueba[r.prueba].correctas++
  }
  return porPrueba
}

// Puntaje de 0 a 100 de cada prueba presente
export function puntajesPorPrueba(porPrueba) {
  return Object.fromEntries(
    Object.entries(porPrueba).map(([prueba, s]) => [prueba, Math.round((s.correctas / s.total) * 100)])
  )
}

// Puntaje global estimado (0 a 500). Solo se puede calcular si el simulacro
// incluye las cinco pruebas; si falta alguna, devuelve null.
export function puntajeGlobal(porPrueba) {
  const puntajes = puntajesPorPrueba(porPrueba)
  const pruebas = Object.keys(PESOS)
  if (!pruebas.every(p => p in puntajes)) return null

  const sumaPesos = pruebas.reduce((s, p) => s + PESOS[p], 0)
  const ponderado = pruebas.reduce((s, p) => s + puntajes[p] * PESOS[p], 0) / sumaPesos
  return Math.round(ponderado * 5)
}

// Color del texto de un porcentaje: verde desde 70, azul desde 50 y naranja por debajo
export const textoPorcentaje = (pct) =>
  `var(--${pct >= 70 ? 'exito' : pct >= 50 ? 'info' : 'advertencia'}-texto)`
