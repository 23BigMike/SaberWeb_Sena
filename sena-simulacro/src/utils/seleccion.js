// seleccion.js — Cómo se eligen y preparan las preguntas de cada simulacro.
import { habilidadDe } from '../data/habilidades.js'

export function mezclar(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Filtra el banco según la configuración elegida
export function filtrarBanco(banco, { pruebas, dificultad, habilidad }) {
  return banco.filter(q =>
    (!pruebas?.length || pruebas.includes(q.prueba)) &&
    (!dificultad || dificultad === 'Todas' || q.dificultad === dificultad) &&
    (!habilidad || habilidadDe(q.id) === habilidad)
  )
}

// Selecciona preguntas equilibradas: el mismo número de cada prueba elegida.
// Si una prueba no tiene suficientes, los cupos que sobran se llenan al azar.
export function seleccionarPreguntas(banco, config) {
  const disponibles = filtrarBanco(banco, config)
  const cantidad = Math.min(config.cantidad, disponibles.length)
  if (cantidad === 0) return []

  const porPrueba = {}
  for (const q of mezclar(disponibles)) {
    (porPrueba[q.prueba] ??= []).push(q)
  }
  const grupos = Object.values(porPrueba)
  const cupo = Math.floor(cantidad / grupos.length)

  const elegidas = grupos.flatMap(g => g.slice(0, cupo))
  const restantes = mezclar(grupos.flatMap(g => g.slice(cupo)))
  elegidas.push(...restantes.slice(0, cantidad - elegidas.length))

  return mezclar(elegidas)
}

// Si alguna explicación menciona una letra ("la opción B..."), cambiar el orden
// de las opciones haría que el texto quedara mal; esas preguntas no se mezclan.
const MENCIONA_LETRA = /\b(opci[oó]n(es)?|letra|literal|alternativa)\s+[A-D]\b/i

export function mencionaLetras(q) {
  const textos = [q.explicacion, ...Object.values(q.explicacionOpciones ?? {})]
  return textos.some(t => MENCIONA_LETRA.test(t ?? ''))
}

// Devuelve una copia de la pregunta con las opciones en orden aleatorio
// y las letras reasignadas (A, B, C, D), ajustando la respuesta y las explicaciones.
export function mezclarOpciones(q) {
  if (mencionaLetras(q)) return q

  const letras = q.opciones.map(o => o.letra)
  const nuevas = mezclar(q.opciones)
  const mapa = {} // letra original -> letra nueva
  nuevas.forEach((op, i) => { mapa[op.letra] = letras[i] })

  const explicacionOpciones = q.explicacionOpciones
    ? Object.fromEntries(Object.entries(q.explicacionOpciones).map(([l, t]) => [mapa[l], t]))
    : q.explicacionOpciones

  return {
    ...q,
    opciones: nuevas.map((op, i) => ({ ...op, letra: letras[i] })),
    respuestaCorrecta: mapa[q.respuestaCorrecta],
    explicacionOpciones,
  }
}
