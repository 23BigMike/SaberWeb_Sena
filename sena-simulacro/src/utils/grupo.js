// grupo.js — El estudiante se une al grupo de su docente con un código y su nombre.
// No necesita cuenta. Sus resultados se envían a ese grupo al terminar cada simulacro.
// Si no hay internet, el resultado queda pendiente y se envía la próxima vez.
import { obtenerSupabase } from './conexion.js'
import { aciertosPorPrueba, puntajeGlobal } from './puntaje.js'
import { aciertosPorHabilidad } from '../data/habilidades.js'

const CLAVE_GRUPO = 'saber11.grupo.v1'
const CLAVE_PENDIENTES = 'saber11.pendientes.v1'
const MAX_PENDIENTES = 20

export const normalizarCodigo = (codigo) => String(codigo ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')
export const normalizarNombre = (nombre) => String(nombre ?? '').trim().replace(/\s+/g, ' ')

function leer(clave, porDefecto) {
  try {
    return JSON.parse(localStorage.getItem(clave)) ?? porDefecto
  } catch {
    return porDefecto
  }
}

function escribir(clave, valor) {
  try {
    if (valor === null) localStorage.removeItem(clave)
    else localStorage.setItem(clave, JSON.stringify(valor))
  } catch {
    // almacenamiento no disponible
  }
}

// { codigo, grupo, estudiante } o null
export function obtenerGrupo() {
  const g = leer(CLAVE_GRUPO, null)
  return g?.codigo && g?.estudiante ? g : null
}

export function salirDelGrupo() {
  escribir(CLAVE_GRUPO, null)
  escribir(CLAVE_PENDIENTES, null)
}

// Comprueba el código con el servidor y guarda la membresía.
// Devuelve { ok: true, grupo } o { ok: false, error }.
export async function unirseAGrupo(codigo, nombre) {
  const cod = normalizarCodigo(codigo)
  const estudiante = normalizarNombre(nombre)
  if (cod.length < 4) return { ok: false, error: 'Escribe el código que te dio tu docente.' }
  if (estudiante.length < 2 || estudiante.length > 60) return { ok: false, error: 'Escribe tu nombre completo (entre 2 y 60 caracteres).' }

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

async function enviar(supabase, datos) {
  const { error } = await supabase.rpc('enviar_resultado', datos)
  if (!error) return 'enviado'
  // Si el docente borró el grupo, no tiene sentido reintentar
  if (error.code === 'P0002') return 'grupo-invalido'
  throw error
}

// Envía el resultado de un simulacro al grupo del estudiante.
// Devuelve 'enviado' | 'pendiente' | 'grupo-invalido' | 'sin-grupo'
export async function enviarResultado(estadisticas) {
  const grupo = obtenerGrupo()
  if (!grupo) return 'sin-grupo'
  const datos = datosParaEnviar(estadisticas, grupo)

  const supabase = await obtenerSupabase()
  if (!supabase) return 'sin-grupo'

  try {
    const estado = await enviar(supabase, datos)
    if (estado === 'enviado') await enviarPendientes()
    return estado
  } catch {
    const pendientes = leer(CLAVE_PENDIENTES, [])
    escribir(CLAVE_PENDIENTES, [...pendientes, datos].slice(-MAX_PENDIENTES))
    return 'pendiente'
  }
}

export function contarPendientes() {
  return leer(CLAVE_PENDIENTES, []).length
}

// Reintenta los resultados que no se pudieron enviar (por ejemplo, sin internet)
export async function enviarPendientes() {
  const pendientes = leer(CLAVE_PENDIENTES, [])
  if (!pendientes.length) return 0
  const supabase = await obtenerSupabase()
  if (!supabase) return 0

  const quedan = []
  let enviados = 0
  for (const datos of pendientes) {
    try {
      const estado = await enviar(supabase, datos)
      if (estado === 'enviado') enviados++
    } catch {
      quedan.push(datos)
    }
  }
  escribir(CLAVE_PENDIENTES, quedan.length ? quedan : null)
  return enviados
}
