// primeraVisita.js — Recuerda si el estudiante ya vio la bienvenida.
export const CLAVE_BIENVENIDA = 'saber11.bienvenida.v1'

export function debeMostrarBienvenida() {
  try {
    return !localStorage.getItem(CLAVE_BIENVENIDA)
  } catch {
    return false
  }
}

export function marcarBienvenidaVista() {
  try { localStorage.setItem(CLAVE_BIENVENIDA, new Date().toISOString()) } catch { /* sin almacenamiento */ }
}
