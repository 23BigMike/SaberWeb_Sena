// preferencias.js — Ajustes del estudiante: meta de puntaje, tamaño del texto,
// alto contraste y lectura en voz alta.
import { leer, escribir } from './almacenamiento.js'

export const CLAVE_PREFERENCIAS = 'saber11.preferencias.v1'
export const TAMANOS_TEXTO = ['normal', 'grande', 'muy-grande']
export const NOMBRES_TAMANO = { normal: 'Texto normal', grande: 'Texto grande', 'muy-grande': 'Texto muy grande' }
export const META_POR_DEFECTO = 300

const POR_DEFECTO = { meta: META_POR_DEFECTO, texto: 'normal', contraste: false, voz: true }

export function obtenerPreferencias() {
  const p = leer(CLAVE_PREFERENCIAS, {}, d => d && typeof d === 'object')
  return {
    meta: esMeta(p.meta) ? p.meta : POR_DEFECTO.meta,
    texto: TAMANOS_TEXTO.includes(p.texto) ? p.texto : POR_DEFECTO.texto,
    contraste: typeof p.contraste === 'boolean' ? p.contraste : POR_DEFECTO.contraste,
    voz: typeof p.voz === 'boolean' ? p.voz : POR_DEFECTO.voz,
  }
}

export const esMeta = m => Number.isInteger(m) && m >= 0 && m <= 500

export function guardarPreferencias(cambios) {
  const nuevas = { ...obtenerPreferencias(), ...cambios }
  escribir(CLAVE_PREFERENCIAS, nuevas)
  aplicarPreferencias(nuevas)
  return nuevas
}

// Aplica a toda la página el tamaño de texto y el alto contraste
export function aplicarPreferencias(p = obtenerPreferencias()) {
  const raiz = document.documentElement
  raiz.dataset.texto = p.texto
  if (p.contraste) raiz.dataset.contraste = 'alto'
  else delete raiz.dataset.contraste
}

// Compatibilidad con la versión 4
export function aplicarTamanoTexto(texto = obtenerPreferencias().texto) {
  document.documentElement.dataset.texto = texto
}

export function siguienteTamano(actual) {
  return TAMANOS_TEXTO[(TAMANOS_TEXTO.indexOf(actual) + 1) % TAMANOS_TEXTO.length]
}
