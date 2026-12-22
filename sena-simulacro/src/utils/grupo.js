// grupo.js — El estudiante se une al grupo de su docente con un código y su nombre.
// No necesita cuenta. Sus resultados se envían a ese grupo al terminar cada simulacro.
// Si no hay internet, el resultado queda pendiente y se envía la próxima vez.
import { obtenerSupabase } from './conexion.js'
import { aciertosPorPrueba, puntajeGlobal } from './puntaje.js'
import { aciertosPorHabilidad } from '../data/habilidades.js'
import { leer, escribir, borrar } from './almacenamiento.js'
import { limpiarTexto, validarCodigo, validarNombre } from './validaciones.js'

export const CLAVE_GRUPO = 'saber11.grupo.v1'
export const CLAVE_PENDIENTES = 'saber11.pendientes.v1'
const MAX_PENDIENTES = 20

export const normalizarCodigo = (codigo) => String(codigo ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')

const esGrupo = g => Boolean(g) && ['codigo', 'grupo', 'estudiante'].every(c => typeof g[c] === 'string' && g[c])
const obtenerPendientes = () => leer(CLAVE_PENDIENTES, [], Array.isArray)
const guardarPendientes = (lista) => (lista.length ? escribir(CLAVE_PENDIENTES, lista.slice(-MAX_PENDIENTES)) : borrar(CLAVE_PENDIENTES))

// Identifica cada envío para que el servidor no lo guarde dos veces
// (randomUUID no existe si la página se abre sin https; getRandomValues sí)
const nuevaClave = () => crypto.randomUUID?.() ??
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16))

// { codigo, grupo, estudiante } o null
export function obtenerGrupo() {
  return leer(CLAVE_GRUPO, null, esGrupo)
}

export function salirDelGrupo() {
  borrar(CLAVE_GRUPO)
  borrar(CLAVE_PENDIENTES)
}

// Comprueba el código con el servidor y guarda la membresía.
// Devuelve { ok: true, grupo } o { ok: false, error }.
export async function unirseAGrupo(codigo, nombre) {
  const cod = normalizarCodigo(codigo)
  const estudiante = limpiarTexto(nombre)
  const invalido = validarCodigo(cod) || validarNombre(estudiante)
  if (invalido) return { ok: false, error: invalido }

  const supabase = await obtenerSupabase()
  if (!supabase) return { ok: false, error: 'Esta versión de la app no tiene conexión con docentes.' }

  try {
    const { data, error } = await supabase.rpc('grupo_por_codigo', { p_codigo: cod })
    if (error) throw error
    if (!data) return { ok: false, error: 'Ese código no existe. Revísalo con tu docente.' }
    const grupo = { codigo: cod, grupo: data, estudiante }
    escribir(CLAVE_GRUPO, grupo)
    return { ok: true, grupo }
  } catch {
    return { ok: false, error: 'No se pudo conectar. Revisa tu internet e inténtalo de nuevo.' }
  }
}

// Datos que se envían: solo nombre y resultados (nada de las preguntas ni del equipo)
export function datosParaEnviar(estadisticas, { codigo, estudiante }) {
  const porPrueba = aciertosPorPrueba(estadisticas.respuestas)
  return {
    p_codigo: codigo,
    p_estudiante: estudiante,
    p_total: estadisticas.total,
    p_correctas: estadisticas.correctas,
    p_porcentaje: estadisticas.porcentaje,
    p_global: puntajeGlobal(porPrueba),
    p_modo: estadisticas.config?.modo === 'examen' ? 'examen' : 'estudio',
    p_por_prueba: porPrueba,
    p_por_habilidad: aciertosPorHabilidad(estadisticas.respuestas),
  }
}

// Devuelve 'enviado' | 'grupo-invalido' | 'rechazado'; lanza el error si vale la pena reintentar
async function enviar(supabase, datos) {
  let { error } = await supabase.rpc('enviar_resultado', datos)
  // Base de datos aún en la versión 5: la función no conoce la clave de envío
  if (error?.code === 'PGRST202' && 'p_clave' in datos) {
    const { p_clave: _, ...anteriores } = datos
    error = (await supabase.rpc('enviar_resultado', anteriores)).error
  }
  if (!error) return 'enviado'
  // Si el docente borró el grupo, no tiene sentido reintentar
  if (error.code === 'P0002' || error.code === '23503') return 'grupo-invalido'
  // El servidor rechazó los datos (clases 22 y 23 de PostgreSQL): reintentar daría lo mismo
  if (/^2[23]/.test(error.code ?? '')) return 'rechazado'
  throw error
}

// Envía el resultado de un simulacro al grupo del estudiante.
// Devuelve 'enviado' | 'pendiente' | 'grupo-invalido' | 'rechazado' | 'sin-grupo'
export async function enviarResultado(estadisticas) {
  const grupo = obtenerGrupo()
  if (!grupo) return 'sin-grupo'
  const datos = { ...datosParaEnviar(estadisticas, grupo), p_clave: nuevaClave() }

  const supabase = await obtenerSupabase()
  if (!supabase) return 'sin-grupo'

  try {
    const estado = await enviar(supabase, datos)
    if (estado === 'enviado') await enviarPendientes()
    return estado
  } catch {
    guardarPendientes([...obtenerPendientes(), datos])
    return 'pendiente'
  }
}

export function contarPendientes() {
  return obtenerPendientes().length
}

// Reintenta los resultados que no se pudieron enviar (por ejemplo, sin internet).
// Si ya hay un reintento en marcha, se espera ese en lugar de empezar otro.
let reintento = null
export function enviarPendientes() {
  reintento ??= reintentar().finally(() => { reintento = null })
  return reintento
}

async function reintentar() {
  if (!obtenerPendientes().length) return 0
  const supabase = await obtenerSupabase()
  if (!supabase) return 0

  // Los pendientes de versiones anteriores no tienen clave: se les asigna una vez
  const pendientes = obtenerPendientes().map(d => (d.p_clave ? d : { ...d, p_clave: nuevaClave() }))
  guardarPendientes(pendientes)

  let enviados = 0
  for (const datos of pendientes) {
    try {
      if (await enviar(supabase, datos) === 'enviado') enviados++
    } catch {
      continue // sigue pendiente
    }
    // Se quita solo este, leyendo de nuevo la lista: mientras se enviaba pudo
    // agregarse otro resultado (aquí o en otra pestaña) y no se debe perder.
    guardarPendientes(obtenerPendientes().filter(p => p.p_clave !== datos.p_clave))
  }
  return enviados
}
