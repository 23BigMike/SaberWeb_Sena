// compartir.js — Compartir un resultado: menú del celular o copiar al portapapeles.
import { PROYECTO } from '../data/autor.js'

export function textoResultado({ porcentaje, correctas, total, global }) {
  const puntaje = typeof global === 'number' ? ` y un puntaje global estimado de ${global}/500` : ''
  return `Obtuve ${porcentaje} % (${correctas} de ${total} correctas)${puntaje} en un simulacro Saber 11° de ${PROYECTO.nombre}. ¡Practica tú también!`
}

// Devuelve 'compartido' | 'copiado' | 'cancelado' | 'error'
export async function compartirResultado(datos) {
  const texto = textoResultado(datos)
  if (navigator.share) {
    try {
      await navigator.share({ title: PROYECTO.nombre, text: texto, url: PROYECTO.url })
      return 'compartido'
    } catch (e) {
      if (e?.name === 'AbortError') return 'cancelado'
    }
  }
  try {
    await navigator.clipboard.writeText(`${texto} ${PROYECTO.url}`)
    return 'copiado'
  } catch {
    return 'error'
  }
}
