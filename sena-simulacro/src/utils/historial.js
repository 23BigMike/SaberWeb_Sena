// historial.js — Guarda los resultados de los simulacros en el navegador (localStorage).
// No se envía nada a ningún servidor: los datos se quedan en el equipo del estudiante.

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
  const porPrueba = {}
  for (const r of estadisticas.respuestas) {
    porPrueba[r.prueba] ??= { correctas: 0, total: 0 }
    porPrueba[r.prueba].total++
    if (r.correcta) porPrueba[r.prueba].correctas++
  }

  const intento = {
    fecha: new Date().toISOString(),
    total: estadisticas.total,
    correctas: estadisticas.correctas,
    porcentaje: estadisticas.porcentaje,
    porPrueba,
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
  const porPrueba = {}
  for (const intento of historial) {
    for (const [prueba, s] of Object.entries(intento.porPrueba)) {
      porPrueba[prueba] ??= { correctas: 0, total: 0 }
      porPrueba[prueba].correctas += s.correctas
      porPrueba[prueba].total += s.total
    }
  }

  return {
    intentos: historial.length,
    mejor: Math.max(...porcentajes),
    promedio: Math.round(porcentajes.reduce((a, b) => a + b, 0) / porcentajes.length),
    ultimos: historial.slice(0, 5),
    porPrueba,
  }
}
