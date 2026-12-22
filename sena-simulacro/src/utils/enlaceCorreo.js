// enlaceCorreo.js — Reconoce si la app se abrió desde un enlace enviado por correo.
// Supabase pone los datos después del # de la dirección, que no llega al servidor.

const CLAVE_RECUPERACION = 'saber11.recuperacion.v1'
const RECUPERAR = 'recuperar'

// 'recuperar' (cambiar la contraseña) | 'confirmar' (cuenta nueva) | 'vencido' | null
export function leerEnlace() {
  const datos = new URLSearchParams(window.location.hash.slice(1))
  if (datos.has('error') || datos.has('error_code')) return 'vencido'
  if (!datos.has('access_token')) return null
  return datos.get('type') === 'recovery' ? RECUPERAR : 'confirmar'
}

// El enlace solo se puede usar una vez. Se recuerda en esta pestaña que falta escribir
// la contraseña, por si se recarga la página (pasa al ir al correo en el celular).
export function hayRecuperacionPendiente() {
  try {
    return sessionStorage.getItem(CLAVE_RECUPERACION) === 'si'
  } catch {
    return false
  }
}

export function recordarRecuperacion(pendiente) {
  try {
    if (pendiente) sessionStorage.setItem(CLAVE_RECUPERACION, 'si')
    else sessionStorage.removeItem(CLAVE_RECUPERACION)
  } catch { /* sin almacenamiento solo se pierde al recargar */ }
}
