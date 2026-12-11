// conexion.js — Indica si la app tiene Supabase configurado, sin cargar la librería.
// La librería se carga solo cuando hace falta (al unirse a un grupo, enviar un
// resultado o abrir el panel docente), para que la portada abra rápido.

export const HAY_SUPABASE = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
)

export async function obtenerSupabase() {
  if (!HAY_SUPABASE) return null
  const { supabase } = await import('./supabase.js')
  return supabase
}
