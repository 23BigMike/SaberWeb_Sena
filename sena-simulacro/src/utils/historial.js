// historial.js — Guarda los resultados de los simulacros en el navegador (localStorage).
// No se envía nada a ningún servidor: los datos se quedan en el equipo del estudiante.
import { aciertosPorPrueba, puntajeGlobal } from './puntaje.js'
import { aciertosPorHabilidad } from '../data/habilidades.js'
import { leer, escribir, borrar } from './almacenamiento.js'
import { esConteo } from './validaciones.js'

export const CLAVE_HISTORIAL = 'saber11.historial.v1'
export const MAXIMO_INTENTOS = 50

const esConteos = d => Boolean(d) && typeof d === 'object' && !Array.isArray(d) && Object.values(d).every(esConteo)

// Un intento guardado debe tener al menos estos datos, dentro de sus rangos;
// los dañados o alterados se descartan
export const esIntentoValido = i =>
  Boolean(i) && typeof i === 'object' &&
  typeof i.fecha === 'string' && !Number.isNaN(Date.parse(i.fecha)) &&
  esConteo(i) &&
  Number.isFinite(i.porcentaje) && i.porcentaje >= 0 && i.porcentaje <= 100 &&
  (i.global == null || (Number.isFinite(i.global) && i.global >= 0 && i.global <= 500)) &&
  esConteos(i.porPrueba) &&
  (i.porHabilidad == null || esConteos(i.porHabilidad))

export function obtenerHistorial() {
  const datos = leer(CLAVE_HISTORIAL, [], Array.isArray)
  return datos.filter(esIntentoValido)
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
    segundos: estadisticas.respuestas.reduce((s, r) => s + (r.segundos ?? 0), 0),
  }

  const historial = [intento, ...obtenerHistorial()].slice(0, MAXIMO_INTENTOS)
  // Si el navegador no permite guardar, almacenamiento.js avisa al estudiante
  escribir(CLAVE_HISTORIAL, historial)
  return historial
}

export function borrarHistorial() {
  borrar(CLAVE_HISTORIAL)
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

  // Tiempo promedio por pregunta (solo intentos que lo registraron)
  const conTiempo = historial.filter(i => Number.isFinite(i.segundos) && i.segundos > 0)
  const preguntasConTiempo = conTiempo.reduce((s, i) => s + i.total, 0)
  const segundosPorPregunta = preguntasConTiempo
    ? Math.round(conTiempo.reduce((s, i) => s + i.segundos, 0) / preguntasConTiempo)
    : null

  return {
    intentos: historial.length,
    mejor: Math.max(...porcentajes),
    promedio: Math.round(porcentajes.reduce((a, b) => a + b, 0) / porcentajes.length),
    mejorGlobal: globales.length ? Math.max(...globales) : null,
    ultimos: historial.slice(0, 5),
    respondidas: historial.reduce((s, i) => s + i.total, 0),
    segundosPorPregunta,
    porPrueba,
    porHabilidad,
  }
}
