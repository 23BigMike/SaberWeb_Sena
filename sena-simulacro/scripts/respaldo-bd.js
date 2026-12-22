// respaldo-bd.js — Copia de seguridad de la base de datos (perfiles, grupos y resultados).
//
//   npm run respaldo:bd                          crea respaldos/saberweb-bd-FECHA.json
//   npm run respaldo:bd -- verificar ARCHIVO     comprueba que la copia esté completa
//   npm run respaldo:bd -- restaurar ARCHIVO     muestra qué falta en la base (no escribe)
//   npm run respaldo:bd -- restaurar ARCHIVO --aplicar   inserta solo lo que falta
//
// Necesita .env.respaldo.local (no se sube al repositorio) con SUPABASE_URL y
// SUPABASE_SECRET_KEY. Esa clave se salta los permisos: nunca debe llevar el prefijo
// VITE_ ni estar en Vercel, porque quedaría pública dentro de la aplicación.
//
// Restaurar nunca cambia ni borra filas existentes. Las cuentas (correo y contraseña)
// las guarda Supabase Auth y no están en esta copia: deben existir para restaurar.
import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { pathToFileURL } from 'node:url'

export const FORMATO = 'saberweb-sena/respaldo-bd'
// En orden de dependencia: un resultado necesita su grupo
const TABLAS = ['perfiles', 'grupos', 'resultados']
const POR_PAGINA = 1000
const POR_LOTE = 500

const huella = (tablas) => createHash('sha256').update(JSON.stringify(tablas)).digest('hex')

async function resolver(consulta) {
  const { data, error } = await consulta
  if (error) throw new Error(`La base de datos respondió: ${error.message}`)
  return data
}

// Avanza por id y no por posición: si entran filas durante la copia no se salta ninguna
async function leerTabla(cliente, tabla) {
  const filas = []
  for (;;) {
    let consulta = cliente.from(tabla).select('*').order('id').limit(POR_PAGINA)
    if (filas.length) consulta = consulta.gt('id', filas.at(-1).id)
    const pagina = await resolver(consulta)
    filas.push(...pagina)
    if (pagina.length < POR_PAGINA) return filas
  }
}

export async function crearRespaldo(cliente, fecha = new Date()) {
  const tablas = {}
  // De los hijos a los padres: así ningún resultado queda sin su grupo en la copia
  for (const t of [...TABLAS].reverse()) tablas[t] = await leerTabla(cliente, t)
  return {
    formato: FORMATO,
    version: 1,
    creado: fecha.toISOString(),
    filas: Object.fromEntries(TABLAS.map(t => [t, tablas[t].length])),
    sha256: huella(tablas),
    tablas,
  }
}

// Devuelve el respaldo si está completo; si no, lanza un Error
export function comprobar(texto) {
  let r
  try {
    r = JSON.parse(texto)
  } catch {
    throw new Error('El archivo está dañado: no es JSON.')
  }
  if (r?.formato !== FORMATO || r.version !== 1 || !TABLAS.every(t => Array.isArray(r.tablas?.[t]))) {
    throw new Error('El archivo no es una copia de la base de datos de SaberWeb SENA.')
  }
  if (huella(r.tablas) !== r.sha256) throw new Error('El archivo fue modificado o está incompleto: la huella no coincide.')
  return r
}

// Devuelve cuántas filas faltan (o se insertaron) por tabla
export async function restaurar(cliente, respaldo, aplicar = false) {
  const faltantes = {}
  for (const t of TABLAS) {
    const existentes = new Set((await leerTabla(cliente, t)).map(f => f.id))
    const filas = respaldo.tablas[t].filter(f => !existentes.has(f.id))
    faltantes[t] = filas.length
    if (!aplicar) continue
    for (let i = 0; i < filas.length; i += POR_LOTE) {
      await resolver(cliente.from(t).upsert(filas.slice(i, i + POR_LOTE), { onConflict: 'id', ignoreDuplicates: true }))
    }
  }
  return faltantes
}

// Se escribe aparte y se renombra: si el proceso se corta no queda una copia a medias
export async function guardar(respaldo, carpeta) {
  await mkdir(carpeta, { recursive: true })
  const archivo = join(carpeta, `saberweb-bd-${respaldo.creado.replace(/[:.]/g, '-')}.json`)
  await writeFile(`${archivo}.tmp`, JSON.stringify(respaldo), { mode: 0o600 })
  await rename(`${archivo}.tmp`, archivo)
  comprobar(await readFile(archivo, 'utf8'))
  return archivo
}

async function principal([accion = 'crear', archivo, ...opciones]) {
  const conectar = async () => {
    const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: clave } = process.env
    if (!url || !clave) throw new Error('Faltan SUPABASE_URL y SUPABASE_SECRET_KEY en .env.respaldo.local.')
    const { createClient } = await import('@supabase/supabase-js')
    return createClient(url, clave, { auth: { persistSession: false, autoRefreshToken: false } })
  }
  if (accion === 'crear') {
    const respaldo = await crearRespaldo(await conectar())
    console.log(`Copia creada y verificada: ${await guardar(respaldo, 'respaldos')}`, respaldo.filas)
    return
  }
  if (!['verificar', 'restaurar'].includes(accion) || !archivo) throw new Error('Uso: crear | verificar ARCHIVO | restaurar ARCHIVO [--aplicar]')
  const respaldo = comprobar(await readFile(archivo, 'utf8'))
  console.log(`${basename(archivo)} está completo. Creado: ${respaldo.creado}`, respaldo.filas)
  if (accion === 'verificar') return
  const aplicar = opciones.includes('--aplicar')
  const filas = await restaurar(await conectar(), respaldo, aplicar)
  console.log(aplicar ? 'Filas restauradas:' : 'Filas que faltan en la base (no se escribió nada; agrega --aplicar):', filas)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  principal(process.argv.slice(2)).catch(error => {
    console.error(error.message)
    process.exitCode = 1
  })
}
