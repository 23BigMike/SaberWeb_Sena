// docente.js — Consultas del panel docente a Supabase, en un solo lugar.
// Cada función devuelve los datos o lanza el error original; la pantalla lo
// convierte en un mensaje con traducirError(). Los permisos los decide la base
// de datos (Row Level Security): aquí no se filtra por dueño a propósito.
import { limpiarTexto } from './validaciones.js'

const FILAS_POR_PAGINA = 1000 // máximo que entrega Supabase en una consulta

async function resolver(consulta) {
  const { data, error } = await consulta
  if (error) throw error
  return data
}

// { nombre, rol, activo } de quien inició sesión
export async function obtenerPerfil(supabase, usuario) {
  const { data, error } = await supabase.from('perfiles').select('nombre, rol, activo').eq('id', usuario.id).maybeSingle()
  if (!error) return data
  // Base de datos aún en la versión 5 (sin tabla de perfiles): todas las cuentas son de docentes
  if (error.code === 'PGRST205') {
    return { nombre: usuario.user_metadata?.nombre || usuario.email.split('@')[0], rol: 'docente', activo: true }
  }
  throw error
}

export async function cambiarNombre(supabase, usuario, nombre) {
  const filas = await resolver(supabase.from('perfiles').update({ nombre: limpiarTexto(nombre) }).eq('id', usuario.id).select('nombre, rol, activo'))
  // RLS no da error: simplemente no encuentra filas que se puedan cambiar
  if (!filas.length) throw Object.assign(new Error('sin permiso'), { code: '42501' })
  return filas[0]
}

// Pide la contraseña actual para que nadie la cambie en un equipo desatendido
export async function cambiarClave(supabase, usuario, actual, nueva) {
  const { error } = await supabase.auth.signInWithPassword({ email: usuario.email, password: actual })
  if (error) {
    throw error.code === 'invalid_credentials' || /invalid login/i.test(error.message)
      ? Object.assign(new Error('clave actual'), { campo: 'actual' })
      : error
  }
  const r = await supabase.auth.updateUser({ password: nueva })
  if (r.error) throw r.error
}

// Envía el enlace para crear una contraseña nueva. Supabase responde igual si el
// correo no tiene cuenta, para no revelar quién está registrado.
export async function pedirRecuperacion(supabase, correo, redirectTo) {
  const { error } = await supabase.auth.resetPasswordForEmail(correo, { redirectTo })
  if (error) throw error
}

// Contraseña nueva de quien abrió ese enlace. Las sesiones de otros equipos se
// cierran, por si alguien más conocía la anterior.
export async function restablecerClave(supabase, nueva) {
  const { error } = await supabase.auth.updateUser({ password: nueva })
  if (error) throw error
  // La contraseña ya cambió: si esto falla (por ejemplo, sin internet) no es un error para el docente
  await Promise.resolve(supabase.auth.signOut({ scope: 'others' })).catch(() => {})
}

export const listarGrupos = (supabase) =>
  resolver(supabase.from('grupos').select('id, nombre, codigo, creado_en').order('creado_en', { ascending: true }))

export const crearGrupo = (supabase, nombre) =>
  resolver(supabase.from('grupos').insert({ nombre: limpiarTexto(nombre) }).select('id, nombre, codigo, creado_en').single())

export async function eliminarGrupo(supabase, id) {
  const filas = await resolver(supabase.from('grupos').delete().eq('id', id).select('id'))
  if (!filas.length) throw Object.assign(new Error('sin permiso'), { code: '42501' })
}

// Todos los resultados del grupo, del más reciente al más antiguo.
// Se piden por páginas: una sola consulta se cortaría en 1000 filas sin avisar.
export async function listarResultados(supabase, grupoId) {
  const todos = []
  for (;;) {
    const pagina = await resolver(supabase.from('resultados')
      .select('id, estudiante, total, correctas, porcentaje, puntaje_global, modo, por_prueba, por_habilidad, creado_en')
      .eq('grupo_id', grupoId)
      .order('creado_en', { ascending: false })
      .order('id')
      .range(todos.length, todos.length + FILAS_POR_PAGINA - 1))
    todos.push(...pagina)
    if (pagina.length < FILAS_POR_PAGINA) return todos
  }
}
