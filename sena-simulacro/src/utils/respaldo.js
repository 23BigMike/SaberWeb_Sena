// respaldo.js — Exportar e importar el progreso del estudiante (archivo .json).
// Sirve para pasar el progreso a otro equipo o navegador sin necesidad de cuenta.
//
// Versión 2 del formato: además del historial incluye el registro de cada
// pregunta, las preguntas guardadas, las notas, los retos del día y la meta. Los respaldos de la
// versión 1 (solo historial) se siguen pudiendo importar.
import { obtenerHistorial, esIntentoValido, MAXIMO_INTENTOS, CLAVE_HISTORIAL } from './historial.js'
import { obtenerSeguimiento, combinarSeguimientos, CLAVE_SEGUIMIENTO } from './seguimiento.js'
import { obtenerMarcadas, depurarMarcadas, CLAVE_MARCADAS } from './marcadas.js'
import { obtenerPreferencias, esMeta, CLAVE_PREFERENCIAS } from './preferencias.js'
import { obtenerNotas, CLAVE_NOTAS, MAXIMO_CARACTERES } from './notas.js'
import { obtenerRetos, esReto, CLAVE_RETOS } from './retoDiario.js'
import { escribirVarios } from './almacenamiento.js'
import { AUTOR, PROYECTO } from '../data/autor.js'

export const FORMATO = 'saberweb-sena/respaldo'
export const VERSION_RESPALDO = 2

export function crearRespaldo(historial = obtenerHistorial()) {
  return {
    formato: FORMATO,
    version: VERSION_RESPALDO,
    app: `${PROYECTO.nombre} ${PROYECTO.version}`,
    autor: AUTOR.nombre,
    exportado: new Date().toISOString(),
    historial,
    seguimiento: obtenerSeguimiento(),
    marcadas: obtenerMarcadas(),
    preferencias: obtenerPreferencias(),
    notas: obtenerNotas(),
    retos: obtenerRetos(),
  }
}

// Lee y valida el respaldo completo; lanza un Error con un mensaje claro si no sirve
export function leerRespaldoCompleto(texto) {
  let datos
  try {
    datos = JSON.parse(texto)
  } catch {
    throw new Error('El archivo no es un respaldo válido (no es JSON).')
  }
  if (datos?.formato !== FORMATO || !Array.isArray(datos.historial)) {
    throw new Error('El archivo no es un respaldo de SaberWeb SENA.')
  }
  if (Number(datos.version) > VERSION_RESPALDO) {
    throw new Error('El respaldo es de una versión más nueva de la aplicación. Actualiza la app e inténtalo de nuevo.')
  }
  const historial = datos.historial.filter(esIntentoValido)
  const seguimiento = datos.seguimiento && typeof datos.seguimiento === 'object' && !Array.isArray(datos.seguimiento)
    ? datos.seguimiento : {}
  const marcadas = Array.isArray(datos.marcadas) ? datos.marcadas.filter(Number.isInteger) : []
  if (!historial.length && !Object.keys(seguimiento).length && !marcadas.length) {
    throw new Error('El respaldo no tiene simulacros para importar.')
  }
  const objeto = d => (d && typeof d === 'object' && !Array.isArray(d) ? d : {})
  return { historial, seguimiento, marcadas, preferencias: datos.preferencias ?? null, notas: objeto(datos.notas), retos: objeto(datos.retos) }
}

// Solo los intentos del historial (compatibilidad con la versión 1)
export function leerRespaldo(texto) {
  const { historial } = leerRespaldoCompleto(texto)
  if (!historial.length) throw new Error('El respaldo no tiene simulacros para importar.')
  return historial
}

// Une el historial actual con el importado, sin duplicar intentos (misma fecha)
export function combinarHistoriales(actual, importado, maximo = MAXIMO_INTENTOS) {
  const porFecha = new Map()
  for (const i of [...actual, ...importado]) porFecha.set(i.fecha, i)
  return [...porFecha.values()]
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .slice(0, maximo)
}

export function importarRespaldo(texto) {
  const datos = leerRespaldoCompleto(texto)
  const combinado = combinarHistoriales(obtenerHistorial(), datos.historial)
  const filtrar = (objeto, valido) => Object.fromEntries(Object.entries(objeto).filter(([k, v]) => valido(k, v)))
  const notas = Object.fromEntries(
    Object.entries(filtrar(datos.notas, (id, t) => /^\d+$/.test(id) && typeof t === 'string'))
      .map(([id, t]) => [id, t.slice(0, MAXIMO_CARACTERES)])
  )
  const preferencias = obtenerPreferencias()
  if (esMeta(datos.preferencias?.meta)) preferencias.meta = datos.preferencias.meta

  // Todo o nada: si algo no cabe, el progreso queda como estaba
  const guardado = escribirVarios({
    [CLAVE_HISTORIAL]: combinado,
    [CLAVE_SEGUIMIENTO]: combinarSeguimientos(obtenerSeguimiento(), datos.seguimiento),
    [CLAVE_MARCADAS]: depurarMarcadas([...obtenerMarcadas(), ...datos.marcadas]),
    [CLAVE_PREFERENCIAS]: preferencias,
    [CLAVE_NOTAS]: { ...notas, ...obtenerNotas() },
    [CLAVE_RETOS]: { ...filtrar(datos.retos, esReto), ...obtenerRetos() },
  })
  if (!guardado) throw new Error('El navegador no permitió guardar el progreso. No se cambió nada.')
  return { importados: datos.historial.length, total: combinado.length, historial: combinado, marcadas: datos.marcadas.length }
}

// Descarga el respaldo como archivo en el navegador
export function descargarRespaldo() {
  const contenido = JSON.stringify(crearRespaldo(), null, 2)
  const blob = new Blob([contenido], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `saberweb-progreso-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
