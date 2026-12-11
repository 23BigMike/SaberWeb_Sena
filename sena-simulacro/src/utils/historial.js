// historial.js — Guarda los resultados de los simulacros en el navegador (localStorage).
// No se envía nada a ningún servidor: los datos se quedan en el equipo del estudiante.
import { aciertosPorPrueba, puntajeGlobal } from './puntaje.js'
import { aciertosPorHabilidad } from '../data/habilidades.js'

const CLAVE = 'saber11.historial.v1'
const MAXIMO_INTENTOS = 50

export function obtenerHistorial() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE))
    return Array.isArray(datos) ? datos : []
  } catch {
    return []
  }
}

export function guardarIntento(estadisticas) {
  const porPrueba = aciertosPorPrueba(estadisticas.respuestas)

  const intento = {
    fecha: new Date().toISOString(),
    total: estadisticas.total,
    correctas: estadisticas.correctas,
    porcentaje: estadisticas.porcentaje,
    global: puntajeGlobal(porPrueba), // null si no estaban las 5 pruebas
    porPrueba,
    porHabilidad: aciertosPorHabilidad(estadisticas.respuestas),
    modo: estadisticas.config?.modo ?? 'estudio',
  }

  const historial = [intento, ...obtenerHistorial()].slice(0, MAXIMO_INTENTOS)
  try {
    localStorage.setItem(CLAVE, JSON.stringify(historial))
  } catch {
    // Si el navegador no permite guardar (modo privado, sin espacio), se ignora.
  }
  return historial
}

export function borrarHistorial() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    // ignorar
  }
}

// Resumen para mostrar en la portada
export function resumirHistorial(historial) {
  if (!historial.length) return null

  const porcentajes = historial.map(i => i.porcentaje)
  const globales = historial.map(i => i.global).filter(g => typeof g === 'number')
  const porPrueba = {}
  const porHabilidad = {} // los intentos antiguos no tienen este dato
  for (const intento of historial) {
    for (const [prueba, s] of Object.entries(intento.porPrueba)) {
      porPrueba[prueba] ??= { correctas: 0, total: 0 }
      porPrueba[prueba].correctas += s.correctas
      porPrueba[prueba].total += s.total
    }
    for (const [clave, s] of Object.entries(intento.porHabilidad ?? {})) {
      porHabilidad[clave] ??= { correctas: 0, total: 0 }
      porHabilidad[clave].correctas += s.correctas
      porHabilidad[clave].total += s.total
    }
  }

  return {
    intentos: historial.length,
    mejor: Math.max(...porcentajes),
    promedio: Math.round(porcentajes.reduce((a, b) => a + b, 0) / porcentajes.length),
    mejorGlobal: globales.length ? Math.max(...globales) : null,
    ultimos: historial.slice(0, 5),
    porPrueba,
    porHabilidad,
  }
}
